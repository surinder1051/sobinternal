import { NextRequest, NextResponse } from "next/server";
import { cartlistSchema } from "@/helpers/manageListValidation";
import { safeJsonResponse } from "@/utils/apiResponse";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";
import { getCartItem } from "@/controller/cart/cartController";

export const POST = withGigyaAuthToken( async (req: NextRequest) => {
  try {
    const body = await req.json();
    const parsedQuery = cartlistSchema.safeParse(body);

    if (!parsedQuery.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedQuery.error.errors , status: 400 }, true));
    }
    let payload = {userToken: body.userToken}
    const { data, statusCode, error } = await getCartItem(payload);
    if (statusCode !== 200) {
      return NextResponse.json(
        safeJsonResponse({ error }, true),
        { status: statusCode }
      );
    }
    return NextResponse.json(safeJsonResponse(data, true));
  } catch (error) {
    console.log("error", error);
    const details = 
    [{ message: "An unexpected error occurred."}];
    return NextResponse.json(
      safeJsonResponse(
      { details, status: 400 },
      true)
    );   }
})

