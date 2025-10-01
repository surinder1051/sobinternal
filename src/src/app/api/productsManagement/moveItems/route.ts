import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { moveItemstoListSchema } from "@/helpers/manageListValidation";
import { safeJsonResponse } from "@/utils/apiResponse";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";
import { Op } from "sequelize";
interface Item {
  id?: number;
  name: string;
  user_id: number;
}

type DecryptedData = {
  listArray?: string[];
  userToken: string;
};
const dbBanner = process.env.NEXT_PUBLIC_BANNER;

export const POST = withGigyaAuthToken(async (req: NextRequest) => {
  try {
    const body = await req.json();
    
    const sanitizedBody = {
      ...body,
      items: Array.isArray(body.items)
        ? body.items.map((item: any) => ({
            ...item,
            meta: item?.meta ?? "",  // convert null/undefined to ""
          }))
        : body.items,
    };

  // Validate request body using Zod
    const parsedBody = moveItemstoListSchema.safeParse(sanitizedBody);

    if (!parsedBody.success) {
      return NextResponse.json(
        safeJsonResponse(
          {
            error: "Invalid request data",
            details: parsedBody.error.errors,
            status: 400,
          },
          true
        )
      );
    }

    const { categoryId, items, user_id } = parsedBody.data;

    const isListexist = await db.category.findOne({
      where: {
        id: categoryId,
        user_id,
      },
    });

    if (isListexist) {
      const moveItemIds = {
        item_id: items
          .map((item) => item.item_id || null)
          .filter((id) => id !== null),
        meta: items
          .filter((item) => item?.meta && item.meta !== "")
          .map((item) => {
            try {
              return item.meta;
            } catch (e) {
              return { name: "Invalid JSON", e };
            }
          }),
      };
      const itemIds = await db.item.findAll({
        where: {
          [Op.or]: [
            { item_id: { [Op.in]: moveItemIds.item_id } },
            { meta: { [Op.in]: moveItemIds.meta } },
          ],
          category_id: categoryId,
        },
        attributes: ["item_id", "meta"],
      });

      const existingItemIds = itemIds
        .filter((item: { item_id: any }) => item.item_id !== "")
        .map((item: { item_id: any }) => item.item_id);
      const existingItemMeta = itemIds
        .filter((item: { item_id: string }) => item.item_id === "")
        .map((item: { meta: any }) => item.meta);

      const filteredItems = items
        .filter(
          (item) =>
            !existingItemIds.includes(item.item_id) &&
            !existingItemMeta.includes(item.meta)
        )
        .map((item) => {
          if (item?.type === "Product" && typeof item?.item_id === "string") {
            return {
              ...item,
              item_id: item.item_id.split("_").slice(0, 2).join("_"),
            };
          }
          return item;
        });


      if (filteredItems.length > 0) {
        const newItemsData = filteredItems.map((row: any) => ({
          category_id: categoryId,
          quantity: row.quantity,
          type: row.type,
          meta: row?.meta ?? "",
          item_id: row.type == "Product" ? row.item_id : "",
          is_favourite: row?.is_favourite ?? 0,
          is_shopped: row?.is_shopped ?? 0,
        }));

        // bulk insertion the items
        const resultData = await db.item.bulkCreate(newItemsData);
        if (resultData) {
          return NextResponse.json(
            safeJsonResponse(
              {
                message: "Items moved successfully.",
              },
              true
            )
          );
        }
      } else {
        return NextResponse.json(
          safeJsonResponse(
            {
              message: "Items aleady exist.",
            },
            true
          )
        );
      }
    } else {
      return NextResponse.json(
        safeJsonResponse(
          {
            message: "No record found.",
          },
          true
        )
      );
    }
  } catch (error) {
    const details = [{ message: "An unexpected error occurred.", error }];
    return NextResponse.json(safeJsonResponse({ details, status: 400 }, true));
  }
});
