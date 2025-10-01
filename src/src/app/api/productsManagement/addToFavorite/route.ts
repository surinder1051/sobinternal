import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import {Op} from 'sequelize';
import { favouriteListSchema } from "@/helpers/manageListValidation";
import { safeJsonResponse } from "@/utils/apiResponse";
import { verifyGigyaToken } from "@/helpers/apimVerification";
import { decrypt } from "@/utils/encrypt";
import { decryptObject } from "@/helpers/noncehelper";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";
import sequelize from "@/database/connection";

interface Item {
  item_id: string;
  is_favourite: number;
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

// export async function POST(req: NextRequest) {
export const POST = withGigyaAuthToken( async (req: NextRequest) => {

  try {

    const body = await req.json();
    // Validate request body using Zod
    const parsedBody = favouriteListSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
    }
    const { item_id, is_favourite, user_id} = parsedBody.data;
    let objectId =  item_id?.split('_').slice(0, 2).join('_') ?? "";

    const getListData = await db.category.findOne({
        where: {
          user_id: user_id,
          name: "Favourites",
          banner: dbBanner
        },
      });
      if (getListData) {
       // if(is_favourite){
          const countProducts = await db.item.count({
            where: { category_id: getListData?.id, type: "Product", is_favourite: 1,
              item_id: {
                [Op.ne]: `${objectId}`,
              },
             },
          });
          if(countProducts >= 100 ) {
            const details = 
            [{ message: "Maximum limit is 100 for favourite list."}];
            return NextResponse.json(
              safeJsonResponse(
              { details, status: 400 },
              true)
            ); 
          }
       // }
        const getItemData = await db.item.findOne({
          where: {
            category_id: getListData?.dataValues?.id,
            item_id: `${objectId}`,
            type: "Product",
          },
        });


        let itemData;
        if (getItemData) {
          itemData = {
            item_id: objectId,
            is_favourite: 0,

          }
          const itemDataa = await db.item.destroy({
            where: {
              id: getItemData?.dataValues?.id,
            },
          });
          // update all items in another lists
          await updateAllItems(user_id, 0, objectId);

          // remove the favourite list if no item as favourite
          if (itemData) {
            const itemCount = await db.item.count({
              where: { category_id: getListData?.dataValues?.id },
            });
            if (itemCount == 0) {
              await db.category.destroy({
                where: { id: getListData?.dataValues?.id },
              });
            }else {
              await sequelize.query(
                `UPDATE categories SET updatedAt = ? WHERE id = ?`,
                {
                  replacements: [new Date(), getListData?.id]
                }
              );
            }
          }
        } else {
          // add item to favourite
          const itemData: object = {
            category_id: getListData?.dataValues?.id,
            item_id: objectId,
            type: "Product",
            is_favourite: 1,
            quantity: 1,
          };
          await db.item.create(itemData);
          await updateAllItems(user_id, is_favourite, objectId);
          await sequelize.query(
            `UPDATE categories SET updatedAt = ? WHERE id = ?`,
            {
              replacements: [new Date(), getListData?.id]
            }
          );
          return NextResponse.json(safeJsonResponse({
            message: `Product ${is_favourite ? "added to " : "removed from "} favourite.`,
            getListData,
            itemData,
          }, true));
        }
        return NextResponse.json(safeJsonResponse({
          message: `Product ${is_favourite ? "added to " : "removed from "} favourite.`,
          getListData,
          itemData,
        },true));
      } else {
        // create favorite list
        const categoryData = {
          name: "Favourites",
          user_id: user_id,
          banner: dbBanner
        };
        // Create a new category in the database and await the result
        const category = await db.category.create(categoryData);
        const itemData: object = {
          category_id: category?.dataValues?.id,
          item_id: objectId,
          type: "Product",
          is_favourite: 1,
          quantity: 1,
        };

        const res = await db.item.create(itemData);
        await updateAllItems(user_id, is_favourite, objectId);
        if (res) {
          return NextResponse.json(safeJsonResponse({
            message: `Product ${is_favourite ? "added to " : "removed from "} favourite.`,
            category,
            itemData,
          }, true));
        }
      }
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

const updateAllItems = async (userId: any, isFavourite: number, itemId: string) => {
  const fetchCategory = await db?.category?.findAll({
    where: {
      user_id: userId,
      banner: dbBanner,
      name: {
        [Op.ne]: "Favourites",
      },
    },
    include: {
      model: ItemModel,
      as: "items",
      where: {
        type: "Product",
        item_id: itemId
      },
      attributes: ['id'],
    },
  });

  // Extract all item IDs that need to be updated
  const itemIdsToUpdate: number[] = [];
  fetchCategory.forEach((category: CategoryWithItems) => {
    category.items.forEach((item: AssociateItem) => {
      itemIdsToUpdate.push(item.id);
    });
  });
  if (itemIdsToUpdate.length > 0) {
    const result = await ItemModel.update(
      { is_favourite: isFavourite },
      {
        where: {
          id: itemIdsToUpdate,
        },
      }
    );
    if (result) {
      return true
    } else {
      return false
    }
  } else {
    return true
  }

}

