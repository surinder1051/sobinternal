import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { getFavouriteItemsSchema, manageListSchema } from "@/helpers/manageListValidation";
import { safeJsonResponse } from "@/utils/apiResponse";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";
import { getFavouriteItems } from "@/controller/favourite/favouriteController";


// export async function POST(req: NextRequest) {
export const POST = withGigyaAuthToken( async (req: NextRequest) => {
  try {
    const body = await req.json();

    const parsedBody = getFavouriteItemsSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
    }
    let payload = { userToken: parsedBody.data.userToken }
    const { data, statusCode, error } = await getFavouriteItems(payload);
    
    if (statusCode !== 200) {
      return NextResponse.json(
            safeJsonResponse({ error }, true),
            { status: statusCode }
      );
    }
      // const getListData = await db?.category?.findAll({
      //   where: {
      //     user_id: user_id,
      //     banner: dbBanner,
      //     name: "Favourites"
      //   },
      //   include: {
      //     model: ItemModel,
      //     as: "items",
      //       where: {
      //         type: "Product"
      //       },
      //     attributes: ['id', 'item_id', 'category_id', 'type', 'quantity'],
      //     order: [['updatedAt', 'DESC']],
      //   },
      // });

    return NextResponse.json(
      safeJsonResponse(
          { data }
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
