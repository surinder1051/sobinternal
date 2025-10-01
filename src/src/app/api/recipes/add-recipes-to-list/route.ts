import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { verifyFocus } from "@/helpers/apimVerification";
import { decryptObject } from "@/helpers/noncehelper";
const banner = process.env.NEXT_PUBLIC_BANNER;

type Recipe = {
  recipe_id: string;
  recipe_name: string;
  list_id: string;
  type: string;
};

type DecryptedData = {
  recipes: Recipe[];
};

export async function POST(req: NextRequest) {
  try {
    // const body = await req.json();
    // Get Authorization header
    const isVerified: any =  await verifyFocus(req);
    if (isVerified.code == 401 ) {
      return NextResponse.json({ error: "Unauthorized, Missing or invalid Authorization token.", status: 401 });
    }
    if (isVerified.code == 439) {
      return NextResponse.json(
        { error: "Your session has expired. Please log in again to continue.", status: 401 },
      );
    }

    const encrypted = await req.json();
    const { recipes } = decryptObject(encrypted) as DecryptedData;
    const body = recipes;
    if (!Array.isArray(body) || body.length === 0) {
      return NextResponse.json(
        { error: "Invalid input, expected an array of objects" },
        { status: 400 }
      );
    }
    const user_id = isVerified?.uid;
    const validationErrors = body.filter(
      (item: any) => !item.list_id || !item.recipe_id
    );

    if (validationErrors.length > 0) {
      return NextResponse.json(
        { error: "All records must include user_id, list_id, and recipe_id" },
        { status: 400 }
      );
    }

    const insertedRecords = [];
    for (const item of body) {
      const { list_id, recipe_id, type } = item;
      const exist = await db.recipe.findOne({
        where: {
          list_id,
          user_id,
          recipe_id,
          banner,
        },
      });
      if (exist) {
        if (type !== "save_list") {
          await db.recipe.destroy({
            where: { id: exist.id, banner },
          });
        }
      } else {
        const newRecord = await db.recipe.create({
          user_id,
          list_id,
          recipe_id,
          banner,
        });

        insertedRecords.push(newRecord);
      }
    }

    return NextResponse.json({
      message: "Data inserted successfully",
      insertedRecords,
      status: 200,
    });
  } catch (error: any) {
    console.error("Error inserting data:", error.message || error);
    return NextResponse.json(
      { error: "Failed to insert data" },
      { status: 500 }
    );
  }
}
