import { minutesToISO, parseHtml, RenderHTML } from "@/helpers/ServerFuncytions";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import { searchBySingleIndex } from "@/services/algolia/server";
import {
  convertToGm,
  formatQuantityValue,
} from "@/templates/recipes/common/commonRecipeFunctions";
import getMessage from "@/templates/recipes/common/commonRecipeFunctions/getAemMessage";
import RecipeDetail from "@/templates/recipes/RecipeDetail";
import {
  DEFAULT_RECIPE_FILTER,
  RecipeImage,
  WEB_META_TITLE,
  webBaseUrl,
} from "@/utils/constant";
import { Metadata, ResolvingMetadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
};

const indexName = ALGOLIA_INDEXES.RECIPES.PRIMARY_INDEX ?? "";
const getRecipeBySlug = async (slug: string) => {
  try {
    const { hits } = await searchBySingleIndex({
      indexName,
      searchParams: {
        filters: `pageSlug:${slug} AND ${DEFAULT_RECIPE_FILTER}`,
      },
    });
    return hits[0];
  } catch (error) {
    console.error("Error fetching  recipes:", error);
    return {};
  }
};

const getSimilarRecipes = async (recipe: any, sortedIngredients: any) => {
  try {
    const relatedRecipesResponse = await searchBySingleIndex({
      indexName,
      searchParams: {
        filters: `cooking.skillLevel:"${
          recipe.cooking?.skillLevel || "easy"
        }" AND cooking.totalTime>=${recipe.cooking?.totalTime} AND (ingredients.ingredient:"${sortedIngredients}") AND ${DEFAULT_RECIPE_FILTER}`,
      },
    });
    return relatedRecipesResponse.hits ?? [];
  } catch (error) {
    console.error("Error fetching similar recipes:", error);
    return [];
  }
};

const similarFilter = async (recipe: any, sortedIngredients: any) => {
  if (recipe.cooking?.totalTime && sortedIngredients) {
    return `cooking.skillLevel:"${
      recipe.cooking?.skillLevel || "easy"
    }" AND cooking.totalTime>=${recipe.cooking?.totalTime} AND (ingredients.ingredient:"${sortedIngredients}")`;
  } else {
    return null;
  }
};

const sortedData = (ingredient: any) => {
  if (!ingredient?.length) return null;
  const result: any = ingredient
    ?.map((item: any) => ({
      ...item,
      quantity: {
        ...item.quantity,
        MetInGm: convertToGm(item.quantity.Met),
      },
    }))
    .reduce((maxItem: any, item: any) => {
      return item.quantity.MetInGm > maxItem.quantity.MetInGm ? item : maxItem;
    });

  return result.ingredient;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const recipe = await getRecipeBySlug(slug);
  return {
    title: `${recipe?.metaTitle?.replace(" | Sobeys Inc.", "") || recipe?.title} | ${WEB_META_TITLE}`,
    description: recipe?.metaDescription ? parseHtml(recipe?.metaDescription) : "Recipe details",
    alternates: {
      canonical: `${webBaseUrl + recipe?.canonicalUrl}`,
    },
    openGraph: {
      images: [
        {
          url: `${RecipeImage + recipe?.featuredImage}`,
          width: 1200,
          height: 630,
          alt: "Recipe Image",
        },
      ],
      title: recipe?.title,
      url: `${webBaseUrl}recipes/${slug}`,
      description: recipe?.metaDescription
      ? parseHtml(recipe?.metaDescription)
      : "Recipe details",
    },
  };
}
const RecipeDetailPage = async ({ params }: Props) => {
  const { slug } = await params;
  const aemServerData = await getMessage();
  const recipe = await getRecipeBySlug(slug);
  const sortedIngredients = recipe ? await sortedData(recipe?.ingredients) : "";
  // const relatedRecipesResponse = recipe
  //   ? await getSimilarRecipes(recipe, sortedIngredients)
  //   : [];
  const similarRecipeFilter = recipe
    ? await similarFilter(recipe, sortedIngredients)
    : "";

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: `${recipe?.title} | ${WEB_META_TITLE}`,
    image: `${RecipeImage + recipe?.featuredImage}`,
    description: `${recipe?.metaDescription}`,
    totalTime: `${minutesToISO(recipe?.cooking?.totalTime)}`,
    recipeYield: `${recipe?.servings}`,
    recipeIngredient: recipe?.ingredients.map(
      (item: {
        quantity: { metric: string; value: string };
        unit: { metric: string };
        ingredient: string;
      }) =>
        `${formatQuantityValue(item?.quantity?.metric)} ${item?.unit?.metric} ${item?.ingredient}`
    ),
    recipeInstructions: recipe?.steps.map((step: string) => ({
      "@type": "HowToStep",
      text: step,
    })),
  };
  return (
    <>
      <script type="application/ld+json">
        {RenderHTML(JSON.stringify(schemaData))}
      </script>
      <RecipeDetail
        slug={slug}
        aemServerData={aemServerData}
        item={recipe}
        similarRecipeFilter={similarRecipeFilter}
      />
    </>
  );
};

export default RecipeDetailPage;
