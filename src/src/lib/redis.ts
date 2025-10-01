import { createClient, SetOptions, type RedisClientType } from "redis";
import { ClientSecretCredential } from "@azure/identity";
interface RedisConfig {
  host: string;
  port: number;
  fallbackHost?: string;
  ssl?: boolean;
  retryMultiplier: number;
  retryTimeout: number;
  azureTenant?: string;
  azureClientId?: string;
  azureSecret?: string;
  tokenRefreshInterval?: number;
  maxRetries?: number;
  maxFallbackRetries?: number;
  localUsername?: string;
  localPassword?: string;
}
 
const DEFAULT_REDIS_CONFIG: RedisConfig = {
  host: process.env.REDIS_HOST ?? "localhost",
  port: parseInt(process.env.REDIS_PORT ?? "6379"),
  fallbackHost: process.env.REDIS_BACKUP_HOST ?? "",
  ssl: process.env.REDIS_SSL === "true",
  retryMultiplier: 100,
  retryTimeout: 3000,
  azureTenant: process.env.AZURE_TENANT_ID,
  azureClientId: process.env.AZURE_CLIENT_ID,
  azureSecret: process.env.AZURE_CLIENT_SECRET,
  tokenRefreshInterval: 50 * 60 * 1000,
  maxRetries: 3,
  maxFallbackRetries: 1,
  localUsername: process.env.REDIS_USERNAME,
  localPassword: process.env.REDIS_PASSWORD,
};
 
 
class Redis {
  private static instance: Redis;
  private client: RedisClientType | null = null;
  private accessToken: string | null = null;
  private tokenRefreshTimeout: NodeJS.Timeout | null = null;
  private currentHost: string;
  private readonly config: RedisConfig;
 
  // Concurrency control
  private initializationPromise: Promise<void> | null = null;
  private isInitializing = false;
  private tokenRefreshPromise: Promise<void> | null = null;
  private isRefreshingToken = false;
  private readonly connectionMutex = new Set<string>(); // Track ongoing operations
  private primaryHostRetries = 0;
  private fallbackHostRetries = 0;
  private isUsingFallback = false;
  private lastConnectionAttempt = 0;
  private readonly connectionBackoffMs = 5000;
 
  private constructor(config: Partial<RedisConfig> = {}) {
    this.config = { ...DEFAULT_REDIS_CONFIG, ...config };
    this.currentHost = this.config.host;
  }
 
  public static getInstance(config?: Partial<RedisConfig>): Redis {
    if (!Redis.instance) {
      Redis.instance = new Redis(config);
    }
    return Redis.instance;
  }
 
  private async getAccessToken(): Promise<string> {
    if (
      !this.config.azureTenant ||
      !this.config.azureClientId ||
      !this.config.azureSecret
    ) {
      throw new Error("Azure AD credentials are not configured");
    }
 
    const credential = new ClientSecretCredential(
      this.config.azureTenant,
      this.config.azureClientId,
      this.config.azureSecret
    );
 
    const redisScope = "https://redis.azure.com/.default";
    const tokenResponse = await credential.getToken(redisScope);
 
    if (!tokenResponse?.token) {
      throw new Error("Failed to get Azure access token");
    }
 
    return tokenResponse.token;
  }
 
  private extractUsernameFromToken(accessToken: string): string {
    const base64Metadata = accessToken.split(".")[1];
    const { oid } = JSON.parse(
      Buffer.from(base64Metadata, "base64").toString("utf8")
    );
    return oid;
  }
 
  private async createClient(): Promise<RedisClientType> {
    let username: string | undefined;
    let password: string | undefined;
  
    if (
      this.config.azureTenant &&
      this.config.azureClientId &&
      this.config.azureSecret
    ) {
      console.log("Using Azure AD for Redis authentication");
      this.accessToken = await this.getAccessToken();
      username = this.extractUsernameFromToken(this.accessToken);
      password = this.accessToken;
    } else {
      console.log("No Azure AD credentials found. Using local Redis authentication");
      username = this.config.localUsername;
      password = this.config.localPassword;
    }
  
    const url = `${this.config.ssl ? "rediss" : "redis"}://${this.currentHost}:${this.config.port}`;
  
    const client: RedisClientType = createClient({
      url,
      username,
      password,
      socket: {
        tls: this.config.ssl,
        reconnectStrategy: () => false,
        connectTimeout: 5000,
      },
      pingInterval: 60000,
    });
  
    client.on("error", (err) => console.error("Redis Client Error:", err));
    client.on("connect", () =>
      console.log(`Redis Client Connected to ${this.currentHost}`)
    );
    client.on("ready", () => console.log("Redis Client Ready"));
    client.on("end", () => console.log("Redis Client Connection Closed"));
    client.on("reconnecting", () =>
      console.log("Redis Client Reconnecting...")
    );
  
    return client;
  }
  
 
  private async connectWithRetry(): Promise<RedisClientType> {
    const maxAttempts = this.isUsingFallback
      ? this.config.maxFallbackRetries!
      : this.config.maxRetries!;
 
    const currentRetries = this.isUsingFallback
      ? this.fallbackHostRetries
      : this.primaryHostRetries;
 
    if (currentRetries >= maxAttempts) {
      const hostType = this.isUsingFallback ? "fallback" : "primary";
      throw new Error(
        `Max connection attempts (${maxAttempts}) exceeded for ${hostType} host: ${this.currentHost}`
      );
    }
 
    try {
      const client = await this.createClient();
      await client.connect();
 
      // Reset retry counters on successful connection
      if (this.isUsingFallback) {
        this.fallbackHostRetries = 0;
      } else {
        this.primaryHostRetries = 0;
      }
 
      return client;
    } catch (error) {
      if (this.isUsingFallback) {
        this.fallbackHostRetries++;
        console.error(
          `Fallback host connection attempt ${this.fallbackHostRetries}/${maxAttempts} failed:`,
          error
        );
      } else {
        this.primaryHostRetries++;
        console.error(
          `Primary host connection attempt ${this.primaryHostRetries}/${maxAttempts} failed:`,
          error
        );
      }
 
      // If we've exhausted retries for current host, try fallback
      if (
        this.primaryHostRetries >= this.config.maxRetries! &&
        !this.isUsingFallback &&
        this.config.fallbackHost
      ) {
        console.warn(
          `Switching to fallback host after ${this.config.maxRetries} failed attempts on primary host`
        );
        await this.switchToFallbackHost();
        return await this.connectWithRetry();
      }
 
      // If we've exhausted fallback retries or no fallback available, throw
      if (
        (this.isUsingFallback &&
          this.fallbackHostRetries >= this.config.maxFallbackRetries!) ||
        (!this.config.fallbackHost &&
          this.primaryHostRetries >= this.config.maxRetries!)
      ) {
        throw new Error(
          `All Redis connection attempts exhausted. Primary: ${this.primaryHostRetries}/${this.config.maxRetries}, Fallback: ${this.fallbackHostRetries}/${this.config.maxFallbackRetries}`
        );
      }
 
      // Wait before next retry
      await new Promise((resolve) =>
        setTimeout(resolve, this.config.retryTimeout)
      );
      return await this.connectWithRetry();
    }
  }
 
  private async switchToFallbackHost(): Promise<void> {
    if (!this.config.fallbackHost) {
      throw new Error("No fallback host configured");
    }
 
    console.log(
      `Switching from ${this.currentHost} to fallback host: ${this.config.fallbackHost}`
    );
    this.currentHost = this.config.fallbackHost;
    this.isUsingFallback = true;
    this.fallbackHostRetries = 0;
 
    if (this.client?.isOpen) {
      try {
        await this.client.disconnect();
      } catch (err) {
        console.warn("Error disconnecting from primary host:", err);
      }
    }
  }
 
  private async initializeClient(): Promise<void> {
    // Prevent multiple simultaneous initializations
    if (this.isInitializing && this.initializationPromise) {
      await this.initializationPromise;
      return;
    }
 
    if (this.client?.isOpen) {
      return;
    }
 
    this.isInitializing = true;
    this.initializationPromise = this._doInitialization();
 
    try {
      await this.initializationPromise;
    } finally {
      this.isInitializing = false;
      this.initializationPromise = null;
    }
  }
 
  private async _doInitialization(): Promise<void> {
    // Implement connection backoff to prevent rapid-fire connection attempts
    const timeSinceLastAttempt = Date.now() - this.lastConnectionAttempt;
    if (timeSinceLastAttempt < this.connectionBackoffMs) {
      const waitTime = this.connectionBackoffMs - timeSinceLastAttempt;
      console.log(`Waiting ${waitTime}ms before connection attempt (backoff)`);
      await new Promise((resolve) => setTimeout(resolve, waitTime));
    }
 
    this.lastConnectionAttempt = Date.now();
 
    try {
      this.client = await this.connectWithRetry();
      this.scheduleTokenRefresh();
      console.log(`Successfully connected to Redis at ${this.currentHost}`);
    } catch (err) {
      console.error("All Redis connection attempts failed:", err);
      this.client = null;
      throw err;
    }
  }
 
  private scheduleTokenRefresh(): void {
    if (this.tokenRefreshTimeout) clearTimeout(this.tokenRefreshTimeout);
 
    this.tokenRefreshTimeout = setTimeout(async () => {
      await this.refreshToken();
    }, this.config.tokenRefreshInterval ?? DEFAULT_REDIS_CONFIG.tokenRefreshInterval);
  }
 
  private async refreshToken(): Promise<void> {
    // Prevent multiple simultaneous token refreshes
    if (this.isRefreshingToken && this.tokenRefreshPromise) {
      await this.tokenRefreshPromise;
      return;
    }
 
    this.isRefreshingToken = true;
    this.tokenRefreshPromise = this._doTokenRefresh();
 
    try {
      await this.tokenRefreshPromise;
    } finally {
      this.isRefreshingToken = false;
      this.tokenRefreshPromise = null;
    }
  }
 
  private async _doTokenRefresh(): Promise<void> {
    try {
      console.log("Refreshing Redis Azure token...");
 
      // Wait for any pending operations to complete
      while (this.connectionMutex.size > 0) {
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
 
      if (this.client?.isOpen) {
        await this.client.disconnect();
      }
      await this.initializeClient();
      console.log("Redis Azure token refreshed and client reconnected.");
    } catch (err) {
      console.error("Error refreshing Redis token:", err);
      this.client = null;
    }
  }
 
  public async getClient(): Promise<RedisClientType | null> {
    if (this.client?.isOpen) {
      return this.client;
    }
 
    try {
      await this.initializeClient();
      return this.client;
    } catch (error) {
      console.error("Redis unavailable, continuing without cache:", error);
      return null;
    }
  }
 
  public isAvailable(): boolean {
    return !!this.client?.isOpen && !this.isRefreshingToken;
  }
 
  public getConnectionStatus(): {
    isConnected: boolean;
    currentHost: string;
    isUsingFallback: boolean;
    primaryHostRetries: number;
    fallbackHostRetries: number;
    maxRetries: number;
    maxFallbackRetries: number;
  } {
    return {
      isConnected: this.isAvailable(),
      currentHost: this.currentHost,
      isUsingFallback: this.isUsingFallback,
      primaryHostRetries: this.primaryHostRetries,
      fallbackHostRetries: this.fallbackHostRetries,
      maxRetries: this.config.maxRetries!,
      maxFallbackRetries: this.config.maxFallbackRetries!,
    };
  }
 
  public async resetConnection(): Promise<void> {
    console.log("Manually resetting Redis connection...");
 
    // Reset retry counters
    this.primaryHostRetries = 0;
    this.fallbackHostRetries = 0;
    this.isUsingFallback = false;
    this.currentHost = this.config.host;
 
    // Close existing connection
    if (this.client?.isOpen) {
      await this.client.disconnect();
    }
    this.client = null;
 
    // Clear any pending timeouts
    if (this.tokenRefreshTimeout) {
      clearTimeout(this.tokenRefreshTimeout);
      this.tokenRefreshTimeout = null;
    }
 
    // Reinitialize
    await this.initializeClient();
  }
 
  private async executeWithMutex<T>(
    operationId: string,
    operation: () => Promise<T>
  ): Promise<T> {
    this.connectionMutex.add(operationId);
    try {
      return await operation();
    } finally {
      this.connectionMutex.delete(operationId);
    }
  }
 
  public async get(key: string): Promise<string | null> {
    const operationId = `get-${key}-${Date.now()}`;
    return this.executeWithMutex(operationId, async () => {
      try {
        const client = await this.getClient();
        if (!client) return null;
        return await client.get(key);
      } catch (error) {
        console.error(`Redis GET error for key "${key}":`, error);
        return null;
      }
    });
  }
 
  public async set(
    key: string,
    value: any,
    options?: SetOptions
  ): Promise<boolean> {
    const operationId = `set-${key}-${Date.now()}`;
    return this.executeWithMutex(operationId, async () => {
      try {
        const client = await this.getClient();
        if (!client) return false;
        await client.set(key, value, options);
        return true;
      } catch (error) {
        console.error(`Redis SET error for key "${key}":`, error);
        return false;
      }
    });
  }
 
  public async del(key: string): Promise<boolean> {
    const operationId = `del-${key}-${Date.now()}`;
    return this.executeWithMutex(operationId, async () => {
      try {
        const client = await this.getClient();
        if (!client) return false;
        const result = await client.del(key);
        return result > 0;
      } catch (error) {
        console.error(`Redis DEL error for key "${key}":`, error);
        return false;
      }
    });
  }
 
  public async flushAll(): Promise<boolean> {
    const operationId = `flushall-${Date.now()}`;
    return this.executeWithMutex(operationId, async () => {
      try {
        const client = await this.getClient();
        if (!client) return false;
        await client.flushAll();
        return true;
      } catch (error) {
        console.error("Redis FLUSHALL error:", error);
        return false;
      }
    });
  }
 
  public async ping(): Promise<string | null> {
    const operationId = `ping-${Date.now()}`;
    return this.executeWithMutex(operationId, async () => {
      try {
        const client = await this.getClient();
        if (!client) return null;
        return await client.ping();
      } catch (error) {
        console.error("Redis PING error:", error);
        return null;
      }
    });
  }
 
  public async sendCommand(args: string[]): Promise<any> {
    const operationId = `command-${args.join("-")}-${Date.now()}`;
    return this.executeWithMutex(operationId, async () => {
      try {
        const client = await this.getClient();
        if (!client) throw new Error("Redis client not available");
        return await client.sendCommand(args);
      } catch (error) {
        console.error("Redis sendCommand error:", error);
        throw error;
      }
    });
  }
 
  // Graceful shutdown method
  public async shutdown(): Promise<void> {
    if (this.tokenRefreshTimeout) {
      clearTimeout(this.tokenRefreshTimeout);
      this.tokenRefreshTimeout = null;
    }
 
    // Wait for pending operations
    while (this.connectionMutex.size > 0) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
 
    if (this.client?.isOpen) {
      await this.client.disconnect();
    }
    this.client = null;
  }
}
 
export default Redis;