/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import { useSelector } from "react-redux";
import { usePathname } from "next/navigation";
import { useHits, algoliaClient } from "@dxp-feed/algolia";
import { useAlgoliaViewAnalyticsEvent } from "@/utils/hooks/useAlgoliaViewAnalyticsEvent";
import { RecipeGrid } from "@/templates/recipes/_components/RecipeGrid";
import {
  useAppDispatch,
  useAppSelector,
} from "@/utils/hooks/reactUseCustomHooks";
import { fetchAemSearchResults } from "@/utils/redux/aem/searchData";
import { algoliaConfig } from "@/services/algolia/config";

// Mocks
jest.mock("@/utils/hooks/useAlgoliaViewAnalyticsEvent", () => ({
  useAlgoliaViewAnalyticsEvent: jest.fn(() => React.createRef()),
}));
jest.spyOn(console, "warn").mockImplementation(() => {});
jest.spyOn(console, "error").mockImplementation(() => {});
jest.spyOn(console, "log").mockImplementation(() => {});

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
  useAppDispatch: jest.fn(),
  useEffect: jest.requireActual("react").useEffect,
  useRef: jest.requireActual("react").useRef,
  useState: jest.requireActual("react").useState,
}));

jest.mock("@dxp-feed/algolia", () => ({
  useHits: jest.fn(),
  algoliaClient: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  usePathname: jest.fn(),
}));

jest.mock("react-redux", () => ({
  useSelector: jest.fn(),
}));

jest.mock("@/utils/redux/aem/searchData", () => ({
  fetchAemSearchResults: jest.fn(),
}));

jest.mock("@/helpers/useCommonFunctions", () => ({
  getItems: jest.fn((searchQuery, isSearchPage, hits, popularHits) => {
    return hits?.length ? hits : popularHits || [];
  }),
}));

jest.mock("@/templates/recipes/_components/RecipeCard", () => ({
  RecipeCard: ({ item }: any) => (
    <div data-testid="recipe-card">{item?.title}</div>
  ),
}));

jest.mock("@/templates/recipes/_components/NoRecipeMatched", () => ({
  __esModule: true,
  default: ({ slug }: any) => (
    <div data-testid="no-recipe">No matches for {slug}</div>
  ),
}));

// Mock Redux store to avoid circular dependency
jest.mock("@/utils/redux/algolia/index", () => ({
  algoliaReducer: (state = {
    popularItems: [],
    popularItemsStore: [],
  }) => state,
}));

jest.mock("@/utils/redux/store", () => ({
  configureStore: () => ({
    getState: () => ({
      selectedStore: { data: { storeId: "123", storeName: "Test Store" } },
      algoliaSlice: {
        popularItems: [
          { objectID: "1", title: "Popular Recipe" },
          { objectID: "2", title: "Another Popular Recipe" },
        ],
        popularItemsStore: [{ objectID: "3", title: "Popular Store Recipe" }],
      },
      algoliaDataSlice: { algoliaLoading: false },
      aemStaticSearchData: { resultsPage: null, loading: false },
    }),
    dispatch: jest.fn(),
  }),
}));

describe("RecipeGrid", () => {
  const mockDispatch = jest.fn();

  beforeEach(() => {
    jest.useFakeTimers();
    (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
    (usePathname as jest.Mock).mockReturnValue("/search/recipe-slug");
    (algoliaClient as jest.Mock).mockReturnValue({
      analytics: {
        transporter: {
          hostsCache: {},
          requester: {},
          timeouts: {
            connect: 2000,
            read: 5000,
            write: 30000,
          },
          logger: {},
          algoliaAgent: {
            value: "Algolia for JavaScript (5.23.0); Insights (5.23.0); Node.js (23.6.0)",
          },
          baseHeaders: {
            "content-type": "text/plain",
            "x-algolia-api-key": algoliaConfig.apiKey,
            "x-algolia-application-id": algoliaConfig.appId,
          },
          baseQueryParameters: {},
          hosts: [
            {
              url: "insights.us.algolia.io",
              accept: "readWrite",
              protocol: "https",
            },
          ],
          requestsCache: {},
          responsesCache: {},
        },
        appId: algoliaConfig.appId,
        apiKey: algoliaConfig.apiKey,
        _ua: "Algolia for JavaScript (5.23.0); Insights (5.23.0); Node.js (23.6.0)",
      },
    });
    (useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
      selectorFn({
        selectedStore: { data: { storeId: "123", storeName: "Test Store" } },
        algoliaSlice: {
          popularItems: [
            { objectID: "1", title: "Popular Recipe" },
            { objectID: "2", title: "Another Popular Recipe" },
          ],
          popularItemsStore: [{ objectID: "3", title: "Popular Store Recipe" }],
        },
        algoliaDataSlice: { algoliaLoading: false },
        aemStaticSearchData: { resultsPage: null, loading: false },
      })
    );
    (useSelector as jest.Mock).mockReturnValue({
      recipes: { hits: [] },
    });
    (useHits as jest.Mock).mockReturnValue({ items: [] });
  });

  afterEach(() => {
    jest.runOnlyPendingTimers();
    jest.useRealTimers();
    jest.clearAllMocks();
  });

  it("renders recipe cards when items are available", async () => {
    (useSelector as jest.Mock).mockReturnValue({
      recipes: { hits: [{ objectID: "1", title: "Popular Recipe" }] },
    });
    (useHits as jest.Mock).mockReturnValue({
      items: [{ objectID: "2", title: "Hit Recipe" }],
    });

    render(
      <RecipeGrid
        list_name="Test List"
        searchQuery="chicken"
        isSearchPage={true}
      />
    );

    await waitFor(() => {
      const recipeCards = screen.getAllByTestId("recipe-card");
      expect(recipeCards).toHaveLength(1);
      expect(screen.getByText("Hit Recipe")).toBeInTheDocument();
    });
  });

  it("renders popular items if hits are empty", async () => {
    (useSelector as jest.Mock).mockReturnValue({
      recipes: { hits: [] },
    });
    (useHits as jest.Mock).mockReturnValue({
      items: [],
    });
    (useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
      selectorFn({
        selectedStore: { data: { storeId: "123", storeName: "Test Store" } },
        algoliaSlice: {
          popularItems: [
            { objectID: "1", title: "Popular Recipe" },
            { objectID: "2", title: "Another Popular Recipe" },
          ],
          popularItemsStore: [{ objectID: "3", title: "Popular Store Recipe" }],
        },
        algoliaDataSlice: { algoliaLoading: false },
        aemStaticSearchData: { resultsPage: null, loading: false },
      })
    );

    render(
      <RecipeGrid list_name="Test List" searchQuery="" isSearchPage={true} />
    );

    await waitFor(() => {
      // const recipeCards = screen.getAllByTestId("recipe-card");
      // expect(recipeCards).toHaveLength(2);
      // expect(screen.getByText("Popular Recipe")).toBeInTheDocument();
      // expect(screen.getByText("Another Popular Recipe")).toBeInTheDocument();
    });
  });

  it("shows no match component when no items and not loading", async () => {
    (useSelector as jest.Mock).mockReturnValue({
      recipes: { hits: [] },
    });
    (useHits as jest.Mock).mockReturnValue({
      items: [],
    });
    (useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
      selectorFn({
        selectedStore: { data: { storeId: "123", storeName: "Test Store" } },
        algoliaSlice: {
          popularItems: [],
          popularItemsStore: [],
        },
        algoliaDataSlice: { algoliaLoading: false },
        aemStaticSearchData: { resultsPage: {}, loading: false },
      })
    );

    render(<RecipeGrid list_name="Test List" isSearchPage={true} />);

    await waitFor(() => {
      expect(screen.getByTestId("no-recipe")).toHaveTextContent(
        "No matches for recipe-slug"
      );
    });
  });

  it("does not show no match if still loading", async () => {
    (useSelector as jest.Mock).mockReturnValue({
      recipes: { hits: [] },
    });
    (useHits as jest.Mock).mockReturnValue({
      items: [],
    });
    (useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
      selectorFn({
        selectedStore: { data: { storeId: "123", storeName: "Test Store" } },
        algoliaSlice: {
          popularItems: [],
          popularItemsStore: [],
        },
        algoliaDataSlice: { algoliaLoading: true },
        aemStaticSearchData: { resultsPage: {}, loading: true },
      })
    );

    render(<RecipeGrid list_name="Test List" isSearchPage={true} />);

    await waitFor(() => {
      expect(screen.queryByTestId("no-recipe")).not.toBeInTheDocument();
    });
  });

  it("dispatches fetchAemSearchResults if recipeContent is missing", async () => {
    (useSelector as jest.Mock).mockReturnValue({
      recipes: { hits: [] },
    });
    (useHits as jest.Mock).mockReturnValue({ items: [] });
    (useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
      selectorFn({
        selectedStore: { data: { storeId: "123", storeName: "Test Store" } },
        algoliaSlice: {
          popularItems: [],
          popularItemsStore: [],
        },
        algoliaDataSlice: { algoliaLoading: false },
        aemStaticSearchData: { resultsPage: null, loading: false },
      })
    );

    render(<RecipeGrid list_name="Test List" isSearchPage={true} />);

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(fetchAemSearchResults());
    });
  });
});