import { getSimilarRecipes } from "@/templates/recipes/common/commonRecipeFunctions/getSimilarRecipes";
import { searchBySingleIndex } from "@/services/algolia";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";

jest.mock("@/services/algolia", () => ({
  searchBySingleIndex: jest.fn(),
}));

jest.mock("@/services/algolia/config", () => ({
  ALGOLIA_INDEXES: {
    RECIPES: {
      PRIMARY_INDEX: "recipes_index",
    },
  },
}));

const mockSearchBySingleIndex = searchBySingleIndex as jest.Mock;

describe("getSimilarRecipes", () => {
  const filter = "category:italian";

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should return hits when search is successful", async () => {
    const mockHits = [{ id: "1", name: "Pasta" }];
    mockSearchBySingleIndex.mockResolvedValueOnce({ hits: mockHits });

    const result = await getSimilarRecipes(filter);

    expect(mockSearchBySingleIndex).toHaveBeenCalledWith({
      indexName: "recipes_index",
      searchParams: { filters: filter },
    });
    expect(result).toEqual(mockHits);
  });

  it("should return empty array when no hits found", async () => {
    mockSearchBySingleIndex.mockResolvedValueOnce({ hits: undefined });

    const result = await getSimilarRecipes(filter);

    expect(result).toEqual([]);
  });

  it("should return empty array when hits is null", async () => {
    mockSearchBySingleIndex.mockResolvedValueOnce({ hits: null });

    const result = await getSimilarRecipes(filter);

    expect(result).toEqual([]);
  });

  it("should return empty array and log error on failure", async () => {
    const mockError = new Error("Algolia error");
    mockSearchBySingleIndex.mockRejectedValueOnce(mockError);

    const consoleSpy = jest.spyOn(console, "error").mockImplementation(() => {});

    const result = await getSimilarRecipes(filter);

    expect(result).toEqual([]);
    expect(consoleSpy).toHaveBeenCalledWith(
      "Error fetching similar recipes:",
      mockError
    );

    consoleSpy.mockRestore();
  });

  it("should handle undefined PRIMARY_INDEX and use empty string for indexName", async () => {
    // Reset the module cache to ensure fresh imports
    jest.resetModules();

    // Override the ALGOLIA_INDEXES mock for this test
    jest.mock("@/services/algolia/config", () => ({
      ALGOLIA_INDEXES: {
        RECIPES: {
          PRIMARY_INDEX: undefined,
        },
      },
    }));

    // Re-import modules after resetting and mocking
    const { getSimilarRecipes } = await import("@/templates/recipes/common/commonRecipeFunctions/getSimilarRecipes");
    const { searchBySingleIndex } = await import("@/services/algolia");
    const mockSearchBySingleIndex = searchBySingleIndex as jest.Mock;

    const mockHits = [{ id: "2", name: "Pizza" }];
    mockSearchBySingleIndex.mockResolvedValueOnce({ hits: mockHits });

    const result = await getSimilarRecipes(filter);

    expect(mockSearchBySingleIndex).toHaveBeenCalledWith({
      indexName: "", // Empty string due to undefined PRIMARY_INDEX
      searchParams: { filters: filter },
    });
    expect(result).toEqual(mockHits);
  });
});