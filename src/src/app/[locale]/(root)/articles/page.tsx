"use server";
import { fetchAemContent } from "@/services/aem";
import { algoliaConfig } from "@/services/algolia/config";
import AlgoliaSearchProvider from "@/templates/algolia/SearchProvider";
import ArticleListing from "@/templates/articles/ArticleListing";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.ARTICLES);
  return {
    title: data?.brandSlug ?? "Articles",
    description: data?.description ?? "description",
    alternates: {
      canonical: `${webBaseUrl}/articles`,
    },
  };
}

const recipes = () => {
  return (
    <AlgoliaSearchProvider
      indexName={algoliaConfig.indexNames.articleSort.newestDate}
    >
      <ArticleListing searchQuery="" />
    </AlgoliaSearchProvider>
  );
};

export default recipes;
