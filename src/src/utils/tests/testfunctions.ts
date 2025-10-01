import {
  fetchDataFromAlgoliaById,
  getEnrichList,
  getPayloadForAlgolia,
} from "@/services/algolia";
import { algoliaConfig } from "@/services/algolia/config";
export const getModifiedRecipe = (result: any, recipeList: any[]) => {
  const newRecipe = {
    id: result?.payload?.data?.id,
    list_name: result?.payload?.data?.list_name,
    created_at: result?.payload?.data?.created_at,
    recipes: [],
  };

  if (!newRecipe.id) {
    return [newRecipe, ...recipeList];
  }

  const existingIndex = recipeList.findIndex(
    (item) => item.id === newRecipe.id
  );

  if (existingIndex !== -1) {
    const updatedList = [...recipeList];
    const existingItem = updatedList[existingIndex];

    updatedList[existingIndex] = {
      ...existingItem,
      ...newRecipe,
      recipes: existingItem.recipes,
    };
    return updatedList;
  }

  return [newRecipe, ...recipeList];
};

export const fetchAndSet = async (recipeListData: any) => {
  const payload = getPayloadForAlgolia(recipeListData);
  try {
    const data: any = await fetchDataFromAlgoliaById(payload);
    const enrichedList = getEnrichList(recipeListData, data);
    return enrichedList;
  } catch (error) {
    console.error("Error fetching Algolia data:", error);
    return null;
  }
};

export const getParsedCookieValue = (
  rawValue: string | null,
  fallbackKey?: string
): string | null => {
  if (!rawValue) return null;

  try {
    const decoded = decodeURIComponent(rawValue);
    const parsed = JSON.parse(decoded);

    if (typeof parsed === "string") return parsed;
    if (typeof parsed === "number") return String(parsed);
    if (typeof parsed === "object" && fallbackKey && parsed[fallbackKey]) {
      return String(parsed[fallbackKey]);
    }

    return null;
  } catch {
    return rawValue;
  }
};

export const getUniqueRecipes = async (mealPlanRecipes: any) => {
  const uniqueRecipeIds = new Set();
  const payload = mealPlanRecipes
    .filter((recipe: any) => {
      if (uniqueRecipeIds.has(recipe.recipe_id)) return false;
      uniqueRecipeIds.add(recipe.recipe_id);
      return true;
    })
    .map((recipe: any) => ({
      indexName: algoliaConfig.indexNames.recipes,
      objectID: recipe.recipe_id,
    }));
  return payload;
};
