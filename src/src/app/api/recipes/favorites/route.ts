import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { safeJsonResponse } from "@/utils/apiResponse";
import { FAVOURITES } from "@/utils/constant";
import { verifyFocus, verifyGigyaToken } from "@/helpers/apimVerification";
import { decryptObject } from "@/helpers/noncehelper";
import { toggleFavoriteSchema } from "@/helpers/fieldValidation/recipes";
const banner = process.env.NEXT_PUBLIC_BANNER;

type DecryptedData = {
  list_id: string;
  recipe_id: string;
};

export async function GET(req: NextRequest) {
  try {
    const isVerified: any =  await verifyFocus(req);
    if (isVerified.code == 401) {
      return NextResponse.json(
        safeJsonResponse(
          {
            data: [],
            message: "unauthorized",
            status: 401,
          },
          true
        )
      );
    }
    if (isVerified.code == 439) {
      return NextResponse.json(
        safeJsonResponse(
          {
            data: [],
            message: "unauthorized",
            status: 401,
          },
          true
        )
      );
    }
    const user_id = isVerified?.uid;
    // const user_id = req.nextUrl.searchParams.get("user_id");

    if (!user_id) {
      return NextResponse.json(
        { error: "user_id is a required query parameter" },
        { status: 400 }
      );
    }

    // Query only for records where list_name is 'favourites'
    const result = await db.recipeList.findOne({
      where: {
        user_id,
        list_name: FAVOURITES,
        banner,
      },
      attributes: ["id", "list_name"],
      include: [
        {
          model: db.recipe,
          as: "recipes",
          attributes: ["recipe_id"],
          required: false,
        },
      ],
    });
    // console.log(result, "Eewdewd");
    return NextResponse.json(safeJsonResponse({ data: result }, true));
    // return NextResponse.json({ data: result });
  } catch (error: any) {
    console.error("Error fetching data:", error.message || error);
    return NextResponse.json(
      { error: "Failed to fetch data" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const isVerified: any =  await verifyFocus(req);
    if (isVerified.code == 401) {
      return NextResponse.json({ error: "Unauthorized, Missing or invalid Authorization token.", status: 401 });
    }
    if (isVerified.code == 439) {
      return NextResponse.json({ error: "Your session has expired. Please log in again to continue.", status: 401 });
    }
    const encrypted = await req.json();
    const body = decryptObject(encrypted) as DecryptedData;

    // Validation with Zod
    const parseResult = toggleFavoriteSchema.safeParse(body);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: "Invalid request body", issues: parseResult.error.errors },
        { status: 400 }
      );
    }

    const { list_id, recipe_id } = parseResult.data;

    const user_id = isVerified?.uid;
    if (!user_id || !list_id || !recipe_id) {
      return NextResponse.json(
        { error: "Missing required fields: user_id, list_id, and recipe_id" },
        { status: 400 }
      );
    }

    // Check if the favorite record already exists
    const exist = await db.recipe.findOne({
      where: { user_id, list_id, recipe_id, banner },
    });

    let action: string;
    let recordId: number | null = null;

    if (exist) {
      // If it exists, remove it (toggle off)
      await db.recipe.destroy({ where: { id: exist.id, banner, user_id } });
      action = "removed";
    } else {
      // Otherwise, add it (toggle on)
      const newRecord = await db.recipe.create({
        user_id,
        list_id,
        recipe_id,
        banner,
      });
      recordId = newRecord.id;
      action = "added";
    }

    return NextResponse.json({
      message: `${action}`,
      data: { list_id, recipe_id, action, id: recordId },
    });
  } catch (error: any) {
    console.error("Error updating favourites:", error.message || error);
    return NextResponse.json(
      { error: "Failed to update favourites" },
      { status: 500 }
    );
  }
}
