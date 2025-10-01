// lib/algoliaUtils.ts
import fs from "fs";
import path from "path";
import { algoliaServer } from "@dxp-feed/algolia/dist/services/searchServer";
import { algoliaConfig } from "@/services/algolia/config";
import { toSlug } from "@/templates/recipes/common/commonRecipeFunctions";

// Initialize Algolia server instance
export const algoliaServerInstance = algoliaServer(
  algoliaConfig.appId,
  algoliaConfig.apiKey
);

// Define headers for Algolia requests
export const REFERER_HEADER = {
  headers: {
    referer: `${process.env.ACCESS_CONTROL_ALLOW_ORIGIN ?? ""}/`,
  },
};

// Interface for Algolia index configuration
export interface AlgoliaIndexConfig {
  index: string;
  type: string; // Used for URL path segment, e.g., "stores", "recipes"
  filters: string;
  concurrent: boolean;
  attributesToRetrieve: string[];
}

// Configuration for Algolia indexes
export const algoliaIndexesConfig: AlgoliaIndexConfig[] = [
  {
    index: algoliaConfig.indexNames.stores,
    type: "stores",
    filters: `bannerCode:${process.env.NEXT_PUBLIC_DEFAULT_BANNER}`,
    concurrent: false,
    attributesToRetrieve: ["slug", "storeNumber"],
  },
  {
    index: algoliaConfig.indexNames.recipes,
    type: "recipes",
    filters: `bannerCode:${process.env.NEXT_PUBLIC_DEFAULT_BANNER}`,
    concurrent: false,
    attributesToRetrieve: ["pageSlug", "recipeTags"],
  },
  {
    index: algoliaConfig.indexNames.articles,
    type: "articles",
    filters: `bannerCode:${process.env.NEXT_PUBLIC_DEFAULT_BANNER}`,
    concurrent: false,
    attributesToRetrieve: ["pageSlug"],
  },
  {
    index: algoliaConfig.indexNames.products,
    type: "products",
    filters: "isVisible:true AND isMassOffers:false",
    concurrent: true,
    attributesToRetrieve: ["pageSlug", "hierarchicalCategories.lvl1"],
  },
];

/**
 * Fetches slugs from an Algolia index sequentially (normal browsing).
 * This function handles pagination using cursors.
 * If the content type is "recipes", it also generates slugs for recipe tags.
 * If the content type is "stores", it also returns the store numbers found.
 * @param type The type of content (e.g., "stores", "recipes", "articles").
 * @param indexName The Algolia index name to query.
 * @param filters Algolia filters string to apply to the query.
 * @param attributesToRetrieve An array of attributes to retrieve from Algolia hits.
 * @returns A tuple containing an array of unique slugs and an array of store numbers (empty if not stores type).
 */
export async function getAlgoliaSlugsNormal(
  type: string,
  indexName: string,
  filters: string,
  attributesToRetrieve: string[],
): Promise<[string[], string[]]> {
  const uniqueSlugs = new Set<string>();
  const storeNumbersFound = new Set<string>();
  let cursor: string | undefined;

  try {
    do {
      const response = await algoliaServerInstance.browse(
        {
          indexName,
          browseParams: {
            cursor,
            hitsPerPage: 1000, // Fetch 1000 hits per page
            attributesToRetrieve,
            filters,
          },
        },
        REFERER_HEADER
      );
      response.hits.forEach((hit: any) => {
        const slug = (hit.pageSlug ?? hit.slug)?.trim(); // Use pageSlug or slug
        if (slug) {
          uniqueSlugs.add(slug);
          // Special handling for recipes to include recipe tags
          if (type === "recipes" && hit.recipeTags) {
            hit.recipeTags.map((recipeTag: string) => {
              const tagSlug = `recipe-tag/${toSlug(recipeTag.trim())}`;
              uniqueSlugs.add(
                // Encode URI components for safe URL construction
                tagSlug.split("/").map(encodeURIComponent).join("/")
              );
            });
          } else if (type === "stores" && hit.storeNumber) {
            // Collect store numbers if processing stores
            storeNumbersFound.add(hit.storeNumber);
          }
        }
      });
      cursor = response.cursor; // Get cursor for the next iteration
    } while (cursor); // Continue until no more cursors (all pages fetched)

    return [Array.from(uniqueSlugs), Array.from(storeNumbersFound)];
  } catch (error) {
    console.error(`Error fetching slugs from ${indexName} (Normal):`, error);
    return [[], []]; // Return empty arrays on error
  }
}

/**
 * Fetches slugs from an Algolia index using concurrent requests, ideal for large datasets.
 * Primarily used for products and can filter by store IDs.
 * This function also handles hierarchical categories for products.
 * @param indexName The Algolia index name to query.
 * @param filters Algolia filters string to apply.
 * @param attributesToRetrieve An array of attributes to retrieve.
 * @param storeIDs Optional array of store IDs to filter products by.
 * @returns An array of unique slugs.
 */
export async function getAlgoliaSlugsConcurrent(
  indexName: string,
  filters: string,
  attributesToRetrieve: string[],
  storeIDs: string[] = [] // Optional: takes storeIDs as an argument for filtering
): Promise<string[]> {
  const BATCH_SIZE = 1000; // Number of hits per request
  const CONCURRENT_REQUESTS = 30; // Number of concurrent browse requests
  const uniqueSlugs = new Set<string>();
  let cursor: string | undefined;

  try {
    // Construct combined filters, including store IDs if provided
    const combinedFilters =
      storeIDs.length > 0
        ? `${filters} AND (storeId:${storeIDs.join(" OR storeId:")})`
        : filters;

    // Perform an initial request to get the first batch and cursor
    const initialResponse = await algoliaServerInstance.browse(
      {
        indexName,
        browseParams: {
          hitsPerPage: BATCH_SIZE,
          attributesToRetrieve,
          filters: combinedFilters,
        },
      },
      REFERER_HEADER
    );
    initialResponse.hits.forEach((hit: any) => {
      const slug = hit.pageSlug?.trim();
      if (slug) uniqueSlugs.add(slug);
    
      // Handle hierarchical categories for products
      if (hit.hierarchicalCategories?.lvl1?.length > 0) {
        hit.hierarchicalCategories.lvl1.forEach((category: string) => {
          const parts = category.split(" > ").map((part) =>
            part.trim().replace(/\s|%20/g, "__")
          );
          const catSlug = `category/${parts.join("/")}`;
          uniqueSlugs.add(catSlug);
        });
      }
    });
    cursor = initialResponse.cursor; // Get the cursor for subsequent requests

    // Continue browsing concurrently until no more cursors
    while (cursor) {
      const requests = [];
      let currentCursor: string | undefined = cursor;

      // Create concurrent browse requests
      for (let i = 0; i < CONCURRENT_REQUESTS && currentCursor; i++) {
        requests.push(
          algoliaServerInstance
            .browse(
              {
                indexName,
                browseParams: {
                  hitsPerPage: BATCH_SIZE,
                  cursor: currentCursor, // Use the current cursor for each request
                  attributesToRetrieve,
                  filters: combinedFilters,
                },
              },
              REFERER_HEADER
            )
            .then((response) => {
              response.hits.forEach((hit: any) => {
                const slug = hit.pageSlug?.trim();
                if (slug) uniqueSlugs.add(slug);
            
                if (hit.hierarchicalCategories?.lvl1?.length > 0) {
                  hit.hierarchicalCategories.lvl1.forEach((category: string) => {
                    const sanitizedSlug = category
                      .trim()
                      .split(" > ")
                      .map((segment) =>
                        encodeURIComponent(segment.trim().replace(/\s|%20/g, "__"))
                      )
                      .join("/");
            
                    if (sanitizedSlug) uniqueSlugs.add(`category/${sanitizedSlug}`);
                  });
                }
              });
              return response.cursor; // Return the cursor from this response
            })    
        );
        currentCursor = undefined; // Ensure loop gets next cursor from results or stops
      }

      const cursors = await Promise.all(requests); // Wait for all concurrent requests to complete
      cursor = cursors[cursors.length - 1]; // Get the last cursor to continue pagination
    }

    return Array.from(uniqueSlugs);
  } catch (error) {
    console.error(`Error fetching slugs from ${indexName} (Concurrent):`, error);
    return []; // Return empty array on error
  }
}

/**
 * Fetches all store numbers from the Algolia 'stores' index.
 * This is a dedicated function to provide store IDs for filtering products,
 * addressing the dependency between product and store data.
 * @returns An array of unique store numbers.
 */
export async function getAllStoreNumbers(): Promise<string[]> {
  const storeNumbers = new Set<string>();
  let cursor: string | undefined;
  // Find the configuration for the 'stores' index
  const storesIndexConfig = algoliaIndexesConfig.find(config => config.type === "stores");

  if (!storesIndexConfig) {
    console.error("Stores index configuration not found for fetching store numbers.");
    return [];
  }

  try {
    do {
      const response = await algoliaServerInstance.browse(
        {
          indexName: storesIndexConfig.index,
          browseParams: {
            cursor,
            hitsPerPage: 1000,
            attributesToRetrieve: ["storeNumber"], // Only need storeNumber
            filters: storesIndexConfig.filters,
          },
        },
        REFERER_HEADER
      );
      response.hits.forEach((hit: any) => {
        if (hit.storeNumber) {
          storeNumbers.add(hit.storeNumber);
        }
      });
      cursor = response.cursor;
    } while (cursor);

    return Array.from(storeNumbers);
  } catch (error) {
    console.error(`Error fetching all store numbers:`, error);
    return [];
  }
}

// Determine the application directory for static route scanning
export const APP_DIR = path.join(
  process.cwd(),
  // In production, Next.js puts app routes under .next/server/app
  process.env.NODE_ENV !== "production" ? "src/app" : ".next/server/app"
);

/**
 * Recursively scans the application directory to find static routes (page.js/tsx/jsx files).
 * Skips dynamic routes (e.g., [slug]) and route groups (e.g., (marketing)).
 * @param dir The current directory to scan.
 * @param basePath The base path accumulated so far.
 * @returns An array of static route paths.
 */
export const getStaticRoutes = (dir: string, basePath = ""): string[] => {
  let routes: string[] = [];
  const files = fs.readdirSync(dir);

  // Keep track of whether a page.js was found in the current directory *before* processing subdirectories.
  let pageFileInCurrentDir = false;

  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      const isDynamicSegmentOrRouteGroup =
        (file.startsWith("[") && file.endsWith("]")) ||
        (file.startsWith("(") && file.endsWith(")"));

      // If it's a dynamic segment or route group, the basePath for its children
      // should remain the same as the current basePath because the segment itself
      // doesn't contribute to the static URL structure.
      // Otherwise, append the directory name to the basePath.
      const nextBasePath = isDynamicSegmentOrRouteGroup
        ? basePath
        : `${basePath}/${file}`;

      // Recursively get routes from subdirectories
      routes = routes.concat(getStaticRoutes(filePath, nextBasePath));

    } else if (["page.js", "page.tsx", "page.jsx"].includes(file)) {
      // If a 'page' file is found, add the current basePath as a route.
      // The root path should be represented as "/".
      const routeToAdd = basePath === "" ? "/" : basePath;

      if (!routes.includes(routeToAdd)) {
        routes.push(routeToAdd);
      }
      pageFileInCurrentDir = true; // Mark that a page file was found in this directory
    }
  }
  routes = Array.from(new Set(routes)).sort((a, b) => a.localeCompare(b));

  return routes;
};