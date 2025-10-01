
import { NextRequest, NextResponse } from "next/server";
import { customListUpdateSchema } from "@/helpers/manageListValidation";
import db from "@/database/models";
import { safeJsonResponse } from "@/utils/apiResponse";
import sequelize from "@/database/connection";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";

const ItemModel = db.item;
interface Item {
  itemId: number;
  quantity: number;
  itemName: string;
}
// export async function POST(req: NextRequest) {
    export const POST = withGigyaAuthToken( async (req: NextRequest) => {
        try {
          const body = await req.json();
          // Validate request body using Zod
          const parsedBody = customListUpdateSchema.safeParse(body);
          if (!parsedBody.success) {
            return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
          }
          const { itemId, quantity, itemName } = parsedBody.data;
            const getListData = await ItemModel.findOne({
              where: {
                id: itemId,
              },
            });
            if (getListData) {
              const itemData: object = {
                quantity: quantity,
                meta: itemName,
                id: itemId
              };
              await ItemModel.update(itemData, {
                where: {
                  id: itemId,
                },
              });
              await sequelize.query(
                `UPDATE categories SET updatedAt = ? WHERE id = ?`,
                {
                  replacements: [new Date(), getListData?.category_id]
                }
              );
              return NextResponse.json(safeJsonResponse({
                message: "List updated successfully.",
                itemData,
                status: 200 }, true
              ));
            } else {
              return NextResponse.json(safeJsonResponse(
                { message: "No list updated.", status: 200 }, true)
              );
            }
        
        } catch (error) {
          const details = 
          [{ message: "An unexpected error occurred."}];
          return NextResponse.json(
            safeJsonResponse(
            { details, status: 400 },
            true)
          );   }
      })
      