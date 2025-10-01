import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { addToCartSchema } from "@/helpers/manageListValidation";
import { safeJsonResponse } from "@/utils/apiResponse";
import sequelize from "@/database/connection";
import { verifyGigyaToken } from "@/helpers/apimVerification";
import { Op } from "sequelize";
import { decryptObject } from "@/helpers/noncehelper";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";

interface Item {
  itemId: string;
  listType: string;
  quantity: number;
  isFavourite?: number;
  user_id: number;
  isShopped: number;
  meta: object;
  categoryId: number;
}
const ItemModel = db.item;
const dbBanner = process.env.NEXT_PUBLIC_BANNER;

// export async function POST(req: NextRequest) {
export const POST = withGigyaAuthToken(async (req: NextRequest) => {

  try {
    const body = await req.json();
    // Validate request body using Zod
    const parsedBody = addToCartSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
    }
    const { itemId, 
      listType,
      quantity,
      isFavourite,
      user_id,
      isShopped,
      meta,
      categoryId, listName, userToken } = parsedBody.data;

      let getListData = false;
      let category_id = categoryId;
      let name = listName;
      let objectId =  itemId?.split('_').slice(0, 2).join('_') ?? "";

      if(!categoryId) {
          const result = await db.category.findOne({
            where: {
              user_id: user_id,
              is_active: 1,
              banner: dbBanner
            },
          });
        if(result){
          category_id = result?.id
          getListData = true;
          name = result?.name
        }
        }else {
          getListData = true
        }

        if(listType == 'Product'){

          const countProducts = await db.item.count({
            where: { 
              category_id: !categoryId ? category_id : categoryId,
              type: "Product", 
              item_id: {
                [Op.ne]: `${objectId}`,
              },
              quantity: {
                [Op.gt]: 0,
              },
              },
          });
          if(countProducts >= 100) {
            const details = 
            [{ message: "Maximum limit is 100 for a list."}];
            return NextResponse.json(
              safeJsonResponse(
              { details, status: 400 },
              true)
            ); 
          }
        }
        if(listType == 'Custom'){
          const countProducts = await db.item.count({
            where: { 
              category_id: !categoryId ? category_id : categoryId,
              type: "Custom",
              item_id: {
                [Op.ne]: `${objectId}`,
              },

             },
          });

          if(countProducts >= 20) {
            const details = 
            [{ message: "Maximum limit is 20 for custom list."}];
            return NextResponse.json(
              safeJsonResponse(
              { details, status: 400 },
              true)
            ); 
          }

          // check for item name
            const nameExist = await db.item.findOne({
              where: { 
                category_id: !categoryId ? category_id : categoryId,
                type: "Custom",
                meta: meta
  
               },
            });
            if(nameExist) {
              const details = 
            [{ message: "Item name already exist."}];
            return NextResponse.json(
              safeJsonResponse(
              { details, status: 400 },
              true)
            ); 
            }
        }
        let favourite = false;
        // if(objectId && listType == 'Product' ){
        // favourite = await getFavouiteItems(user_id, objectId)
        // }
        if (getListData) {
          let getItemData = await db.item.findOne({
            where: {
              category_id: !categoryId ? category_id : categoryId,
              item_id: `${objectId}`,
              type: "Product",
            },
          });
          let resultData;
          let newMeta= meta;

          const listInfo = await db.category.findOne({
            where: {
              user_id: user_id,
              banner: dbBanner,
              id: category_id
            },
            attributes: ['id', 'is_active'],
          });
          if (getItemData) {
            // check for quantity zero
            if (quantity == 0) {
              await db.item.destroy({
                where: {
                  id: getItemData?.dataValues?.id,
                }
              });

              const deletedId = getItemData?.dataValues?.id;

              getItemData = await db.item.findOne({
                where: {
                  category_id: !categoryId ? category_id : categoryId,
                  item_id: `${objectId}`,
                  type: "Product",
                },
              });

              if (listName == "Favourites") {
                const itemCount = await db.item.count({
                  where: { category_id: !categoryId ? category_id : categoryId },
                });
                if (itemCount == 0) {
                  await db.category.destroy({
                    where: { id: !categoryId ? category_id : categoryId },
                  });
                }
              }  
              // if(categoryId){ 
                await sequelize.query(
                  `UPDATE categories SET updatedAt = ? WHERE id = ?`,
                  {
                    replacements: [new Date(), !categoryId ? category_id : categoryId]
                  }
                );
              // }      
              return NextResponse.json(safeJsonResponse({
                message: "items removed from cart successfully.",
                getItemData,
                resultData,
                deletedId,
                listName: name,
                category_id,
                listInfo
              }, true));

            }
            else {
              getItemData = await db.item.update(
                { quantity: quantity,
                  meta: newMeta
                },
                {
                  where: {
                    id: getItemData?.id,
                  },
                }
              );

              resultData = await db.item.findOne({
                where: {
                  category_id: !categoryId ? category_id : categoryId,
                  item_id: `${objectId}`,
                  type: "Product",
                },
              });
            }

          } else {
            if(meta && listType == "Product"){
              const parsedMeta = meta ? JSON.parse(meta) : "";
              const newMetaArr = Array.isArray(parsedMeta) ? parsedMeta : [parsedMeta];
              if(newMetaArr.length > 0 && !newMetaArr[0].hasOwnProperty("recipeName")){
                const recipeNameObject = {
                  "recipeName": newMetaArr ?? []
                };
                 newMeta = JSON.stringify(recipeNameObject)
              }
            }       
            const itemData: object = {
              category_id: !categoryId ? category_id : categoryId,
              item_id: objectId,
              type: listType,
              quantity: quantity > 0 ? quantity : 1,
              is_favourite: favourite ? 1 : 0,
              meta: newMeta,
              is_shopped: isShopped,
            };
            resultData = await db.item.create(itemData);
          }
          // if(categoryId){
            await sequelize.query(
              `UPDATE categories SET updatedAt = ? WHERE id = ?`,
              {
                replacements: [new Date(), !categoryId ? category_id : categoryId]
              }
            );
          // } 
          return NextResponse.json(safeJsonResponse({
            message: "items added successfully.",
            getItemData,
            resultData,
            listName: name,
            category_id,
            listInfo
          }, true));
        } else {

          return NextResponse.json(safeJsonResponse({ message: "No list added.", result: "NoList", status: 200 }, true));
        }
   
  } catch (error) {
    const details = 
    [{ message: "An unexpected error occurred.", error}];
    return NextResponse.json(
      safeJsonResponse(
      { details, status: 400 },
      true)
    );   }
}
)

const getFavouiteItems = async (user_id: string, itemId: string) => {
  const item = await db?.category?.findOne({
    where: {
      user_id: user_id,
      name: "Favourites",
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
  if (item) {
    return true
  } else {
    return false
  }

}