import { fetchAvailableProductCategoriesForStore } from "@/services/algolia/server";
import { NextRequest, NextResponse } from "next/server";

export const GET = async (
  req: NextRequest,
  { params }: { params: Promise<{ storeId: string }> }
) => {
  try {
    const { storeId } = await params;
    if (!storeId) {
      return NextResponse.json(
        { error: "Missing 'storeId' in URL" },
        { status: 400 }
      );
    }
    const response = await fetchAvailableProductCategoriesForStore(storeId);
    return NextResponse.json({ response });
  } catch (error) {
    console.error("Failed to fetch product categories:", error);
    return NextResponse.json(
      { error: "Failed to fetch product categories" },
      { status: 500 }
    );
  }
};
