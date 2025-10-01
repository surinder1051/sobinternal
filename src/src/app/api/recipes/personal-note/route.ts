import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import { serverApiValidation } from "@/lib/validation";
import { safeJsonResponse } from "@/utils/apiResponse";
import { verifyFocus } from "@/helpers/apimVerification";
import {
  deleteRecipePersonalNoteSchema,
  queryRecipePersonalNoteSchema,
  recipesPersonalNoteSchema,
} from "@/helpers/fieldValidation/recipePersonalNote";

import { decryptObject } from "@/helpers/noncehelper";
import { defaultBannerCode } from "@/utils/constant";
const BANNER = process.env.NEXT_PUBLIC_BANNER || defaultBannerCode;

/**
 * @function POST
 * @description Handles adding or editing a personal note.
 */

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
    const user_id = isVerified?.uid;
    if (!user_id) {
      return NextResponse.json(
        { error: "user_id is a required query parameter" },
        { status: 400 }
      );
    }

    const encrypted = await req.json();
    const decryptedData = decryptObject(encrypted) as any;
    decryptedData.user_id = user_id;
    return await serverApiValidation(
      recipesPersonalNoteSchema,
      async (body) => {
        let result;
        if (body.type === "Add") {
          result = await addRecipePersonalNote(body);
        } else if (body.type === "Edit") {
          result = await editRecipePersonalNote(body);
        } else {
          return NextResponse.json(
            { error: "Invalid Request Type." },
            { status: 404 }
          );
        }
        const statusCode = result.status ?? 200;
        return NextResponse.json(result, { status: statusCode });
      }
    )(decryptedData);
  } catch (error: any) {
    console.error("Request processing error:", error.message || error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}

/**
 * @function GET
 * @description Retrieves personal note for specified user_id & recipe_id.
 */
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
    const user_id = isVerified?.uid;
    if (!user_id) {
      return NextResponse.json(
        { error: "user_id is a required query parameter" },
        { status: 400 }
      );
    }

    const searchParams = Object.fromEntries(req.nextUrl.searchParams);

    const parsedQuery = queryRecipePersonalNoteSchema.safeParse(searchParams);
    if (!parsedQuery.success) {
      return NextResponse.json(
        { error: parsedQuery.error.errors },
        { status: 400 }
      );
    }

    const whereCondition: any = {};
    const { recipe_id } = parsedQuery.data;

    whereCondition.user_id = user_id;
    whereCondition.recipe_id = recipe_id;
    whereCondition.banner = BANNER;
    const personalNote = await db.personalNote.findOne({
      where: whereCondition,
    });

    if (!personalNote || personalNote.length === 0) {
      return NextResponse.json(
        { error: "No Personal note found for the recipe." },
        { status: 200 }
      );
    }

    const personalNoteData =
      personalNote && typeof personalNote.toJSON === "function"
        ? (() => {
            const { user_id: _, ...rest } = personalNote.toJSON();
            return rest;
          })()
        : null;

    return NextResponse.json(
      safeJsonResponse({ data: personalNoteData }, true)
    );
  } catch (error: any) {
    console.error("Error retrieving data:", error.message || error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again later." },
      { status: 500 }
    );
  }
}

/**
 * @function DELETE
 * @description Deletes user's personal note.
 */
export async function DELETE(req: NextRequest) {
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
    const user_id = isVerified?.uid;
    if (!user_id) {
      return NextResponse.json(
        { error: "user_id is a required query parameter" },
        { status: 400 }
      );
    }

    const encrypted = await req.json();
    const body = decryptObject(encrypted) as any;

    const parsedBody = deleteRecipePersonalNoteSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(
        { error: parsedBody.error.errors },
        { status: 400 }
      );
    }

    const { id } = parsedBody.data;
    const personalNote = await db.personalNote.findOne({
      where: { id, user_id, banner: BANNER },
    });
    if (!personalNote) {
      return NextResponse.json(
        {
          error: "Personal Note does not exist.",
        },
        { status: 404 }
      );
    }

    // Perform deletion
    await db.personalNote.destroy({ where: { id, user_id, banner: BANNER } });

    const personalNoteData =
      personalNote && typeof personalNote.toJSON === "function"
        ? (() => {
            const { user_id: _, ...rest } = personalNote.toJSON();
            return rest;
          })()
        : null;

    return NextResponse.json({
      message: "Your personal note was successfully deleted.",
      deleted: personalNoteData,
      status: 200,
    });
  } catch (error: any) {
    console.error("Error deleting personal note:", error.message || error);
    return NextResponse.json(
      {
        error: "Something went wrong. Please try again later.",
      },
      { status: 500 }
    );
  }
}

/**
 * @function addRecipePersonalNote
 * @description Adds a new personal note if it doesn't already exist.
 */
const addRecipePersonalNote = async (data: any) => {
  const { user_id, personal_note, recipe_id } = data;
  const existingRecipePersonalNote = await db.personalNote.findOne({
    where: {
      user_id,
      recipe_id: recipe_id.toString(),
      banner: BANNER,
    },
  });

  if (!existingRecipePersonalNote) {
    const data = await db.personalNote.create({
      user_id,
      recipe_id: recipe_id.toString(),
      personal_note,
      banner: BANNER,
    });
    const personalNoteData =
      data && typeof data.toJSON === "function"
        ? (() => {
            const { user_id: _, ...rest } = data.toJSON();
            return rest;
          })()
        : null;
    return {
      message: `Personal Note has been saved successfully.`,
      data: { PersonalNote: personalNoteData },
      status: 200,
    };
  } else {
    return {
      error: "Note already exist.",
      status: 409,
    };
  }
};

/**
 * @function editRecipePersonalNote
 * @description Updates an existing personal note.
 */
const editRecipePersonalNote = async (data: any) => {
  const { user_id, id, personal_note } = data;

  // Find Recipe Meta by ID
  const personalNote = await db.personalNote.findOne({
    where: { id: id, user_id, banner: BANNER },
  });

  if (!personalNote) {
    return {
      error: "Personal Note not found.",
      status: 404,
    };
  }
  // Update personal_note
  personalNote.personal_note = personal_note;
  personalNote.updated_at = new Date();
  const updatedPersonalNoteRaw = await personalNote.save();
  const updatedPersonalNote =
    updatedPersonalNoteRaw &&
    typeof updatedPersonalNoteRaw.toJSON === "function"
      ? (() => {
          const { user_id, ...rest } = updatedPersonalNoteRaw.toJSON();
          return rest;
        })()
      : null;

  return {
    message: "Personal Note has been updated successfully.",
    data: updatedPersonalNote,
    status: 200,
  };
};
