import {
  ALGOLIA_INDEXES,
  algoliaConfig,
  RECOMMENDATIONS_API,
  POPULAR_SEARCHES_API,
} from "@/services/algolia/config";

describe("ALGOLIA_INDEXES", () => {
  it("should contain QUERY_SUGGESTIONS with a PRIMARY_INDEX", () => {
    expect(ALGOLIA_INDEXES.QUERY_SUGGESTIONS.PRIMARY_INDEX).toBe(
      "dxp_product_en_query_suggestions"
    );
  });

  it("should contain PRODUCTS with proper replica indexes", () => {
    expect(ALGOLIA_INDEXES.PRODUCTS.REPLICA_INDEXES).toMatchObject({
      NAME_ASC: expect.any(String),
      NAME_DESC: expect.any(String),
      PRICE_ASC: expect.any(String),
      PRICE_DESC: expect.any(String),
    });
  });

  it("should contain RECIPES, ARTICLES, and STORES indexes", () => {
    expect(ALGOLIA_INDEXES.RECIPES.PRIMARY_INDEX).toBe("dxp_recipes_en");
    expect(ALGOLIA_INDEXES.ARTICLES.PRIMARY_INDEX).toBe("dxp_articles_en");
    expect(ALGOLIA_INDEXES.STORES.PRIMARY_INDEX).toBe("dxp_stores");
  });
});

describe("algoliaConfig", () => {
  it("should default appId and apiKey to empty string if not in env", () => {
    expect(algoliaConfig.appId).toEqual(
      process.env.NEXT_PUBLIC_ALGOLIA_APP_ID ?? ""
    );
    expect(algoliaConfig.apiKey).toEqual(
      process.env.NEXT_PUBLIC_ALGOLIA_API_KEY ?? ""
    );
  });

  it("should correctly map recipeSort replica indexes", () => {
    expect(algoliaConfig.indexNames.recipeSort).toMatchObject({
      titleAsc: ALGOLIA_INDEXES.RECIPES.REPLICA_INDEXES.TITLE_ASC,
      titleDesc: ALGOLIA_INDEXES.RECIPES.REPLICA_INDEXES.TITLE_DEC,
      newestDate: ALGOLIA_INDEXES.RECIPES.REPLICA_INDEXES.NEWEST_DATE,
      oldestDate: ALGOLIA_INDEXES.RECIPES.REPLICA_INDEXES.OLDEST_DATE,
    });
  });

  it("should correctly map articleSort replica indexes", () => {
    expect(algoliaConfig.indexNames.articleSort).toMatchObject({
      titleAsc: ALGOLIA_INDEXES.ARTICLES.REPLICA_INDEXES.TITLE_ASC,
      titleDesc: ALGOLIA_INDEXES.ARTICLES.REPLICA_INDEXES.TITLE_DEC,
      newestDate: ALGOLIA_INDEXES.ARTICLES.REPLICA_INDEXES.NEWEST_DATE,
      oldestDate: ALGOLIA_INDEXES.ARTICLES.REPLICA_INDEXES.OLDEST_DATE,
    });
  });

  it("should correctly map productSort replica indexes", () => {
    expect(algoliaConfig.indexNames.productSort).toMatchObject({
      titleAsc: ALGOLIA_INDEXES.PRODUCTS.REPLICA_INDEXES.NAME_ASC,
      titleDesc: ALGOLIA_INDEXES.PRODUCTS.REPLICA_INDEXES.NAME_DESC,
      newestDate: ALGOLIA_INDEXES.PRODUCTS.REPLICA_INDEXES.PRICE_ASC,
      oldestDate: ALGOLIA_INDEXES.PRODUCTS.REPLICA_INDEXES.PRICE_DESC,
    });
  });

  it("should include the analytics API key fallback", () => {
    expect(algoliaConfig.analyticsApiKey).toEqual(
      process.env.NEXT_PUBLIC_ALGOLIA_ANALYTICS_API_KEY ?? ""
    );
  });
});

describe("RECOMMENDATIONS_API", () => {
  it("should build the correct recommendations URL", () => {
    const expectedPrefix = `https://${process.env.NEXT_PUBLIC_ALGOLIA_APP_ID}.algolia.net/1/indexes`;
    expect(RECOMMENDATIONS_API.startsWith(expectedPrefix)).toBe(true);
  });
});

describe("POPULAR_SEARCHES_API", () => {
  it("should match the static URL value", () => {
    expect(POPULAR_SEARCHES_API).toBe(
      "https://analytics.us.algolia.com/2/searches"
    );
  });
});
