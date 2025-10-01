import React from "react";
import { render, screen } from "@testing-library/react";
import AlgoliaSearchProvider from "@/templates/algolia/SearchProvider";
import { RefineContextProvider } from "@/templates/provider/RefineContext";
import Category from "@/app/[locale]/(root)/products/category/[category]/category";
import CategoryPage from "@/app/[locale]/(root)/products/category/[category]/page";

// Mock child components
jest.mock("@/app/[locale]/(root)/products/category/[category]/category", () =>
  jest.fn(() => <div>CategoryComponent</div>)
);

jest.mock("@/templates/algolia/SearchProvider", () =>
  jest.fn(({ children }) => <div>{children}</div>)
);

jest.mock("@/templates/provider/RefineContext", () => ({
  RefineContextProvider: jest.fn(({ children }) => <div>{children}</div>),
}));

// Mock dependencies
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn().mockResolvedValue({
    some: "disclaimer data",
  }),
}));

jest.mock("@/services/algolia/config", () => ({
  algoliaConfig: {
    appId: process.env.NEXT_PUBLIC_ALGOLIA_APP_ID ?? "",
    apiKey: process.env.NEXT_PUBLIC_ALGOLIA_API_KEY ?? "",
    indexNames: {
      products: "test_products_index",
      recipeSort: {
        titleAsc: "test_title_asc",
        titleDesc: "test_title_desc",
      },
      articleSort: {
        titleAsc: "test_title_asc",
        titleDesc: "test_title_desc",
      },
      productSort: {
        titleAsc: "test_title_asc",
        titleDesc: "test_title_desc",
      },
    },
  },
}));

jest.mock("@/utils/constant", () => ({
  AEM_LAYOUT_PATH: {
    PRODUCT_LISTING: "test-product-listing-path",
  },
  webBaseUrl: "https://test.example.com",
}));

describe("CategoryPage", () => {
  const mockParams = { category: "test-category" };

  beforeEach(() => {
    jest.clearAllMocks();
    process.env.NEXT_PUBLIC_DEFAULT_BANNER = "TestStore";
  });

  it("should render without crashing", async () => {
    render(await CategoryPage({ params: mockParams }));
    expect(screen.getByText("CategoryComponent")).toBeInTheDocument();
  });

  it("should wrap content in RefineContextProvider", async () => {
    render(await CategoryPage({ params: mockParams }));
    expect(RefineContextProvider).toHaveBeenCalled();
  });

  it("should use AlgoliaSearchProvider with correct index name", async () => {
    render(await CategoryPage({ params: mockParams }));
    expect(AlgoliaSearchProvider).toHaveBeenCalledWith(
      expect.objectContaining({
        indexName: "test_products_index",
      }),
      expect.anything()
    );
  });

  it("should render Category component with disclaimer data", async () => {
    render(await CategoryPage({ params: mockParams }));
    expect(Category).toHaveBeenCalledWith(
      expect.objectContaining({
        disclaimerData: { some: "disclaimer data" },
      }),
      expect.anything()
    );
  });

  it("should fetch AEM content for disclaimer", async () => {
    const { fetchAemContent } = require("@/services/aem");
    render(await CategoryPage({ params: mockParams }));
    expect(fetchAemContent).toHaveBeenCalledWith("test-product-listing-path");
  });

  describe("generateMetadata", () => {
    it("should generate correct metadata for category", async () => {
      const { generateMetadata } = await import(
        "@/app/[locale]/(root)/products/category/[category]/page"
      );
      const metadata = await generateMetadata({
        params: Promise.resolve({ category: "test-category" }),
      });

      expect(metadata.title).toBe("Shop test-category & More | TestStore Canada");
      expect(metadata.description).toBe(
        "Discover test-category at TestStore. Explore high-quality products curated for your everyday needs—fresh, reliable, and always ready to shop."
      );
      expect(metadata.alternates?.canonical).toBe(
        "https://test.example.com/products/category/test-category"
      );
    });

    it("should handle encoded category names", async () => {
      const { generateMetadata } = await import(
        "@/app/[locale]/(root)/products/category/[category]/page"
      );
      const metadata = await generateMetadata({
        params: Promise.resolve({ category: "test%20category" }),
      });

      expect(metadata.title).toBe("Shop test category & More | TestStore Canada");
    });

    it("should handle hyphenated category names", async () => {
      const { generateMetadata } = await import(
        "@/app/[locale]/(root)/products/category/[category]/page"
      );
      const metadata = await generateMetadata({
        params: Promise.resolve({ category: "test-category-name" }),
      });

      expect(metadata.title).toBe(
        "Shop test-category-name & More | TestStore Canada"
      );
    });
  });
});
 