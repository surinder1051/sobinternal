import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { addAllListSchema } from "@/helpers/manageListValidation";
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

// export async function POST(req: NextRequest) {
export const POST = withGigyaAuthToken( async (req: NextRequest) => {
  try {
    const body = await req.json();
    // Validate request body using Zod
    const parsedBody = addAllListSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(safeJsonResponse({ error: "Invalid request data", details: parsedBody.error.errors , status: 400 }, true));
    }
    const { listArray, user_id } = parsedBody.data;
    if (listArray) {
      let listName = listArray[0]?.name;

       // limit for list
       const checkListCount = await db.category.count({
        where: {
          // user_id: listArray[0].user_id
          user_id: user_id,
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
      
      // check if name added
      const existingCategoryCount = await db.category.count({
        where: {
           user_id: user_id, //listArray[0].user_id,
           name:  listName, 
           banner: dbBanner
          },
      });
        listName =  existingCategoryCount > 0 
        ? await generateUniqueName(listArray[0]?.name, user_id)
        : listArray[0]?.name;
          let isActive = 0;
          const activeListCount = await db.category.count({
            where: { user_id: user_id, is_active: 1,banner: dbBanner
            },
          });
          if(activeListCount  == 0){
            isActive = 1;
          }
          const categoryData = {
            name: listName,
            user_id: user_id,
            is_active: isActive,
            banner: dbBanner
          };
          const addCategory = await db.category.create(categoryData);
          // console.log('addCategory', addCategory)
          if (addCategory) {
            const itemsData = listArray[0]?.items.map((row: any) => ({
              category_id: addCategory.dataValues.id,
              quantity: row.quantity,
              type: row.listType,
              meta: row?.meta ?? null,
              item_id: (row.listType == "Product") ? row?.item_id?.split('_').slice(0, 2).join('_') :  "",
              is_favourite: row?.is_favourite ?? 0,
              is_shopped: row?.is_shopped ?? 0,
          }));

          // bulk insertion the items
          const resultData = await db.item.bulkCreate(itemsData);
          if (resultData) {
            return NextResponse.json(safeJsonResponse({
              message: "Items addded successfully.",
              data: resultData,
            }, true));
          }
        }
      // }
      // else {
      //   return NextResponse.json(safeJsonResponse({
      //     message: "List already added.",
      //   }, true));
      // }
    } else {
      return NextResponse.json(safeJsonResponse({
        message: "No record found.",
      }, true));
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


async function generateUniqueName(baseName: string, user_id: string) {
  let newName = baseName;
  let counter = 1;
  // Check if the name already exists
  while (await db.category.findOne({ where: { name: newName,banner: dbBanner, user_id
  } })) {
      newName = `${baseName} ${counter}`;
      counter++;
  }
  return newName;

}

