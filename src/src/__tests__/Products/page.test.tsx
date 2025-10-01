import React from "react";
import { render, screen } from "@testing-library/react";
import ProductListingMain from "@/templates/products/ProductsListingMain";
import AlgoliaSearchProvider from "@/templates/algolia/SearchProvider";
import { RefineContextProvider } from "@/templates/provider/RefineContext";
import Products from "@/app/[locale]/(root)/products/page";
import { metadata } from '@/app/[locale]/(root)/products/page'

// Mock the child components
jest.mock("@/templates/products/ProductsListingMain", () => {
  return jest.fn(() => <div>ProductListingMain</div>);
});

jest.mock("@/templates/algolia/SearchProvider", () => {
  return jest.fn(({ children }) => <div>{children}</div>);
});

jest.mock("@/templates/provider/RefineContext", () => {
  return {
    RefineContextProvider: jest.fn(({ children }) => <div>{children}</div>),
  };
});

// Mock the AEM data fetching
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn().mockResolvedValue({
    some: "disclaimer data",
  }),
}));

// Mock the algolia config
jest.mock("@/services/algolia/config", () => ({
  algoliaConfig: {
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

describe("Products Page", () => {
  beforeEach(() => {
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  it("should render without crashing", async () => {
    // Render the component
    const { container } = render(await Products());

    expect(container).toBeInTheDocument();
  });

  it("should wrap content in RefineContextProvider", async () => {
    render(await Products());

    expect(RefineContextProvider).toHaveBeenCalled();
  });

  it("should use AlgoliaSearchProvider with correct index name", async () => {
    render(await Products());

    expect(AlgoliaSearchProvider).toHaveBeenCalledWith(
      expect.objectContaining({
        indexName: "test_products_index",
      }),
      expect.anything()
    );
  });

  it("should render ProductListingMain with disclaimer data", async () => {
    render(await Products());

    expect(ProductListingMain).toHaveBeenCalledWith(
      expect.objectContaining({
        disclaimerData: { some: "disclaimer data" },
      }),
      expect.anything()
    );
  });

  it("should fetch AEM content for disclaimer", async () => {
    const { fetchAemContent } = require("@/services/aem");
    const { AEM_LAYOUT_PATH } = require("@/utils/constant");

    render(await Products());

    expect(fetchAemContent).toHaveBeenCalledWith(
      AEM_LAYOUT_PATH.PRODUCT_LISTING
    );
  });

  it("should have correct metadata", () => {
    expect(metadata.title).toContain(
      `Browse All Products - Fresh & Quality Groceries | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Canada.`
    );
    expect(metadata.description).toContain(
      `Explore a wide selection of quality groceries and products at ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc. Fresh, affordable, and ready for you in-store. Find your favorites now!`
    );
    expect(metadata?.alternates?.canonical).toContain(
      `${process.env.NEXT_PUBLIC_BASE_URL}/products`
    );
  });
});
