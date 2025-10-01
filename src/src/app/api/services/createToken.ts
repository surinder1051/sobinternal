import Redis from "@/lib/redis"; // Ensure you have redis properly set up
import { setCache } from "@/utils/cacheHandler";

export default async function CreateToken() {
  try {
    const redis = Redis.getInstance();
    const cacheKey = "mulesoft_token";

    // Try to get token from Redis cache
    const cachedToken = await redis.get(cacheKey);
    if (cachedToken) {
      return JSON.parse(cachedToken); // Parse the cached token (assuming it's stored as a JSON string)
    }

    const options: RequestInit = {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: process?.env?.MULESOFT_GRANT_TYPE ?? "",
        client_id: process?.env?.MULESOFT_TOKEN_CLIENT_ID ?? "",
        client_secret: process?.env?.MULESOFT_TOKEN_CLIENT_SECRET ?? "",
        scope: process?.env?.MULESOFT_TOKEN_SCOPE ?? "",
      }),
      redirect: "follow",
      next: {
        revalidate: 0,
      },
    };

    const request = await fetch(`${process.env.MULESOFT_TOKEN_URL}`, options);
    const response = await request.json();

    if (response.errors) {
      throw new Error("Failed to fetch API");
    }

    if (request.status !== 500 && request.status !== 403) {
      // Store token in Redis with an expiration time (set to 50 minutes)
      await setCache(
        response.expires_in - 100 || 3000,
        cacheKey,
        JSON.stringify(response)
      );
      return response;
    } else {
      return { error: { code: request.status } };
    }
  } catch (error) {
    if (error instanceof Error) {
      console.log("Token Error:", error.message);
    } else {
      console.log("An unknown error occurred");
    }
  }
}

export async function CreateTokenForAlert() {
  try {
    const redis = Redis.getInstance();
    const cacheKey = "alert_mulesoft_token";

    // Try to get token from Redis cache
    const cachedToken = await redis.get(cacheKey);
    console.log(cachedToken, 'this is cached')
    if (cachedToken) {
      return JSON.parse(cachedToken);
    }

    const options: RequestInit = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        grantType: process?.env?.ALERT_MULESOFT_GRANT_TYPE ?? "",
        clientId: process?.env?.ALERT_MULESOFT_TOKEN_CLIENT_ID ?? "",
        clientSecret: process?.env?.ALERT_MULESOFT_TOKEN_CLIENT_SECRET ?? "",
        scope: process?.env?.ALERT_MULESOFT_TOKEN_SCOPE ?? "",
      }),
      redirect: "follow",
      next: {
        revalidate: 0,
      },
    };

    console.log(options, 'these are options')

    const request = await fetch(
      `${process.env.ALERT_MULESOFT_TOKEN_URL}`,
      options
    );
    const response = await request.json();
    if (response.errors) {
      throw new Error("Failed to fetch API");
    }

    if (request.status !== 500 && request.status !== 403) {
      await setCache(
        response.expires_in - 100,
        cacheKey,
        JSON.stringify(response)
      );
      return response;
    } else {
      return { error: { code: request.status } };
    }
  } catch (error) {
    if (error instanceof Error) {
      console.log("Token Error:", error.message);
    } else {
      console.log("An unknown error occurred");
    }
  }
}
