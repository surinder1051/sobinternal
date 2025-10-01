import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { verifyFocus } from "@/helpers/apimVerification";
import { decryptObject } from "@/helpers/noncehelper";
import { deleteRecipesSchema } from "@/helpers/fieldValidation/recipes";
const banner = process.env.NEXT_PUBLIC_BANNER;

type DecryptedData = {
  data: {
    recipeIds: string[];
    recipeList: string;
  };
};

export async function DELETE(req: NextRequest) {
  try {
    // Get Authorization header
    const isVerified: any =  await verifyFocus(req);
    if (isVerified.code == 401 ) {
      return NextResponse.json({
        message: `Unauthorized, Missing or invalid Authorization token.`,
        deletedCount: 0,
        recipeList: "",
        recipeIds: [],
        status: 401,
      });
    }
    if (isVerified.code == 439) {
      return NextResponse.json({
        message: `Your session has expired. Please log in again to continue.`,
        deletedCount: 0,
        recipeList: "",
        recipeIds: [],
        status: 401
      });
    }

    const encrypted = await req.json();
    const body = decryptObject(encrypted) as DecryptedData;

    // Validate decrypted body
    const parseResult = deleteRecipesSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json({
        message: parseResult.error.errors,
        deletedCount: 0,
        recipeListIds: [],
        status: 400,
      });
    }

    const { recipeIds, recipeList } = parseResult.data.data;
    const user_id = isVerified?.uid;
    // Log the incoming payload

    // Validate payload
    if (!recipeIds || !Array.isArray(recipeIds) || recipeIds.length === 0) {
      return NextResponse.json(
        { message: "Invalid or missing recipeIds." },
        { status: 400 }
      );
    }

    if (!recipeList) {
      return NextResponse.json(
        { message: "Invalid or missing recipeList." },
        { status: 400 }
      );
    }

    const deletedCount = await db.recipe.destroy({
      where: {
        recipe_id: recipeIds,
        list_id: recipeList,
        user_id,
        banner,
      },
    });
    if (deletedCount > 0) {
      return NextResponse.json({
        message: `Deleted ${deletedCount} recipe(s) successfully.`,
        deletedCount,
        recipeList,
        recipeIds,
        status: 200,
      });
    } else {
      return NextResponse.json(
        { message: "No matching recipes found to delete." },
        { status: 404 }
      );
    }
  } catch (error) {
    console.error("Error in DELETE route:", error);
    return NextResponse.json(
      { message: "An error occurred while deleting recipes.", error },
      { status: 500 }
    );
  }
}
