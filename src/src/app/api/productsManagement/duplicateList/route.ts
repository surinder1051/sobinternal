import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { duplicateListSchema } from "@/helpers/manageListValidation";
import { safeJsonResponse } from "@/utils/apiResponse";
import { withGigyaAuthToken } from "@/services/products/authMiddlewareHelper";
import { Op } from "sequelize";
// type for duplicate category
interface Category {
  id?: number;
  name: string;
  user_id: number;
}
interface ItemData {
  id: string;
  category_id: string;
  item_id: string;
  type: string;
  quantity: number;
  is_favourite: number;
  is_shopped: number;
  is_deleted: number;
  createdAt: string;
  updatedAt: string;
  meta: string;
}

interface ListData {
  dataValues: {
    items: ItemData[]; // Array of item data objects
  };
}

type DecryptedData = {
  id?: number;
  name: string;
  user_id: number;
  userToken:string;
}
const ItemModel = db.item;
const dbBanner = process.env.NEXT_PUBLIC_BANNER;

// export async function POST(req: NextRequest) {
export const POST = withGigyaAuthToken( async (req: NextRequest) => {
  try {
    const body = await req.json();
    // Validate request body using Zod
    const parsedBody = duplicateListSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
    }
  
    const { name, id, user_id} = parsedBody.data;
      // check for existing category
      const existingCategoryCount = await db.category.count({
        where: { user_id, name, banner: dbBanner
        },
      });

      // If the category exists, return a message indicating it's already added
      if (existingCategoryCount > 0) {
        const details = [{ message: "Category with this name already exists."}];
        return NextResponse.json(
          safeJsonResponse(
          { details, status: 400 },
          true)
        ); 
      }
      else {
         // limit for list
         const checkListCount = await db.category.count({
          where: {
            user_id,
            banner: dbBanner,
            name: {
              [Op.ne]: "Favourites",
            },
          }
          })
          if(checkListCount >= 20) {
            const details = 
            [{ message: "Maximum limit is 20 for a list."}];
            return NextResponse.json(
              safeJsonResponse(
              { details, status: 400 },
              true)
            ); 
          }
        const getListData = await db.category.findOne({
          where: { id: id, banner: dbBanner
          },
          include: [
            {
              model: ItemModel,
              as: "items",
            },
          ],
        });
        if (getListData) {
          // create list/category record
            // If the category doesn't exist, set isActive to 1
          let isActive = 0;
          const activeListCount = await db.category.count({
            where: { user_id, is_active: 1, banner: dbBanner
            },
          });
          if(activeListCount  == 0){
            isActive = 1;
          }
          const listData: any = {
            name: name,
            user_id: user_id,
            is_active: isActive,
            banner: dbBanner
          };
          const listResult = await db.category.create(listData);
          const allItems = await getListData?.items?.map((item: ItemData) => {
            return {
              item_id: item.item_id,
              type: item?.type,
              quantity: item?.quantity,
              meta: item?.meta,
              is_favourite:item?.is_favourite,
              is_shopped:  item?.is_shopped,
              category_id: listResult?.id, // Add the new category_id here
            };
          });
          if(allItems) {
            const items = await db.item.bulkCreate(allItems)
            console.log('items', items)
            if(items){
                return NextResponse.json(
                  safeJsonResponse(
                  { message: "List duplicated.", data: listResult,items,  status: 200 },
                  true)
                ); 
              }
            }else {
              const details = [{ message: "No list duplicated."}];
                return NextResponse.json(
                  safeJsonResponse(
                  { details, status: 400 },
                  true)
                ); 
            }
        } else {
          const details = [{ message: "No record found."}];
          return NextResponse.json(
            safeJsonResponse(
            { details, status: 400 },
            true)
          ); 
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