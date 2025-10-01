import { NextRequest, NextResponse } from "next/server";
import { addToFavouriteSchema } from "@/helpers/manageListValidation";
import { safeJsonResponse } from "@/utils/apiResponse";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";
import { addToFavourite } from "@/controller/favourite/favouriteController";


export const POST = withGigyaAuthToken( async (req: NextRequest) => {

  try {

    const body = await req.json();
    // Validate request body using Zod
    const parsedBody = addToFavouriteSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
    }
    const { data, statusCode, error } = await addToFavourite(parsedBody.data);

    if (statusCode !== 201) {
      return NextResponse.json(
        safeJsonResponse({ error }, true),
        { status: statusCode }
      );
    }
    return NextResponse.json(safeJsonResponse(data, true));

  } catch (error) {
    const details = 
    [{ message: "An unexpected error occurred."}];
    return NextResponse.json(
      safeJsonResponse(
      { details, status: 400 },
      true)
    );
  }
  })

