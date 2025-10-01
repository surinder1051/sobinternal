import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { updateListSortingSchema } from "@/helpers/manageListValidation";
import { safeJsonResponse } from "@/utils/apiResponse";
import { verifyGigyaToken } from "@/helpers/apimVerification";
import { decryptObject } from "@/helpers/noncehelper";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";

// type for the category object
interface Category {
  sortingType: string;
  id?: number;
}
const dbBanner = process.env.NEXT_PUBLIC_BANNER;


export const POST = withGigyaAuthToken( async (req: NextRequest) => {
  try {
    const body = await req.json();
    // Validate request body using Zod
    const parsedBody = updateListSortingSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
    }
  
    const { id, sortingType } = parsedBody.data;
    
    const existingCategoryCount = await db.category.count({
        where: { id, banner: dbBanner }
      });

      if (existingCategoryCount > 0) {
        // update sorting option
        await db.category.update(
          { sorting: sortingType },
          {
            where: {
              id: id,
              banner: dbBanner
            }
          }
        )
        return NextResponse.json(safeJsonResponse(
          { message: "Category sorted successfully.", id, sortingType, status: 200 }, true)
        );
      }
      else {
        const details = 
        [{ message: "No list found."}];
        return NextResponse.json(
          safeJsonResponse(
          { details, data: [], status: 400 },
          true)
        );
      }   
  } catch (error) {
    const details = 
    [{ message: "An unexpected error occurred.", error}];
    return NextResponse.json(
      safeJsonResponse(
      { details, status: 400 },
      true)
    ); 
  }
}
);

