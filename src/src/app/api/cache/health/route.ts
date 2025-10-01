import { NextResponse } from "next/server";
import Redis from "@/lib/redis";

const checkRedisHealth = async (): Promise<boolean> => {
  try {
    const redis = Redis.getInstance();
    const pong = await redis.ping();
    return pong === "PONG";
  } catch (error) {
    console.error("Redis Health Check Failed:", error);
    return false;
  }
};

async function getConnectionInfo(): Promise<string | { error: string }> {
  try {
    const redis = Redis.getInstance();
    const clientList = await redis.sendCommand(["CLIENT", "LIST"]);
    return clientList;
  } catch (error) {
    return { error: `Error fetching connections: ${error}` };
  }
}

export const GET = async () => {
  try {
    const healthy = await checkRedisHealth();
    if (!healthy) {
      return NextResponse.json(
        { error: "Redis connection unavailable!" },
        { status: 503 }
      );
    }

    const connections = await getConnectionInfo();
    return NextResponse.json({ connections });
  } catch (error) {
    console.error("Failed to fetch connection info:", error);
    return NextResponse.json(
      { error: "Failed to get connection info." },
      { status: 400 }
    );
  }
};
