import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { deleteListSchema } from "@/helpers/manageListValidation";
import { safeJsonResponse } from "@/utils/apiResponse";
import sequelize from "@/database/connection";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";
const ItemModel = db.item;

type DecryptedData = {
  id?: number;
  userToken: string;
};

// export async function POST(req: NextRequest) {
const dbBanner = process.env.NEXT_PUBLIC_BANNER;

export const POST = withGigyaAuthToken( async (req: NextRequest) => {
  try {

    const body = await req.json();
    // let encryptedData = await req.json();
    // let body = decryptObject(encryptedData) as DecryptedData;
    // Validate request body using Zod
    const parsedBody = deleteListSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
    }
    const { id } = parsedBody.data;
    const getListData = await ItemModel.findOne({
        where: {
          id,
        },
      });
      if(getListData){
        const result = await ItemModel.destroy({
          where: {
            id,
          },
        });
        if (result) {
          let deletedList;
          const itemCount = await ItemModel.count({
            where: { category_id: getListData?.category_id },
          });
          if (itemCount == 0) {
          deletedList =  await db.category.destroy({
              where: { id: getListData?.category_id,
                name: "Favourites",
                banner: dbBanner
               },
            });
          }
          await sequelize.query(
            `UPDATE categories SET updatedAt = ? WHERE id = ?`,
            {
              replacements: [new Date(), getListData?.category_id]
            }
          );
          return NextResponse.json(safeJsonResponse(
            {
              message: "Item deleted.",
              id,
              deletedList,
              status: 200 }, true )
          );
        } else {
          return NextResponse.json(safeJsonResponse(
            {
              message: "Invalid data.",
              id,
              status: 400 }, true )
          );
        }
      }else {
        return NextResponse.json(safeJsonResponse(
          {
            message: "Invalid data.",
            id,
            status: 400 }, true )
        );
      }
   
  } catch (error) {
    const details = 
    [{ message: "An unexpected error occurred."}];
    return NextResponse.json(
      safeJsonResponse(
      { details, status: 400 },
      true)
    );  }
})
