import { NextRequest, NextResponse } from "next/server";
import { CreateTokenForAlert } from "../services/createToken";
import Redis from "@/lib/redis";

const API_ROUTE = process.env.SOBEYS_API_ALERT_BANNER_URL as string;
const API_URL = process.env.ALERT_MULESOFT_BASE_URL as string;

export async function POST(req: NextRequest) {
  const redis = Redis.getInstance();

  try {
    const body = await req.json();
    const province = body?.province || "ON";

    const cacheKey = `alert-banner-${province}`;

    console.log(cacheKey, 'this is cache key');

    const cachedData = await redis.get(cacheKey);

    console.log(cachedData, 'this is cached data');

    if (cachedData) {
      return NextResponse.json(JSON.parse(cachedData), { status: 200 });
    }

    const getToken = await CreateTokenForAlert();

    if (getToken && !getToken.access_token) {
      return NextResponse.json({ message: "Unauthorized!" }, { status: 401 });
    }

    console.log(getToken, 'this is token');

    const response = await fetch(
      `${API_URL}${API_ROUTE}?banner=Sobeys&queryField=ctaAriaLabel%2CctaLabel%2CctaUrl%2CdescriptionText%2CdescriptionUrl%2CctaAriaLabelSecondary%2CctaLabelSecondary%2CctaUrlSecondary%2CdescriptionTextSecondary%2CdescriptionUrlSecondary&province=${province}`,
      {
        method: "GET",
        headers: {
          "Accept-Language": "en-CA",
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken?.access_token}`,
        },
         next: {
          revalidate: 0,
        },
      }
    );

    const data = await response.json();

    console.log(data, 'this is data');

    // Caching for 24 hours (86400 seconds)
    await redis.set(cacheKey, JSON.stringify(data), { EX: 86400 });

    if (!response.ok) {
      if (data.error) {
        return NextResponse.json(data, { status: data.error.code });
      }
      return NextResponse.json(data, { status: response.status });
    }

    return NextResponse.json(data, { status: 200 });
  } catch (error: any) {
    console.error("API Route Error:", error);
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}