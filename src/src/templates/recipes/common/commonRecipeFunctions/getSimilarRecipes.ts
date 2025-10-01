import { searchBySingleIndex } from "@/services/algolia";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
const indexName = ALGOLIA_INDEXES.RECIPES.PRIMARY_INDEX ?? "";
 
export const getSimilarRecipes = async (filter: string) => {
  try {
    const relatedRecipesResponse = await searchBySingleIndex({
      indexName,
      searchParams: {
        filters: filter,
      },
    });
    return relatedRecipesResponse.hits ?? [];
  } catch (error) {
    console.error("Error fetching similar recipes:", error);
    return [];
  }
};