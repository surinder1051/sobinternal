import { z } from "zod";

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

// Recipe ID can be a required string or a positive integer
const recipeId = z.union([
  requiredString("recipe_id"),
  positiveInt("recipe_id"),
]);

// Schema for "Add"
const addRecipePersonalNoteSchema = z.object({
  type: z.literal("Add"),
  recipe_id: recipeId,
  personal_note: requiredString("personal_note").max(256, {
    message: "personal_note must be at most 256 characters",
  }),
});

// Schema for "Edit"
const editRecipePersonalNoteSchema = z.object({
  type: z.literal("Edit"),
  id: positiveInt("id"),
  personal_note: requiredString("personal_note").max(256, {
    message: "personal_note must be at most 256 characters",
  }),
});

// Discriminated Union for "Add" or "Edit"
export const recipesPersonalNoteSchema = z.discriminatedUnion("type", [
  addRecipePersonalNoteSchema,
  editRecipePersonalNoteSchema,
]);

// Query schema with reusable functions
export const queryRecipePersonalNoteSchema = z.object({
  id: positiveInt("id").optional(),
  recipe_id: z.union([z.string(), z.number()]),
});

// Delete schema with reusable functions
export const deleteRecipePersonalNoteSchema = z.object({
  id: positiveInt("id"), // positive number
});
