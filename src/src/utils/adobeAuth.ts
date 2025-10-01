import Redis from "@/lib/redis";

export async function callAdobeAuthAction(): Promise<string> {
  const cacheKey = "adobe_token";
  const redis = Redis.getInstance();

  // Try to get token from Redis cache
  const cachedToken = await redis.get(cacheKey);
  if (cachedToken) {
    const token = JSON.parse(cachedToken);
    return token.access_token;
  }

  // Required environment variables
  const url = process.env.ADOBE_IO_URL;
  const clientid = process.env.ADOBE_IO_CLIENT_ID;
  const clientsecret = process.env.ADOBE_IO_CLIENT_SECRET;

  if (!url || !clientid || !clientsecret) {
    throw new Error("Adobe I/O environment variables are not set");
  }

  // Build form data
  const formData = new URLSearchParams();
  formData.append("clientid", clientid);
  formData.append("clientsecret", clientsecret);

  // Make the request
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: formData.toString(),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to call Adobe Auth Action: ${errorText}`);
  }

  const result = await response.json();

  const token = result?.token?.access_token;
  const expiresIn = result?.token?.expires_in || 0;

  if (!token || !expiresIn) {
    throw new Error("Invalid token response from Adobe Auth");
  }

  await redis.set(cacheKey, JSON.stringify(result.token), {
    PX: Math.max(expiresIn - 100, 1000),
  });

  return token;
}
