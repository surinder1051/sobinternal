import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { Op } from "sequelize";
import { verifyFocus, verifyGigyaToken } from "@/helpers/apimVerification";
import { decryptObject } from "@/helpers/noncehelper";
import { mergeRecipeListsSchema } from "@/helpers/fieldValidation/recipes";
const banner = process.env.NEXT_PUBLIC_BANNER;

type DecryptedData = {
  data: {
    recipe_list: string[];
    list_name: string;
    is_deleted?: boolean;
    is_default?: any;
    is_pinned?: any;
  };
};

export async function POST(req: NextRequest) {
  try {
    const isVerified: any =  await verifyFocus(req);
    if (isVerified.code == 401) {
      return NextResponse.json({ error: "Unauthorized, Missing or invalid Authorization token.", status: 401 });
    }
    if (isVerified.code == 439) {
      return NextResponse.json({ error: "Your session has expired. Please log in again to continue.", status: 401 });
    }
    // Get Authorization header
    const encrypted = await req.json();
    const body = decryptObject(encrypted) as DecryptedData;

    const parseResult = mergeRecipeListsSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: "Invalid request body", issues: parseResult.error.errors },
        { status: 400 }
      );
    }
    const { recipe_list, list_name, is_deleted, is_default, is_pinned } =
    parseResult.data.data;

    const user_id = isVerified?.uid;

    if (!recipe_list || recipe_list.length === 0) {
      return NextResponse.json(
        { error: "Recipe List is required and must be greater than 0" },
        { status: 400 }
      );
    }

    if (!list_name) {
      return NextResponse.json(
        { error: "List name is required" },
        { status: 400 }
      );
    }

    if (!user_id) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    // Check if all the provided recipe lists exist for the user
    const existingLists = await db.recipeList.findAll({
      where: {
        id: {
          [Op.in]: recipe_list,
        },
        user_id: user_id,
        banner
      },
    });

    if (existingLists.length !== recipe_list.length) {
      const missingListIds = recipe_list.filter(
        (id: any) => !existingLists.some((list: any) => list.id === id)
      );
      return NextResponse.json({
        error: `Lists with IDs ${missingListIds.join(", ")} do not exist`,
        status: 409,
      });
    }

    // Check if the list name already exists
    const listExist = await db.recipeList.findOne({
      where: {
        list_name: list_name,
        user_id: user_id,
        banner
      },
    });
    if (listExist && !recipe_list.includes(listExist.id)) {
      return NextResponse.json({
        error: "List name already exists",
        status: 409,
      });
    }

    // Create a new recipe list
    const new_recipe_list = await db.recipeList.create({
      user_id,
      list_name,
      is_deleted,
      is_default,
      is_pinned,
      banner
    });

    // Retrieve all recipes associated with the provided lists
    const all_recipes = await db.recipe.findAll({
      where: {
        list_id: {
          [Op.in]: recipe_list,
        },
        banner
      },
      attributes: ["id", "recipe_id", "list_id"],
    });

    // Group recipes by recipe_id to filter duplicates
    const recipesGroupedById = all_recipes.reduce((acc: any, recipe: any) => {
      const key = recipe.recipe_id;
      if (!acc[key]) acc[key] = [];
      acc[key].push(recipe);
      return acc;
    }, {});

    const toUpdateRecipeIds: any = [];
    const toDeleteRecipeIds: any = [];

    // Process each group of recipes with the same recipe_id
    Object.values(recipesGroupedById).forEach((group: any) => {
      // Add the first instance to the update list
      toUpdateRecipeIds.push(group[0].id);

      // Add the remaining duplicates to the delete list
      group.slice(1).forEach((duplicate: any) => {
        toDeleteRecipeIds.push(duplicate.id);
      });
    });

    // Perform batch update for recipes to change their list_id
    await db.recipe.update(
      { list_id: new_recipe_list.id },
      {
        where: {
          id: {
            [Op.in]: toUpdateRecipeIds,
          },
          banner
        },
      }
    );

    // Perform batch deletion of duplicate recipes
    if (toDeleteRecipeIds.length > 0) {
      await db.recipe.destroy({
        where: {
          id: {
            [Op.in]: toDeleteRecipeIds,
          },
          banner
        },
      });
    }

    // Delete the old recipe lists
    await db.recipeList.destroy({
      where: {
        id: {
          [Op.in]: recipe_list,
        },
        banner
      },
    });

    return NextResponse.json({
      id: new_recipe_list?.dataValues?.id,
      created_at: new_recipe_list?.dataValues?.created_at,
      status: 200,
      message: "New Merge List Added successfully",
    });
  } catch (error: any) {
    console.error("Error inserting data:", error.message || error);
    return NextResponse.json(
      { error: "Failed to insert data" },
      { status: 500 }
    );
  }
}
