import { fetchPopularSearches } from "@/services/algolia/server";
import { NextResponse } from "next/server";

export const GET = async () => {
  try {
    const response = await fetchPopularSearches();
    return NextResponse.json({ response });
  } catch (error) {
    console.error("Failed to fetch popular searches:", error);
    return NextResponse.json(
      { error: "Failed to fetch popular searches" },
      { status: 500 }
    );
  }
};
