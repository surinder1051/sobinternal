import {
  algoliaIndexesConfig,
  getAlgoliaSlugsNormal,
} from "@/lib/algoliaUtils";
import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "";

  if (baseUrl?.includes("localhost")) {
    return [];
  }

  const recipesIndex = algoliaIndexesConfig.find(
    (index) => index.type === "recipes"
  );

  if (!recipesIndex) {
    console.error("Recipes index configuration not found for sitemap.");
    return [];
  }

  const [slugs] = await getAlgoliaSlugsNormal(
    recipesIndex.type,
    recipesIndex.index,
    recipesIndex.filters,
    recipesIndex.attributesToRetrieve
  );

  return slugs.map((slug) => {
    const cleanedSlug = slug.replace(/^\/+/, ""); // remove any leading slashes
    const urlPath = cleanedSlug.startsWith("recipe-tag")
      ? `/${cleanedSlug}` // don't prefix with /recipes
      : `/recipes/${cleanedSlug}`; // default to /recipes path

    return {
      url: `${baseUrl}${urlPath}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    };
  });
}
