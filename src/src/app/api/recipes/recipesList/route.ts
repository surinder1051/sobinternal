import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { Op } from "sequelize";
import { safeJsonResponse } from "@/utils/apiResponse";
import { FAVOURITES } from "@/utils/constant";
import { verifyFocus } from "@/helpers/apimVerification";
import { decryptObject } from "@/helpers/noncehelper";
import { addEditListSchema } from "@/helpers/fieldValidation/recipes";
const banner = process.env.NEXT_PUBLIC_BANNER;

type DecryptedData = {
  list_name: string;
  id: string | null;
  type: string;
};
export async function POST(req: NextRequest) {
  try {
    const isVerified: any = await verifyFocus(req);
    if (isVerified.code == 401) {
      return NextResponse.json({
        error: "Unauthorized, Missing or invalid Authorization token.",
        status: 401,
      });
    }
    if (isVerified.code == 439) {
      return NextResponse.json({
        error: "Your session has expired. Please log in again to continue.",
        status: 401,
      });
    }
    const encrypted = await req.json();
    const decrypted = decryptObject(encrypted) as DecryptedData;

    const parseResult = addEditListSchema.safeParse(decrypted);
    if (!parseResult.success) {
      return NextResponse.json(
        { error: "Invalid request body", issues: parseResult.error.errors },
        { status: 400 }
      );
    }

    const body = parseResult.data;

    if (body.type === "Add") {
      const result = await addList({ ...body, ...isVerified });
      return NextResponse.json(result);
    } else if (body.type === "Edit") {
      const result = await editList({ ...body, ...isVerified });
      return NextResponse.json(result);
    } else {
      return NextResponse.json(
        { error: "Invalid type specified" },
        { status: 400 }
      );
    }
  } catch (error: any) {
    console.error("Error processing request:", error.message || error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const isVerified: any = await verifyFocus(req);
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

    // const user_id = req.nextUrl.searchParams.get("user_id");
    const user_id = isVerified?.uid;
    if (!user_id) {
      return NextResponse.json(
        { error: "user_id is a required query parameter" },
        { status: 400 }
      );
    }

    // Check if "FAVOURITES" list exists
    const existingFavouriteList = await db.recipeList.findOne({
      where: {
        user_id,
        list_name: FAVOURITES,
        banner,
      },
    });

    // If not, create the FAVOURITES list
    if (!existingFavouriteList) {
      await db.recipeList.create({
        user_id,
        list_name: FAVOURITES,
        banner,
      });
    }

    const recipeCounts = await db.recipeList.findAll({
      where: { user_id, banner },
      attributes: ["id", "list_name", "created_at"],
      include: [
        {
          model: db.recipe,
          as: "recipes",
          attributes: ["recipe_id"],
          required: false,
        },
      ],
      order: [["created_at", "DESC"]],
    });
    if (recipeCounts.length === 0) {
      return NextResponse.json({
        message: "No data found for the given user_id",
      });
    }
    return NextResponse.json(safeJsonResponse({ data: recipeCounts }, true));
    // return NextResponse.json({ data: recipeCounts });
  } catch (error: any) {
    console.error("Error fetching data:", error.message || error);
    return NextResponse.json(
      { error: "Failed to fetch data" },
      { status: 500 }
    );
  }
}

const editList = async (data: any) => {
  const { list_name, id, uid } = data;
  const user_id = uid;
  if (!id) {
    return {
      error: "List Id is required",
      status: 400,
    };
  }
  const folder = await db.recipeList.findOne({ where: { id } });
  if (!folder) {
    return {
      error: "List not found",
      status: 404,
    };
  }
  const exists = await db.recipeList.findOne({
    where: {
      list_name,
      user_id,
      id: { [db.Sequelize.Op.ne]: id },
      banner,
    },
  });
  if (!exists) {
    await db.recipeList.update({ list_name }, { where: { id }, banner });
    return {
      message: "List name updated successfully",
      status: 200,
      data: { ...folder.toJSON(), list_name },
    };
  } else {
    return {
      error: "List name already exists",
      status: 409,
      id: id,
    };
  }
};

const addList = async (data: any) => {
  const { uid, list_name, is_deleted = false, is_pinned = false } = data;

  const user_id = uid;

  if (!user_id || !list_name) {
    return {
      error: "user_id and list_name are required fields",
      status: 400,
    };
  }

  const existingFolder = await db.recipeList.findOne({
    where: { list_name, user_id, banner },
  });
  if (existingFolder) {
    return {
      error: "List name already exists",
      status: 409,
    };
  }

  const newFolder = await db.recipeList.create({
    user_id,
    list_name,
    is_deleted,
    is_default: list_name == FAVOURITES ? true : false,
    is_pinned,
    banner,
  });

  return {
    message: "List created successfully",
    data: newFolder,
    status: 200,
  };
};
