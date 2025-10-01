import { z } from "zod";
import { isDateOutOfMealPlanRangeServer } from "@/templates/mealPlan/common";
// Reusable field validations
const requiredString = (field: string) =>
  z
    .string({ required_error: `${field} is required` })
    .min(1, { message: `${field} cannot be empty` });

const positiveInt = (field: string) =>
  z.preprocess(
    (val) => (typeof val === "string" ? Number(val) : val), // Convert string to number
    z
      .number({
        required_error: `${field} is required`,
        invalid_type_error: `${field} must be a number`,
      })
      .int({ message: `${field} must be an integer` })
      .positive({ message: `${field} must be a positive integer` })
  );

// Schedule date validation (YYYY-MM-DD format)
const validDate = (field: string, timeZone: string) =>
  z
    .string({ required_error: `${field} is required` })
    .regex(/^\d{4}-\d{2}-\d{2}$/, {
      message: `${field} must be in YYYY-MM-DD format`,
    })
    .refine((date) => !isNaN(Date.parse(date)), {
      message: `${field} must be a valid date`,
    })
    .refine((date) => !isDateOutOfMealPlanRangeServer(date, timeZone), {
      message: `${field} is out of allowed range`,
    });

const getAddMealPlanSchema = (timeZone: string) =>
  z.object({
    type: z.literal("Add"),
    meal_type_id: positiveInt("meal_type_id"),
    recipe_ids: z
      .array(z.union([requiredString("recipe_id"), positiveInt("recipe_id")]))
      .nonempty({ message: "recipe_ids must be a non-empty array" }),
    schedule_date: validDate("schedule_date", timeZone),
  });

//  wrap edit schema in a function
const getEditMealPlanSchema = (timeZone: string) =>
  z.object({
    type: z.literal("Edit"),
    meal_plan_id: positiveInt("meal_plan_id"),
    schedule_date: validDate("schedule_date", timeZone),
  });

//dynamic discriminated union schema
export const getMealPlanSchema = (timeZone: string) =>
  z.discriminatedUnion("type", [
    getAddMealPlanSchema(timeZone),
    getEditMealPlanSchema(timeZone),
  ]);

export const getQuerySchema = (timeZone: string) =>
  z.object({
    id: positiveInt("id").optional(),
    start_date: validDate("start_date", timeZone),
    end_date: validDate("end_date", timeZone),
    recipe_id: z.union([z.string(), z.number()]).optional(),
  });

// Delete schema with reusable functions
export const deleteSchema = z.object({
  meal_plan_ids: z.array(positiveInt("meal_plan_id")), // Array of positive numbers
});
