import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { safeJsonResponse } from "@/utils/apiResponse";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";
import { substituteListSchema } from "@/helpers/manageListValidation";

const dbBanner = process.env.NEXT_PUBLIC_BANNER;

export const POST = withGigyaAuthToken(async (req: NextRequest) => {
  try {
    const body = await req.json();
     // Validate request body using Zod
     const parsedBody = substituteListSchema.safeParse(body);
     if (!parsedBody.success) {
       return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
     }
   
    const { categoryId, substituteListData, user_id } =  parsedBody.data;
    const category = await db.category.findOne({
      where: { id: categoryId,user_id, banner: dbBanner },
    });
    if (!category) {
      return NextResponse.json(
        { message: "Category not found or is inactive." },
        { status: 404 }
      );
    }

    for (const { currentProductID, substituteProductID } of substituteListData || []) {
      const currentObjectId = currentProductID?.split('_').slice(0, 2).join('_') ?? "";
      const substituteObjectId = substituteProductID?.split('_').slice(0, 2).join('_') ?? "";

      const currentProduct = await db.item.findOne({
        where: {
          category_id: categoryId,
          item_id: currentObjectId,
          type: "Product",
        },
      });

      if (!currentProduct) {
        continue;
      }

      await db.item.update(
        {
          item_id: substituteObjectId,
          meta: "",
        },
        {
          where: {
            category_id: categoryId,
            item_id: currentObjectId,
            type: "Product",
          },
        }
      );
    }

    return NextResponse.json(
      safeJsonResponse(
        {
          message: "Products replaced successfully.",
          updatedProducts: substituteListData,
        },
        true
      )
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      safeJsonResponse(
        { details: [{ message: "An unexpected error occurred." }], status: 500 },
        true
      )
    );
  }
});
