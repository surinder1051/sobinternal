import { NextRequest, NextResponse } from "next/server";
import Redis from "@/lib/redis";

// Read the cache with unique Keys
export const GET = async (req: NextRequest) => {
  try {
    const redis = Redis.getInstance();
    const searchParams = req.nextUrl.searchParams;
    const key = searchParams.get("key");

    if (!key) {
      return NextResponse.json(
        { error: "Missing key in request body" },
        { status: 400 }
      );
    }

    const data = await redis.get(key);

    return NextResponse.json({ value: data ? JSON.parse(data) : null });
  } catch (error) {
    console.error("Redis Read Error:", error);
    return NextResponse.json(
      { error: "Failed to read from Redis" },
      { status: 500 }
    );
  }
};

// Delete cache
export const DELETE = async (req: NextRequest) => {
  try {
    const redis = Redis.getInstance();
    const searchParams = req.nextUrl.searchParams;
    const key = searchParams.get("key");

    if (!key) {
      return NextResponse.json(
        { error: "Missing key in request body" },
        { status: 400 }
      );
    }

    const data = await redis.del(key);

    return NextResponse.json({ success: !!data });
  } catch (error) {
    console.error("Redis Delete Error:", error);
    return NextResponse.json(
      { error: "Failed to delete from Redis" },
      { status: 500 }
    );
  }
};
