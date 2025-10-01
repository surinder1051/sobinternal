// app/sitemaps/articles/sitemap.ts
import type { MetadataRoute } from "next";
import { algoliaIndexesConfig, getAlgoliaSlugsNormal } from "@/lib/algoliaUtils";

// Revalidate every hour
export const revalidate = 3600;

/**
 * Generates the sitemap for article pages fetched from Algolia.
 * @returns An array of sitemap entries for article pages.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "";

  // Prevent sitemap generation for localhost environments
  if (baseUrl?.includes("localhost")) {
    return [];
  }

  // Find the configuration for the 'articles' index
  const articlesIndex = algoliaIndexesConfig.find((index) => index.type === "articles");

  if (!articlesIndex) {
    console.error("Articles index configuration not found for sitemap.");
    return []; // Return empty sitemap if config is missing
  }

  // Fetch slugs for article pages from Algolia
  const [slugs] = await getAlgoliaSlugsNormal(
    articlesIndex.type,
    articlesIndex.index,
    articlesIndex.filters,
    articlesIndex.attributesToRetrieve
  );

  // Map the fetched slugs to sitemap entries
  return slugs.map((slug) => ({
    url: `${baseUrl}/articles/${slug.replace(/^\/+/, "")}`, // Construct full URL for article page
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));
}
