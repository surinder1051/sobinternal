import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { addAllRecipeItemsSchema } from "@/helpers/manageListValidation";
import { safeJsonResponse } from "@/utils/apiResponse";
interface Item {
  id?: number;
  name: string;
  user_id: number;
}
const dbBanner = process.env.NEXT_PUBLIC_BANNER;

export async function POST(req: NextRequest): Promise<Response> {
  try {
    const body = await req.json();
    // Validate request body using Zod
    const parsedBody = addAllRecipeItemsSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(
        safeJsonResponse(
          { error: "Invalid request data", details: parsedBody.error.errors, status: 400 },
          true
        ),
        { status: 400 }
      );
    }
    const { listArray } = parsedBody.data;
    if (!listArray || listArray.length === 0) {
      return NextResponse.json(
        safeJsonResponse({ message: "No record found." }, true),
        { status: 400 }
      );
    }
    // If category exists
    if (listArray[0]?.category_id && listArray[0]?.category_id !== 0) {
      const listCount = await db.category.count({
        where: { id: listArray[0]?.category_id },
      });
      if (listCount == 0) {
        return NextResponse.json(
          safeJsonResponse({ details: [{ message: "No record found." }], status: 400 }, true),
          { status: 400 }
        );
      }

      const resultData = await addAllItems(listArray[0]?.items, listArray[0]?.category_id);
      return NextResponse.json(
        safeJsonResponse(
          resultData
            ? { message: "Items added successfully.", data: resultData }
            : { message: "No items were added." },
          true
        )
      );
    }
    // Otherwise create a new category
    let listName = listArray[0]?.name;
    const existingCategoryCount = await db.category.count({
      where: { user_id: listArray[0].user_id, name: listName, banner: dbBanner },
        }); 
      listName =existingCategoryCount > 0 && listArray[0]?.name
        ? await generateUniqueName(listArray[0]?.name, listArray[0].user_id)
        : listArray[0]?.name;

    let isActive = 0;
    const activeListCount = await db.category.count({
      where: { user_id: listArray[0].user_id, is_active: 1, banner: dbBanner },
    });
    if (activeListCount === 0) {
      isActive = 1;
    }
    const categoryData = {
      name: listName,
      user_id: listArray[0].user_id,
      is_active: isActive,
      banner: dbBanner,
    };

    const addCategory = await db.category.create(categoryData);

    if (!addCategory) {
      return NextResponse.json(
        safeJsonResponse({ message: "Failed to create category." }, true),
        { status: 500 }
      );
    }
    const resultData = await addAllItems(listArray[0]?.items, addCategory.id);
    return NextResponse.json(
      safeJsonResponse(
        resultData
          ? { message: "Items added successfully.", data: resultData }
          : { message: "No items were added." },
        true
      )
    );
  } catch (error) {
    return NextResponse.json(
      safeJsonResponse({ details: [{ message: "An unexpected error occurred.", error }], status: 500 }, true),
      { status: 500 }
    );
  }
}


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

async function addAllItems(items: any, categoryId: number) {
  const itemsData = items?.map((row: any) => ({
    category_id: categoryId,
    quantity: row?.quantity,
    type: row?.listType,
    meta: row?.meta ?? null,
    item_id: (row?.listType == "Product") ? row?.item_id :  "",
    is_favourite: row?.is_favourite ?? 0,
    is_shopped: row?.is_shopped ?? 0,
}));

// insert all items
const response = await db.item.bulkCreate(itemsData);
return response
}

