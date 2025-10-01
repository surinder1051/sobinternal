import {
  updateRecentSearches,
  fetchRecentSearches,
} from "@/services/algolia/server";
import { verifyFocus } from "@/helpers/apimVerification";
import { safeJsonResponse } from "@/utils/apiResponse";
import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  try {
    const checkFocus = await verifyFocus(req);
    if (checkFocus?.status !== true) {
      return NextResponse.json(checkFocus, { status: checkFocus?.code });
    }
    const uid = checkFocus?.uid;
    if (!uid) {
      return NextResponse.json(
        safeJsonResponse(
          {
            error: "uid is required.",
            status: 400,
          },
          true
        )
      );
    } else {
      const { items } = await req.json();
      const response = await updateRecentSearches({
        userId: uid as string,
        recentSearches: items,
      });
      return NextResponse.json({ response });
    }
  } catch (error) {
    console.error("Failed to add recent searches:", error);
    return NextResponse.json(
      { error: "Failed to add recent searches" },
      { status: 500 }
    );
  }
};

export const GET = async (req: NextRequest) => {
  try {
    const checkFocus = await verifyFocus(req);
    if (checkFocus?.status !== true) {
      return NextResponse.json(checkFocus, { status: checkFocus?.code });
    }
    const uid = checkFocus?.uid;
    if (!uid) {
      return NextResponse.json(
        safeJsonResponse(
          {
            error: "uid is required.",
            status: 400,
          },
          true
        )
      );
    } else {
      const response = await fetchRecentSearches(uid as string);
      return NextResponse.json({ response });
    }
  } catch (error: any) {
    return NextResponse.json(safeJsonResponse({ error }, true));
  }
};
