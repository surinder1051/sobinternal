// app/sitemaps/stores/sitemap.ts
import type { MetadataRoute } from "next";
import { algoliaIndexesConfig, getAlgoliaSlugsNormal } from "@/lib/algoliaUtils";

// Revalidate every hour
export const revalidate = 3600;

/**
 * Generates the sitemap for store pages fetched from Algolia.
 * @returns An array of sitemap entries for store pages.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "";

  // Prevent sitemap generation for localhost environments
  if (baseUrl?.includes("localhost")) {
    return [];
  }

  // Find the configuration for the 'stores' index
  const storesIndex = algoliaIndexesConfig.find((index) => index.type === "stores");

  if (!storesIndex) {
    console.error("Stores index configuration not found for sitemap.");
    return []; // Return empty sitemap if config is missing
  }

  // Fetch slugs for store pages from Algolia
  // The second element (storeNumbersFound) is not needed here but returned by getAlgoliaSlugsNormal
  const [slugs] = await getAlgoliaSlugsNormal(
    storesIndex.type,
    storesIndex.index,
    storesIndex.filters,
    storesIndex.attributesToRetrieve
  );

  // Map the fetched slugs to sitemap entries
  return slugs.map((slug) => ({
    url: `${baseUrl}/stores/${slug.replace(/^\/+/, "")}`, // Construct full URL for store page
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));
}
