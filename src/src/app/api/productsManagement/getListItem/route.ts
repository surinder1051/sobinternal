import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { listDetailSchema } from "@/helpers/manageListValidation";
import { safeJsonResponse } from "@/utils/apiResponse";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";

const ItemModel = db.item;
interface Item {
  itemId: number;
  quantity: number;
  itemName: string;
}

type DecryptedData = {
  categoryId?:string;
  user_id?:string;
  userToken?:string;
  itemId?: number;
  quantity?: number;
  itemName?: string;
}
const dbBanner = process.env.NEXT_PUBLIC_BANNER;

// export async function GET(req: NextRequest) {
export const POST = withGigyaAuthToken( async (req: NextRequest) => {
  try {
     const body = await req.json();

    const parsedQuery = listDetailSchema.safeParse(body);
    if (!parsedQuery.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedQuery.error.errors , status: 400 }, true));
    }
    const { user_id, categoryId } = parsedQuery.data;
      let getListData = {};
      if (categoryId ) {
        getListData = await db.category.findOne({
          where: {
            user_id: user_id,
            id: categoryId,
            banner: dbBanner
          },
          include: {
            model: ItemModel,
            as: "items",
          },
        });
        return NextResponse.json(
          safeJsonResponse({data: getListData},true)
        );
      } else {
        return NextResponse.json(safeJsonResponse({
          message: "Error", status: 400}, true));
      }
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

