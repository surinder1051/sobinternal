import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { verifyFocus } from "@/helpers/apimVerification";
import { decryptObject } from "@/helpers/noncehelper";
import { deleteRecipeListsSchema } from "@/helpers/fieldValidation/recipes";
const banner = process.env.NEXT_PUBLIC_BANNER;

type DecryptedData = {
  recipeLists: any;
};

export async function DELETE(req: NextRequest) {
  try {
    // Get Authorization header
    const isVerified: any =  await verifyFocus(req);
    if (isVerified.code == 401 ) {
      return NextResponse.json({
        message: "Unauthorized, Missing or invalid Authorization token.",
        deletedCount: 0,
        recipeListIds: [],
        status: 401,
      });
    }
    if (isVerified.code == 439) {
      return NextResponse.json({
        message: "Your session has expired. Please log in again to continue.",
        deletedCount: 0,
        recipeListIds: [],
        status: 401
      });
    }
    const encrypted = await req.json();
    const body = decryptObject(encrypted) as DecryptedData;

    // Zod Validation
    const parseResult = deleteRecipeListsSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json({
        message: parseResult.error.errors,
        deletedCount: 0,
        recipeListIds: [],
        status: 400,
      });
    }

    const { recipeLists } = parseResult.data;

    const user_id = isVerified?.uid;

    const recipeListIds = recipeLists
      ? recipeLists.split(",").map((id: string) => id.trim())
      : null;

    // Validate input
    if (!recipeListIds || recipeListIds.length === 0) {
      return NextResponse.json({
        message: "Please provide valid recipe list IDs.",
        status: 400,
      });
    }

    // Delete the recipe lists and cascade delete recipes
    const deletedCount = await db.recipeList.destroy({
      where: { id: recipeListIds, banner, user_id },
    });

    if (deletedCount > 0) {
      return NextResponse.json({
        message: "RecipeList(s) deleted successfully.",
        deletedCount,
        recipeListIds,
        status: 200,
      });
    } else {
      return NextResponse.json({
        message: "No matching RecipeList(s) found to delete.",
        recipeListIds,
        status: 404,
      });
    }
  } catch (error) {
    return NextResponse.json(error);
  }
}
