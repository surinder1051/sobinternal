import { getCache, setCache } from "@/utils/cacheHandler";
import {
  ALGOLIA_INDEXES,
  algoliaConfig,
  POPULAR_SEARCHES_API,
  RECOMMENDATIONS_API,
} from "./config";
import {
  ALGOLIA_ANALYTICS_TAGS,
  CACHE_KEYS,
  CACHE_TTL,
  MIN_VALID_POPULAR_SEARCHES_LENGTH,
  SEARCH_DROPDOWN_MAX_QUICK_LINKS_RESULTS_COUNT,
} from "@/utils/constant";
import { hasProfanity } from "@dxp-feed/algolia/dist/services/profanity";
import {
  AlgoliaSingleIndexType,
  SearchOptionsType,
  IRecentSearch,
  MultiIndexSearchType,
} from "@/utils/types/algolia";
import { algoliaServer } from "@dxp-feed/algolia/dist/services/searchServer";

export const algoliaServerInstance = algoliaServer(
  algoliaConfig.appId,
  algoliaConfig.apiKey
);

export const searchStoresByLocation = async ({
  lat,
  lng,
  indexName = "Store",
  query = "",
  page = 0,
  hitsPerPage = 20,
  userToken,
}: SearchOptionsType): Promise<any> => {
  try {
    const result = await algoliaServerInstance.storeSearchByLatLng({
      lat,
      lng,
      indexName,
      query,
      page,
      hitsPerPage,
      facets: ["departments.type", "address.province"],
    });

    return result;
  } catch (error) {
    console.error("Error searching stores by location:", error);
    throw new Error("Failed to search stores by location.");
  }
};

export const searchByMultiIndex = async (
  queries: MultiIndexSearchType[]
): Promise<any> => {
  try {
    const updatedQueries = queries.map((query) => ({
      ...query,
      analyticsTags: ALGOLIA_ANALYTICS_TAGS,
    }));
    const results = await algoliaServerInstance.multiIndexSearch(
      updatedQueries,
      "none",
      {
        headers: {
          referer: `${process.env.ACCESS_CONTROL_ALLOW_ORIGIN ?? ""}/`,
        },
      }
    );
    return results;
  } catch (error) {
    console.error("Error during multi-index search:", error);
    throw new Error("Failed to perform multi-index search.");
  }
};

export const searchBySingleIndex = async (
  query: AlgoliaSingleIndexType
): Promise<any> => {
  try {
    const searchResults = await algoliaServerInstance.search(
      {
        indexName: query.indexName,
        searchParams: {
          ...query.searchParams,
          analyticsTags: ALGOLIA_ANALYTICS_TAGS,
        },
      },
      {
        headers: {
          referer: `${process.env.ACCESS_CONTROL_ALLOW_ORIGIN ?? ""}/`,
        },
      }
    );
    return searchResults;
  } catch (error) {
    console.error("Error during search:", error);
    throw new Error("Failed to perform search.");
  }
};

type TrendingItemsFilter = {
  product?: string;
  recipe?: string;
  article?: string;
};

export const fetchTrendingItems = async ({
  storeId,
  filter,
}: {
  storeId: string;
  filter?: TrendingItemsFilter;
}) => {
  try {
    const cacheTrendingItems = await getCache(
      CACHE_KEYS.ALGOLIA_POPULAR_DATA(storeId)
    );
    if (cacheTrendingItems) {
      return JSON.parse(cacheTrendingItems);
    }
    const requests = [
      {
        indexName: algoliaConfig.indexNames.products,
        model: "trending-items",
        threshold: 0,
        maxRecommendations: 30,
        facetName: "storeId",
        facetValue: storeId,
        queryParameters: {
          filters: filter?.product,
        },
      },
      {
        indexName: algoliaConfig.indexNames.recipes,
        model: "trending-items",
        threshold: 0,
        maxRecommendations: 30,
        facetName: "bannerCode",
        facetValue: process.env.NEXT_PUBLIC_DEFAULT_BANNER,
        queryParameters: {
          filters: filter?.recipe,
        },
      },
      {
        indexName: algoliaConfig.indexNames.articles,
        model: "trending-items",
        threshold: 0,
        maxRecommendations: 30,
        facetName: "bannerCode",
        facetValue: process.env.NEXT_PUBLIC_DEFAULT_BANNER,
        queryParameters: {
          filters: filter?.article,
        },
      },
    ];

    const response = await fetch(RECOMMENDATIONS_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-algolia-application-id": algoliaConfig.appId,
        "x-algolia-api-key": algoliaConfig.apiKey,
        referer: `${process.env.ACCESS_CONTROL_ALLOW_ORIGIN ?? ""}/`,
      },
      body: JSON.stringify({ requests }),
    });

    const data = await response.json();
    if (response.ok) {
      const results = data?.results;
      if (Array.isArray(results) && results.length >= 3) {
        const responseData = {
          products: results[0],
          recipes: results[1],
          articles: results[2],
        };
        await setCache(
          CACHE_TTL.POPULAR_DATA,
          CACHE_KEYS.ALGOLIA_POPULAR_DATA(storeId),
          JSON.stringify(responseData)
        );
        return responseData;
      } else {
        console.warn("Unexpected recommendations data format: ", results);
        return null;
      }
    } else {
      console.error(
        `HTTP error! status: ${response.status} - ${JSON.stringify(data)}`
      );
      return null;
    }
  } catch (error) {
    console.error("Failed to fetch recommendations: ", error);
    return null;
  }
};

type PopularSearchResponse = { search: string; count: number; nbHits: number };

export const fetchPopularSearches = async (): Promise<{
  searches: PopularSearchResponse[];
} | null> => {
  try {
    // Fetch cached trending items
    const cachedPopularSearches = await getCache(
      CACHE_KEYS.ALGOLIA_POPULAR_SEARCHES
    );
    if (cachedPopularSearches) {
      return JSON.parse(cachedPopularSearches);
    }

    const limit = SEARCH_DROPDOWN_MAX_QUICK_LINKS_RESULTS_COUNT;
    const endDate = getFormattedDate();
    let startDate: string | Date = new Date();
    startDate.setDate(startDate.getDate() - 30);
    startDate = getFormattedDate(new Date(startDate));

    // Define the request params
    const params = {
      index: algoliaConfig.indexNames.products,
      offset: 0,
      limit: 30,
      startDate,
      endDate,
      orderBy: "searchCount",
      direction: "desc",
      revenueAnalytics: false,
      clickAnalytics: false,
      tags: process.env.NEXT_PUBLIC_BANNER,
    };

    // Serialize params to query string
    const stringParams: Record<string, string> = Object.fromEntries(
      Object.entries(params).map(([key, value]) => [key, String(value)])
    );

    // Serialize params to query string
    const queryString = new URLSearchParams(stringParams).toString();

    // Perform the API request
    const response = await fetch(`${POPULAR_SEARCHES_API}?${queryString}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "x-algolia-application-id": algoliaConfig.appId,
        "x-algolia-api-key": algoliaConfig.analyticsApiKey,
        referer: `${process.env.ACCESS_CONTROL_ALLOW_ORIGIN ?? ""}/`,
      },
    });

    if (!response.ok) {
      console.error("API error:", response.status, await response.text());
      return null;
    }

    // Parse the response data
    const responseData = await response.json();
    const searches = responseData?.searches ?? [];
    const hasSearches = new Set<string>();

    // Process and filter the search results
    const processedSearches = searches
      .sort(
        (a: PopularSearchResponse, b: PopularSearchResponse) =>
          b.count - a.count
      ) // Sort by descending count
      .filter((item: PopularSearchResponse) => {
        if (
          !item.search ||
          item.search.length <= MIN_VALID_POPULAR_SEARCHES_LENGTH ||
          hasSearches.has(item.search) ||
          hasProfanity(item.search)
        ) {
          return false;
        }
        hasSearches.add(item.search);
        return true;
      })
      .slice(0, limit);

    // Cache the processed searches
    await setCache(
      CACHE_TTL.POPULAR_SEARCH,
      CACHE_KEYS.ALGOLIA_POPULAR_SEARCHES,
      JSON.stringify(processedSearches)
    );
    return processedSearches;
  } catch (error) {
    console.error("Failed to fetch popular searches:", error);
    return null;
  }
};

export const getFormattedDate = (date?: Date) => {
  const today = date || new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0"); // Add 1 because months are zero-indexed
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const updateRecentSearches = async ({
  userId,
  recentSearches,
}: {
  userId: string;
  recentSearches: IRecentSearch[];
}) => {
  try {
    await setCache(
      CACHE_TTL.RECENT_SEARCHES,
      CACHE_KEYS.RECENT_SEARCHES(userId),
      JSON.stringify(recentSearches)
    );
  } catch (err) {
    console.error("Failed to update recent searches:", err);
  }
};

export const fetchRecentSearches = async (userId: string) => {
  try {
    const recentSearches = await getCache(CACHE_KEYS.RECENT_SEARCHES(userId));
    return recentSearches ? JSON.parse(recentSearches) : [];
  } catch (error) {
    console.error("Failed to fetch Recent Searches: ", error);
  }
  return null;
};

export const fetchRecommendItems = async (objectIDs: string[]) => {
  try {
    if (!Array.isArray(objectIDs) || objectIDs.length === 0) {
      throw new Error("Invalid objectIDs array");
    }

    const requests = objectIDs.map((id) => ({
      indexName: algoliaConfig.indexNames.products,
      objectID: id,
      model: "related-products",
      threshold: 42.1,
      maxRecommendations: 10,
    }));

    const response = await fetch(RECOMMENDATIONS_API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-algolia-application-id": algoliaConfig?.appId ?? "",
        "x-algolia-api-key": algoliaConfig?.apiKey ?? "",
        referer: `${process.env?.ACCESS_CONTROL_ALLOW_ORIGIN ?? ""}/`,
      },
      body: JSON.stringify({ requests }),
    });

    const data = await response?.json?.();

    if (response?.ok) {
      return data?.results ?? [];
    } else {
      console.warn("Unexpected recommendations response:", data);
      return null;
    }
  } catch (error) {
    console.error("Failed to fetch recommendations:", error);
    return null;
  }
};

export const fetchAvailableProductCategoriesForStore = async (
  storeId: string
) => {
  try {
    const storedProductCategories = await getCache(
      CACHE_KEYS.AVAILABLE_PRODUCT_CATEGORIES
    );
    const parsedStoredProductCategories = storedProductCategories
      ? JSON.parse(storedProductCategories)
      : {};
    if (parsedStoredProductCategories[storeId]) {
      return parsedStoredProductCategories[storeId];
    }
    const results = await algoliaServerInstance.search(
      {
        indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
        searchParams: {
          filters: `storeId:${storeId} AND isMassOffers:false AND isVisible:true`,
          facets: [
            "hierarchicalCategories.lvl0",
            "hierarchicalCategories.lvl1",
          ],
          hitsPerPage: 1,
        },
      },
      {
        headers: {
          referer: `${process.env.ACCESS_CONTROL_ALLOW_ORIGIN ?? ""}/`,
        },
      }
    );
    if (results?.facets) {
      const allCategories = results?.facets;
      const lvl0Map: Record<string, string[]> = {};
      for (const lvl0 in allCategories?.["hierarchicalCategories.lvl0"]) {
        lvl0Map[lvl0] = [];
      }
      for (const lvl1 in allCategories?.["hierarchicalCategories.lvl1"]) {
        const [lvl0, lvl1Category] = lvl1.split(" > ");
        if (lvl0Map[lvl0]) {
          lvl0Map[lvl0].push(lvl1Category);
        }
      }
      parsedStoredProductCategories[storeId] = lvl0Map;
      await setCache(
        CACHE_TTL.AVAILABLE_PRODUCT_CATEGORIES,
        CACHE_KEYS.AVAILABLE_PRODUCT_CATEGORIES,
        JSON.stringify(parsedStoredProductCategories)
      );
      return parsedStoredProductCategories[storeId];
    }
  } catch (error) {
    console.error("Error during fetching product categories:", error);
    throw new Error("Failed to fetch product categories.");
  }
};
