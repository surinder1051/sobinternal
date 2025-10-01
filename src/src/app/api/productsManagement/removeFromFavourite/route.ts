import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import {Op} from 'sequelize';
import { removeFromFavouriteSchema } from "@/helpers/manageListValidation";
import { safeJsonResponse } from "@/utils/apiResponse";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";
import { removeFromFavourite } from "@/controller/favourite/favouriteController";

interface Item {
  item_ids: string;
  user_id: string;
}

interface CategoryWithItems {
  items: AssociateItem[];
}
interface AssociateItem {
  id: number;
}

const ItemModel = db.item;
const dbBanner = process.env.NEXT_PUBLIC_BANNER;

export const POST = withGigyaAuthToken( async (req: NextRequest) => {

  try {

    const body = await req.json();
    // Validate request body using Zod
    const parsedBody = removeFromFavouriteSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
    }
   
    const { data, statusCode, error } = await removeFromFavourite(parsedBody.data);

    if (statusCode !== 200) {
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



