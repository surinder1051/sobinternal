import { fetchTrendingItems } from "@/services/algolia/server";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  try {
    const body = await req.json();
    const { storeId, filter } = body;
    if (!storeId) {
      return NextResponse.json(
        { error: "Missing 'storeId' in request body" },
        { status: 400 }
      );
    }
    const data = await fetchTrendingItems({ storeId, filter });
    return NextResponse.json({ data });
  } catch (error) {
    console.error("Failed to fetch trending items:", error);
    return NextResponse.json(
      { error: "Failed to fetch trending items" },
      { status: 500 }
    );
  }
};
