import Recipes from "@/templates/recipes/RecipeListing";
import { algoliaConfig } from "@/services/algolia/config";
import AlgoliaSearchProvider from "@/templates/algolia/SearchProvider";
import type { Metadata } from "next";
import getMessage, {
  aemRecipes,
} from "@/templates/recipes/common/commonRecipeFunctions/getAemMessage";
import { WEB_META_TITLE, webBaseUrl } from "@/utils/constant";
export const metadata: Metadata = {
  title: `Easy Food & Beverage Recipes | ${WEB_META_TITLE}`,
  description:
    "Discover easy food & beverage recipes that anyone can make! Delicious, quick, and perfect for every occasion. Try our favorites and impress today!",
  alternates: {
    canonical: `${webBaseUrl}/recipes`,
  },
};

const recipes = async () => {
  const [aemServerData, aemRecipeData] = await Promise.all([
    getMessage(),
    aemRecipes(),
  ]);

  return (
    <AlgoliaSearchProvider
      indexName={algoliaConfig.indexNames.recipeSort.newestDate}
    >
      <Recipes
        text="Recipes"
        aemServerData={aemServerData}
        aemRecipeData={aemRecipeData}
      />
    </AlgoliaSearchProvider>
  );
};

export default recipes;
