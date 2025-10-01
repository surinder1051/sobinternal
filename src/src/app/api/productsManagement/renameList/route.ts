import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { updateListNameSchema } from "@/helpers/manageListValidation";
import { safeJsonResponse } from "@/utils/apiResponse";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";
interface Category {
  id?: number;
  name: string;
}

const dbBanner = process.env.NEXT_PUBLIC_BANNER;

// export async function POST(req: NextRequest) {
export const POST = withGigyaAuthToken( async (req: NextRequest) => {

  try {
    const body = await req.json();
    // Validate request body using Zod
    const parsedBody = updateListNameSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
    }
  
    const { id, name, user_id } = parsedBody.data;
    if (name === "Favourites") {
      const details = 
      [{ message: "Something went wrong. Please try again."}];
      return NextResponse.json(
        safeJsonResponse(
        { details, status: 400 },
        true)
      );
    }
    // Check if the category already exists for this user
    else {
     const existingCategoryCount = await db.category.findOne({
        where: {
          user_id: user_id,
          name,
          banner: dbBanner,
        },
      });

      // If the category exists, return a message indicating it's already added
      if (existingCategoryCount && existingCategoryCount.name === name) {
        const details = 
          [{ message: "List with this name already exists."}];
        return NextResponse.json(
          safeJsonResponse(
            { details, status: 400 }
            , true)
        );
      }
      else {
      // Perform the update operation
        const [result] = await db.category.update({ name }, { where: { id } });

        if (result > 0) {
          return NextResponse.json(safeJsonResponse({
            message: 'List renamed successfully.',
            id,
            name,
          status: 200 }, true));
        }

      }
      const details = 
      [{ message: "Category not found or no changes made."}];
      return NextResponse.json(
        safeJsonResponse(
        { details, status: 400 },
        true)
      );
    }
    
  } catch (error) {
    console.error('Error updating category:', error);
    const details = 
    [{ message: "An unexpected error occurred."}];
    return NextResponse.json(
      safeJsonResponse(
      { details, status: 400 },
      true)
    );
   
  }

})
