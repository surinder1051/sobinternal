import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { Op } from "sequelize";
import { deleteListSchema } from "@/helpers/manageListValidation";
import { safeJsonResponse } from "@/utils/apiResponse";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";
interface Category {
  id?: number;
}

const dbBanner = process.env.NEXT_PUBLIC_BANNER;

// export async function POST(req: NextRequest) {
export const POST = withGigyaAuthToken( async (req: NextRequest) => {
  try {
    const body = await req.json();
    // Validate request body using Zod
    const parsedBody = deleteListSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
    }
    const { id } = parsedBody.data;
    const checkCategory = await db.category.findOne({ where: { id } });
      if (checkCategory) {
        const userId = checkCategory?.user_id;
        const result = await db.category.destroy({
          where: {
            id,
            user_id: userId
          },
        });
        if (result) {
          await db.item.destroy({
            where: {
              category_id: id,
            },
          });

          // If the category doesn't exist, set isActive to 1
          const activeListCount = await db.category.count({
            where: { user_id:userId, is_active: 1,banner: dbBanner
            },
          });
          if (activeListCount == 0) {
            const latestList = await db.category.findOne({
              where: { 
                user_id:userId,
                banner: dbBanner,
                name: {
                [Op.not]: "Favourites"
              }
            },
              order: [['updatedAt', 'DESC']],
            });
            if (latestList) {
              await db.category.update({ is_active: 1 },
                {
                  where: {
                    id: latestList?.id
                  }
                });
            }
          }

          return NextResponse.json(safeJsonResponse({
            message: "Category deleted.",
            id,
          }, true));
      } else {
        const details = 
          [{ message: "No record found.", id}];
          return NextResponse.json(
            safeJsonResponse(
            { details, status: 400 },
            true)
          );
      
      }
    }else {
      return NextResponse.json({
        message: "Access denied. Please log in or provide a valid token.",
      }, {  status: 400 });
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
})
