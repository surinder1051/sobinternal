"use server";
import RecipeCategorieList from "@/templates/recipes/RecipeCategorieList";
import AlgoliaSearchProvider from "@/templates/algolia/SearchProvider";
import { algoliaConfig } from "@/services/algolia/config";
import getMessage from "@/templates/recipes/common/commonRecipeFunctions/getAemMessage";
import { WEB_META_TITLE, webBaseUrl } from "@/utils/constant";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<any> {
  const slug = (await params)?.slug;
  const slugToTitle = (slug: string): string => {
    return decodeURIComponent(slug)
      .replace(/-/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };
  const title = slugToTitle(slug);
  return {
    title: `${title} | Recipe Tag | ${WEB_META_TITLE}`,
    alternates: {
      canonical: `${webBaseUrl}/recipe-tag/${slug}`,
    },
  };
}
const recipes = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const slug = (await params)?.slug;
  const aemServerData = await getMessage();
  return (
    <AlgoliaSearchProvider indexName={algoliaConfig.indexNames.recipeSort.newestDate}>
      <RecipeCategorieList text="Recipes" slug={slug} aemServerData={aemServerData} />
    </AlgoliaSearchProvider>
  );
};

export default recipes;
