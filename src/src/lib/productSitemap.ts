import { algoliaIndexesConfig, getAlgoliaSlugsConcurrent, getAllStoreNumbers } from "./algoliaUtils";

const cache = new Map<string, { data: { slugs: string[]; total: number }; timestamp: number }>();
const CACHE_DURATION_SECONDS = 60 * 60 * 24;

export default async function CachedProductsSitemap() {
    const cacheKey = "all_products_sitemap_data";
    const cachedData = cache.get(cacheKey);
    const now = Date.now();

    if (cachedData && (now - cachedData.timestamp < CACHE_DURATION_SECONDS * 1000)) {
        console.log(`Cache hit for CachedProductsSitemap.`);
        return cachedData.data;
    }

    console.log(`Cache miss for CachedProductsSitemap. Fetching new data...`);

    const productsIndex = algoliaIndexesConfig.find((index) => index.type === "products");

    if (!productsIndex) {
        console.error("Products index configuration not found for sitemap.");
        const emptyResult = { slugs: [], total: 0 };
        cache.set(cacheKey, { data: emptyResult, timestamp: now });
        return emptyResult;
    }

    const storeIDs = await getAllStoreNumbers();

    const slugs = await getAlgoliaSlugsConcurrent(
        productsIndex.index,
        productsIndex.filters,
        productsIndex.attributesToRetrieve,
        storeIDs
    );

    const result = {
        slugs,
        total: slugs.length
    };

    cache.set(cacheKey, { data: result, timestamp: now });
    console.log(`CachedProductsSitemap data fetched and cached. Total slugs: ${result.total}`);

    return result;
}
