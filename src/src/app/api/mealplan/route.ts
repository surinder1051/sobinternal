import { NextRequest, NextResponse } from "next/server";
import db from "@/database/models";
import {
  getMealPlanSchema,
  getQuerySchema,
  deleteSchema,
} from "@/helpers/fieldValidation/mealPanning";
import { serverApiValidation } from "@/lib/validation";
import { Op } from "sequelize";
import { safeJsonResponse } from "@/utils/apiResponse";
import { verifyFocus } from "@/helpers/apimVerification";
import { decryptObject } from "@/helpers/noncehelper";
import { InferAttributes } from "sequelize";
import { MealPlanPayload } from "@/utils/types/mealplan";
import { defaultBannerCode } from "@/utils/constant";
const BANNER = process.env.NEXT_PUBLIC_BANNER || defaultBannerCode;

type MealPlan = InferAttributes<typeof db.mealPlans>;
/**
 * @function POST
 * @description Handles adding or editing a meal plan.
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
    const timeZone = req.headers.get("x-user-timezone") || "UTC";
    const mealPlanSchema = getMealPlanSchema(timeZone);
    return await serverApiValidation(mealPlanSchema, async (body) => {
      let result;
      if (body.type === "Add") {
        result = await addMealPlan(body);
      } else if (body.type === "Edit") {
        result = await editMealPlan(body);
      } else {
        return NextResponse.json(
          { error: "Invalid Request Type." },
          { status: 404 }
        );
      }
      return NextResponse.json(result);
    })(decryptedData);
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
 * @description Retrieves meal plans based on query parameters.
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
    const timeZone = req.headers.get("x-user-timezone") || "UTC";
    const searchParams = Object.fromEntries(req.nextUrl.searchParams);
    searchParams.timezone = timeZone;
    const querySchema = getQuerySchema(timeZone);
    const parsedQuery = querySchema.safeParse(searchParams);
    if (!parsedQuery.success) {
      return NextResponse.json(
        { error: parsedQuery.error.errors },
        { status: 400 }
      );
    }

    const whereCondition: any = {};
    const { start_date, end_date, recipe_id } = parsedQuery.data;

    whereCondition.banner = BANNER;
    whereCondition.user_id = user_id;
    // Convert start_date and end_date to UTC range
    const start = new Date(`${start_date}T00:00:00.000Z`);
    const end = new Date(`${end_date}T23:59:59.999Z`);

    whereCondition.schedule_date = {
      [Op.between]: [start, end],
    };

    if (recipe_id) {
      whereCondition.recipe_id = recipe_id;
    }

    const mealPlans = await db.mealPlans.findAll({
      where: whereCondition,
      order: [["schedule_date", "ASC"]],
      attributes: { exclude: ["user_id"] },
    });

    if (!mealPlans || mealPlans.length === 0) {
      return NextResponse.json({
        message: "No meal plan found for the selected dates.",
        status: 404,
      });
    }
    //console.log(mealPlans,'mealPlansmealPlans')
    return NextResponse.json(safeJsonResponse({ data: mealPlans }, true));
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
 * @description Deletes specified meal plans.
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

    const parsedBody = deleteSchema.safeParse(body);
    if (!parsedBody.success) {
      return NextResponse.json(
        { error: parsedBody.error.errors },
        { status: 400 }
      );
    }

    const { meal_plan_ids } = parsedBody.data;

    const errorsMessages: any[] = [];
    const successfullyDeleted: any[] = []; // Store successfully deleted IDs

    for (const id of meal_plan_ids) {
      const mealPlan = await db.mealPlans.findOne({ where: { id, user_id, banner: BANNER, } });

      if (!mealPlan) {
        errorsMessages.push(`Meal Plan not found.`);
        continue;
      }

      // Perform deletion
      await db.mealPlans.destroy({ where: { id, user_id , banner: BANNER,} });

      // Store the successfully deleted ID
      successfullyDeleted.push(id);
    }

    if (errorsMessages.length > 0) {
      return NextResponse.json({
        message: errorsMessages,
        deleted: successfullyDeleted,
        status: errorsMessages.length === meal_plan_ids.length ? 400 : 207,
      });
    }

    return NextResponse.json({
      message: "Your meal plan was successfully deleted.",
      deleted: successfullyDeleted,
      status: 200,
    });
  } catch (error: any) {
    console.error("Error deleting meal plan(s):", error.message || error);
    return NextResponse.json(
      {
        error: "Something went wrong. Please try again later.",
      },
      { status: 500 }
    );
  }
}

/**
 * @function addMealPlan
 * @description Adds a new meal plan if it doesn't already exist.
 */
const addMealPlan = async (data: any) => {
  const { user_id, meal_type_id, schedule_date, recipe_ids } = data;
  const errorsMessages: any[] = [];

  const sqlDate = convertToSQLDateTime(schedule_date);
  const uniqueRecipeIds: string[] = Array.from(
    new Set(recipe_ids.map((id: string | number) => id.toString()))
  );

   const existingPlansAll: MealPlan[] = await db.mealPlans.findAll({
    where: {
      user_id,
      schedule_date: sqlDate,
      banner: BANNER,
    },
  });
  if (existingPlansAll.length >= 10) {
    return {
      message: "You cannot add more than 10 meals for this meal date.",
      status: 400,
    };
  }
 const totalCounts = existingPlansAll.length + uniqueRecipeIds.length;

 if(totalCounts > 10){
   return {
      message: "You cannot add more than 10 meals for this meal date.",
      status: 400,
    };
 }

  //Fetching all existing meal plans
  const existingPlans: MealPlan[] = await db.mealPlans.findAll({
    where: {
      user_id,
      meal_type_id,
      schedule_date: sqlDate,
      recipe_id: uniqueRecipeIds, 
      banner: BANNER,
    },
  });

  //Set of existing recipe_ids
  const existingRecipeIdSet = new Set(
    existingPlans.map((plan) => plan.recipe_id)
  );

  //Preparing new meal plans
  const newMealPlans: MealPlanPayload[] = [];

  uniqueRecipeIds.forEach((recipe_id: string) => {
    if (!existingRecipeIdSet.has(recipe_id)) {
      newMealPlans.push({
        meal_type_id,
        user_id,
        recipe_id: recipe_id,
        schedule_date: sqlDate,
        banner: BANNER ?? "",
      });
    } else {
      errorsMessages.push(
        `Recipe ID ${recipe_id} is already added for this meal type on ${schedule_date}.`
      );
    }
  });

  //Bulk creating the new plans
  const newMealPlanRaw = await db.mealPlans.bulkCreate(newMealPlans);
  // Filter out nulls and strip user_id from each record
  const newMealPlan = Array.isArray(newMealPlanRaw)
    ? newMealPlanRaw
        .filter((plan) => plan && typeof plan.toJSON === "function")
        .map((plan) => {
          const { user_id, ...rest } = plan.toJSON();
          return rest;
        })
    : null;
  if (errorsMessages.length > 0) {
    return {
      message: errorsMessages,
      data: { MealPlan: newMealPlan },
      status: 409,
    };
  }

  return {
    message: `Your recipe${recipe_ids.length > 1 ? "s were" : " was"} successfully added to your meal plan.`,
    data: { MealPlan: newMealPlan },
    status: 200,
  };
};

/**
 * @function editMealPlan
 * @description Updates an existing meal plan's schedule date.
 */
const editMealPlan = async (data: any) => {
  const { user_id, meal_plan_id, schedule_date } = data;

  // Find meal plan by ID
  const mealPlan = await db.mealPlans.findOne({
    where: { id: meal_plan_id, user_id , banner: BANNER,},
  });
  if (!mealPlan) {
    return { message: "Meal Plan not found.", status: 404 };
  }

  const existingPlansAll: MealPlan[] = await db.mealPlans.findAll({
    where: {
      user_id,
      schedule_date: convertToSQLDateTime(schedule_date),
      banner: BANNER,
    },
  });
  if (existingPlansAll.length >= 10) {
    return {
      message: "You cannot add more than 10 meals for this meal date.",
      status: 400,
    };
  }

  const alreadyExists = await db.mealPlans.findOne({
    where: {
      user_id: mealPlan?.user_id,
      meal_type_id: mealPlan?.meal_type_id,
      recipe_id: mealPlan?.recipe_id.toString(),
      schedule_date: convertToSQLDateTime(schedule_date),
      banner: BANNER,
    },
  });

  if (alreadyExists) {
    return { message: "Meal Plan already exists.", status: 409 };
  }
  // Update schedule_date
  mealPlan.schedule_date = schedule_date;
  mealPlan.updated_at = new Date();
  const updatedMealPlanRaw = await mealPlan.save();
  const updatedMealPlan =
    updatedMealPlanRaw && typeof updatedMealPlanRaw.toJSON === "function"
      ? (() => {
          const { user_id, ...rest } = updatedMealPlanRaw.toJSON();
          return rest;
        })()
      : null;
  return {
    message: "Meal Plan has been updated successfully.",
    data: updatedMealPlan,
    status: 200,
  };
};

/**
 * @function convertToSQLDateTime
 * @description Converts a date string to SQL datetime format.
 */
const convertToSQLDateTime = (dateString: string): string => {
  return new Date(dateString + "T00:00:00.000Z").toISOString();
};
