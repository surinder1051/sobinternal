import { z } from "zod";


export const addEditListSchema = z.object({
    list_name: z.string().min(1, "list_name is required"),
    id: z.string().nullable(),
    type: z.enum(["Add", "Edit"]),
  });

export const deleteRecipeListsSchema = z.object({
  recipeLists: z.string().min(1, "recipeLists is required and must be a comma-separated string"),
});

export const deleteRecipesSchema = z.object({
  data: z.object({
    recipeIds: z.array(z.string().min(1)).nonempty("recipeIds must contain at least one ID"),
    recipeList: z.string().min(1, "recipeList is required"),
  }),
});

export const toggleFavoriteSchema = z.object({
    list_id: z.string().min(1, "list_id is required"),
    recipe_id: z.string().min(1, "recipe_id is required"),
});

export const mergeRecipeListsSchema = z.object({
  data: z.object({
    recipe_list: z
      .array(z.string().min(1))
      .nonempty("At least one recipe_list ID is required"),
    list_name: z.string().min(1, "list_name is required"),
    is_deleted: z.boolean().optional(),
    is_default: z.any().optional(), // You can replace `z.any()` with a specific type if known
    is_pinned: z.any().optional(),  // Same here
  }),
});
