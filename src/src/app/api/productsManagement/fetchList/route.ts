import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { manageListSchema } from "@/helpers/manageListValidation";
import { safeJsonResponse } from "@/utils/apiResponse";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";

const ItemModel = db.item;
interface ManagelistInterface {
  user_id: string;
  is_active?: number;
  name?: string;
  banner?: string;
}

interface ItemListInteface {
  type?: string;

}

const dbBanner = process.env.NEXT_PUBLIC_BANNER;

// export async function POST(req: NextRequest) {
export const POST = withGigyaAuthToken( async (req: NextRequest) => {
  try {
    const body = await req.json();

    const parsedBody = manageListSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
    }

    const { user_id, isActive = false, isFavourite = false } = parsedBody.data;

      const whereCondition: ManagelistInterface = {
        user_id: user_id,
        banner: dbBanner
      };

      if (isActive && !isFavourite) {
        whereCondition.is_active = 1;
      }
      if (isFavourite) {
        whereCondition.name = "Favourites";
      }

      const getListData = await db?.category?.findAll({
        where: whereCondition,
        include: {
          model: ItemModel,
          as: "items",
          ...((isActive === false) && {
            where: {
              type: "Product"
            }
          }),
          ...((isActive === false && isFavourite === false) && { limit: 2 }),
          attributes: ['id', 'item_id', 'category_id', 'type', 'quantity', 'createdAt','meta'],
          order: [['updatedAt', 'DESC']],
        },
        // order: [['updatedAt', 'DESC']],
        ...((isActive === false && isFavourite === false) && { order: [
          [db.Sequelize.literal(`CASE WHEN name = 'Favourites' THEN 0 ELSE 1 END`), 'ASC'],
          ['updatedAt', 'DESC']
        ]}),

      });
      let allList = [];
      if (isActive) {
        allList = await db.category.findAll({
          where: {
            user_id: user_id,
            banner: dbBanner,
          },
          attributes: ['id', 'name', 'is_active', 'sorting'],
        })
      }
      let cartListData = [];
      if((isActive === false && isFavourite === false)){
        cartListData = await db.category.findOne({
          where: {
            user_id: user_id,
            is_active: 1,
            banner: dbBanner
          },
          include: {
            model: ItemModel,
            as: "items",
            where: {
              type: "Product"
            }
          },
        });
      }
      return NextResponse.json(
        safeJsonResponse(
          { getListData, allList, cartListData }
          , true)
      );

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
