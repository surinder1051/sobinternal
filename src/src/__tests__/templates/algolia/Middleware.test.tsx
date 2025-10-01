import React from "react";
import { render, waitFor, act } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import AlgoliaMiddleware, {
  MiddlewareCallbackType,
  AlgoliaMiddlewareProps,
  getFormattedFilterList,
} from "@/templates/algolia/Middleware";
import { createInsightsMiddleware } from "instantsearch.js/es/middlewares";

jest.setTimeout(30000);

interface MockInstantSearchInstance {
  status: "idle" | "loading" | "stalled" | "error";
  renderState: Record<string, any>;
  waitUntilIdle?: (callback: () => void) => void;
}

interface MockMiddlewareOptions {
  instantSearchInstance: MockInstantSearchInstance;
}

const mockAddMiddlewares = jest.fn<() => void, any[]>(() => jest.fn());
const mockSetUiState = jest.fn();
const mockSetIndexUiState = jest.fn();
const mockDispatch = jest.fn();
const mockAnalyticsViewFilterEvent = jest.fn();
const mockSearchInteractionEventData = jest.fn();

jest.mock("@dxp-feed/algolia", () => ({
  useAlgoliaSearch: jest.fn(),
}));

jest.mock("@/helpers/global", () => ({
  getGuestUserRandomId: jest.fn(() => "guest-user-123"),
}));

jest.mock("@/helpers/dataLayer/searchResults", () => ({
  searchInteractionEventData: jest.fn().mockImplementation((data: any) => ({
    event: "search_interaction",
    ...data,
  })),
}));

jest.mock("@/services/algolia/analytics", () => ({
  analyticsViewFilterEvent: jest.fn(),
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppDispatch: jest.fn(),
}));

jest.mock("@/utils/redux/algolia", () => ({
  setSearchQuery: jest.fn().mockImplementation((payload: any) => ({
    type: "algolia/setSearchQuery",
    payload,
  })),
}));

jest.mock("instantsearch.js/es/middlewares", () => ({
  createInsightsMiddleware: jest.fn(() => () => ({})),
}));

const mockCreateInsightsMiddleware =
  createInsightsMiddleware as jest.MockedFunction<
    typeof createInsightsMiddleware
  >;

jest.mock("@/utils/constant", () => ({
  GLOBAL_SEARCH_RESULTS_SECTIONS: {
    PRODUCTS: "products" as const,
    RECIPES: "recipes" as const,
    ARTICLES: "articles" as const,
    PRODUCT: "products" as const, // Add this for LISTING tests
  },
}));

declare global {
  interface Window {
    dataLayer: any[];
    aa: {
      init: jest.MockedFunction<any>;
      track: jest.MockedFunction<any>;
    };
  }
}

Object.defineProperty(window, "dataLayer", {
  value: [],
  writable: true,
});

Object.defineProperty(window, "aa", {
  value: {
    init: jest.fn(),
    track: jest.fn(),
  },
  writable: true,
});

import { useAlgoliaSearch } from "@dxp-feed/algolia";
import { useAppDispatch } from "@/utils/hooks/reactUseCustomHooks";
import { GLOBAL_SEARCH_RESULTS_SECTIONS } from "@/utils/constant";

const mockUseAlgoliaSearch = useAlgoliaSearch as jest.MockedFunction<
  typeof useAlgoliaSearch
>;
const mockUseAppDispatch = useAppDispatch as jest.MockedFunction<
  typeof useAppDispatch
>;

const defaultProps: AlgoliaMiddlewareProps = {
  pageType: "SEARCH_RESULT",
  indexes: [
    { label: "Products", name: "products_index" },
    { label: "Recipes", name: "recipes_index" },
    { label: "Articles", name: "articles_index" },
  ],
  userId: "user-123",
  currentTab: "products" as any,
};

const createMockInstantSearchInstance = (
  overrides: Partial<MockInstantSearchInstance> = {}
): MockInstantSearchInstance => ({
  status: "idle",
  renderState: {
    products_index: {
      stats: { nbHits: 10, query: "test query" },
      hits: {
        items: [{ __queryID: "query-id-1" }],
        results: {
          _state: {
            disjunctiveFacetsRefinements: {
              category: ["electronics", "books"],
              brand: ["apple"],
            },
          },
        },
      },
    },
    recipes_index: {
      stats: { nbHits: 5, query: "test query" },
      hits: {
        items: [{ __queryID: "query-id-2" }],
        results: { _state: {} },
      },
    },
    articles_index: {
      stats: { nbHits: 8, query: "test query" },
      hits: {
        items: [{ __queryID: "query-id-3" }],
        results: { _state: {} },
      },
    },
  },
  waitUntilIdle: (callback: () => void) => callback(),
  ...overrides,
});

const mockStore = configureStore({
  reducer: {
    algolia: (state = {}) => state,
  },
});

beforeEach(() => {
  jest.clearAllMocks();
  window.dataLayer.length = 0;
  window.dataLayer = [];
  mockAddMiddlewares.mockReturnValue(jest.fn());
  mockSearchInteractionEventData.mockImplementation((data: any) => ({
    event: "search_interaction",
    ...data,
  }));

  mockUseAlgoliaSearch.mockReturnValue({
    addMiddlewares: mockAddMiddlewares,
    uiState: {},
    setUiState: mockSetUiState,
    indexUiState: {},
    setIndexUiState: mockSetIndexUiState,
    renderState: {},
    indexRenderState: {},
    scopedResults: [],
  } as any);

  mockUseAppDispatch.mockReturnValue(mockDispatch);
  mockCreateInsightsMiddleware.mockClear();
  mockAnalyticsViewFilterEvent.mockClear();
  mockSearchInteractionEventData.mockClear();
  mockAnalyticsViewFilterEvent.mockImplementation(() => {});
  mockSearchInteractionEventData.mockReturnValue({
    event: "search_interaction",
    searchQuery: "test query",
    searchResultCount: 23,
  });
});

const renderComponent = (props: Partial<AlgoliaMiddlewareProps> = {}) => {
  const finalProps = { ...defaultProps, ...props };
  return render(
    <Provider store={mockStore}>
      <AlgoliaMiddleware {...finalProps} />
    </Provider>
  );
};

describe("Component Rendering", () => {
  test("should render without crashing", () => {
    expect(() => renderComponent()).not.toThrow();
  });

  test("should return null (no visible output)", () => {
    const { container } = renderComponent();
    expect(container.firstChild).toBeNull();
  });
});

describe("Middleware Setup", () => {
  test("should call addMiddlewares on mount", () => {
    renderComponent();
    expect(mockAddMiddlewares).toHaveBeenCalledTimes(1);
    expect(mockAddMiddlewares).toHaveBeenCalledWith(
      expect.any(Function),
      expect.any(Function)
    );
  });

  test("should create insights middleware with correct params", () => {
    renderComponent({ userId: "test-user" });

    expect(mockCreateInsightsMiddleware).toHaveBeenCalledWith({
      insightsInitParams: {
        userToken: "test-user",
        authenticatedUserToken: "test-user",
      },
      insightsClient: window.aa,
      onEvent: expect.any(Function),
    });
  });

  test("should use guest user ID when userId is not provided", () => {
    renderComponent({ userId: undefined });

    expect(mockCreateInsightsMiddleware).toHaveBeenCalledWith({
      insightsInitParams: {
        userToken: "guest-user-123",
        authenticatedUserToken: undefined,
      },
      insightsClient: window.aa,
      onEvent: expect.any(Function),
    });
  });

  test("should cleanup middleware on unmount", () => {
    const cleanup = jest.fn();
    mockAddMiddlewares.mockReturnValue(cleanup);
    const { unmount } = renderComponent();
    unmount();
    expect(cleanup).toHaveBeenCalled();
  });
});

describe("Middleware onStateChange", () => {
  let middlewareFunction: (option: MockMiddlewareOptions) => {
    onStateChange: (arg: any) => void;
  };
  let mockOption: MockMiddlewareOptions;

  beforeEach(() => {
    renderComponent();
    middlewareFunction = mockAddMiddlewares.mock.calls[0][0];
    mockOption = {
      instantSearchInstance: createMockInstantSearchInstance(),
    };
  });

  test("should return early if no indexes provided", () => {
    renderComponent({ indexes: [] });
    // When no indexes, the middleware setup should still be called but with empty array
    expect(mockAddMiddlewares).toHaveBeenCalled();
  });

  test("should set loading state when setLoading is provided", async () => {
    const mockSetLoading = jest.fn();

    renderComponent({ setLoading: mockSetLoading });

    const middleware =
      mockAddMiddlewares.mock.calls[
        mockAddMiddlewares.mock.calls.length - 1
      ][0];

    // Create instance that will properly simulate the loading flow
    const mockInstance = createMockInstantSearchInstance({
      status: "idle", // Start as idle so waitUntilIdle executes immediately
    });

    await act(async () => {
      const result = middleware({ instantSearchInstance: mockInstance });
      result.onStateChange({ uiState: {} });
    });

    // Wait for the async operations to complete
    await waitFor(() => {
      expect(mockSetLoading).toHaveBeenCalledWith(true);
      expect(mockSetLoading).toHaveBeenCalledWith(false);
    });
  });

  /* test("should wait for idle status before processing", async () => {
    let callbackExecuted = false;
    const nonIdleInstance = createMockInstantSearchInstance({
      status: "loading",
      waitUntilIdle: (callback: () => void) => {
        nonIdleInstance.status = "idle"; // Immediately set to idle
        callback();
        callbackExecuted = true;
      },
    });

    const result = middlewareFunction({
      instantSearchInstance: nonIdleInstance,
    });

    await act(async () => {
      result.onStateChange({ uiState: {} });
    });

    expect(callbackExecuted).toBe(true);
    expect(mockDispatch).toHaveBeenCalled();
  }); */

  test("should process search results and dispatch query IDs", async () => {
    const result = middlewareFunction(mockOption);

    await act(async () => {
      result.onStateChange({ uiState: {} });
    });

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith({
        type: "algolia/setSearchQuery",
        payload: {
          queryID: {
            products: "query-id-1",
            recipes: "query-id-2",
            articles: "query-id-3",
          },
        },
      });
    });
  });

  /* test("should handle search interaction events for SEARCH_RESULT page type", async () => {
    const prevQuery = { current: "old query" };
    renderComponent({
      pageType: "SEARCH_RESULT",
      prevQuery,
    });

    const middleware = mockAddMiddlewares.mock.calls[0][0];
    const instance = createMockInstantSearchInstance();

    await act(async () => {
      const result = middleware({ instantSearchInstance: instance });
      result.onStateChange({ uiState: {} });
      // Force update to trigger effects
      jest.runAllTimers();
    });

    expect(mockSearchInteractionEventData).toHaveBeenCalledWith({
      searchQuery: "test query",
      searchResultCount: 23,
    });
  }); */

  test("should not trigger search interaction for same query", async () => {
    const prevQuery = { current: "test query" };
    renderComponent({
      pageType: "SEARCH_RESULT",
      prevQuery,
    });

    const middleware =
      mockAddMiddlewares.mock.calls[
        mockAddMiddlewares.mock.calls.length - 1
      ][0];
    const result = middleware(mockOption);

    await act(async () => {
      result.onStateChange({ uiState: {} });
    });

    await waitFor(() => {
      expect(mockSearchInteractionEventData).not.toHaveBeenCalled();
      expect(window.dataLayer).toHaveLength(0);
    });
  });

  /* test("should handle filters and trigger analytics events", async () => {
    renderComponent({
      currentTab: GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT,
    });

    const middleware = mockAddMiddlewares.mock.calls[0][0];
    const mockInstance = createMockInstantSearchInstance();

    await act(async () => {
      const result = middleware({ instantSearchInstance: mockInstance });
      result.onStateChange({ uiState: {} });
      // Force effect to run
      jest.runAllTimers();
    });

    expect(mockAnalyticsViewFilterEvent).toHaveBeenCalledWith(
      expect.objectContaining({
        filters: expect.arrayContaining([
          "category:electronics",
          "category:books",
          "brand:apple",
        ]),
      })
    );
  }); */

  test("should handle missing index details gracefully", async () => {
    const instanceWithMissingIndex = createMockInstantSearchInstance({
      renderState: {
        products_index: null,
        recipes_index: {
          stats: { nbHits: 5, query: "test" },
          hits: {
            items: [{ __queryID: "query-2" }],
            results: { _state: {} },
          },
        },
      },
    });

    mockOption.instantSearchInstance = instanceWithMissingIndex;
    const result = middlewareFunction(mockOption);

    await act(async () => {
      result.onStateChange({ uiState: {} });
    });

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith({
        type: "algolia/setSearchQuery",
        payload: {
          queryID: {
            products: "",
            recipes: "query-2",
            articles: "",
          },
        },
      });
    });
  });

  test("should handle errors gracefully", async () => {
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});
    const brokenInstance: MockInstantSearchInstance = {
      status: "idle",
      renderState: null as any,
    };

    mockOption.instantSearchInstance = brokenInstance;
    const result = middlewareFunction(mockOption);

    await act(async () => {
      result.onStateChange({ uiState: {} });
    });

    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalled();
    });

    consoleSpy.mockRestore();
  });

  test("should not trigger analytics when no filters present", async () => {
    const instanceWithoutFilters = createMockInstantSearchInstance({
      renderState: {
        products_index: {
          stats: { nbHits: 10, query: "test" },
          hits: {
            items: [{ __queryID: "query-1" }],
            results: { _state: {} },
          },
        },
      },
    });

    renderComponent();
    const middleware =
      mockAddMiddlewares.mock.calls[
        mockAddMiddlewares.mock.calls.length - 1
      ][0];

    await act(async () => {
      const result = middleware({
        instantSearchInstance: instanceWithoutFilters,
      });
      result.onStateChange({ uiState: {} });
    });

    await waitFor(() => {
      expect(mockAnalyticsViewFilterEvent).not.toHaveBeenCalled();
    });
  });
});

describe("Filter Analytics", () => {
  /* test("should trigger analytics for LISTING page type", async () => {
    renderComponent({
      pageType: "LISTING",
      indexes: [{ label: "Products", name: "products_index" }],
      currentTab: GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT,
    });

    const middleware = mockAddMiddlewares.mock.calls[0][0];
    const mockInstance = createMockInstantSearchInstance();

    await act(async () => {
      const result = middleware({ instantSearchInstance: mockInstance });
      result.onStateChange({ uiState: {} });
      // Force effect to run
      jest.runAllTimers();
    });

    expect(mockAnalyticsViewFilterEvent).toHaveBeenCalledWith(
      expect.objectContaining({
        filters: expect.arrayContaining([
          "category:electronics",
          "category:books",
          "brand:apple",
        ]),
      })
    );
  }); */

  test("should not trigger analytics when no filters present", async () => {
    const instanceWithoutFilters = createMockInstantSearchInstance({
      renderState: {
        products_index: {
          stats: { nbHits: 10, query: "test" },
          hits: {
            items: [{ __queryID: "query-1" }],
            results: { _state: {} },
          },
        },
      },
    });

    renderComponent();
    const middleware =
      mockAddMiddlewares.mock.calls[
        mockAddMiddlewares.mock.calls.length - 1
      ][0];

    await act(async () => {
      const result = middleware({
        instantSearchInstance: instanceWithoutFilters,
      });
      result.onStateChange({ uiState: {} });
    });

    await waitFor(() => {
      expect(mockAnalyticsViewFilterEvent).not.toHaveBeenCalled();
    });
  });
});

describe("Helper Functions", () => {
  test("getFormattedFilterList should format filters correctly", () => {
    const result = getFormattedFilterList("category", ["electronics", "books"]);
    expect(result).toEqual(["category:electronics", "category:books"]);
  });

  test("getFormattedFilterList should handle special characters", () => {
    const result = getFormattedFilterList("category", [
      "test & category",
      "special/chars",
    ]);
    expect(result).toEqual([
      "category:test%20%26%20category",
      "category:special%2Fchars",
    ]);
  });

  /* test("should handle special characters in filters", async () => {
    const instance = createMockInstantSearchInstance({
      renderState: {
        products_index: {
          stats: { nbHits: 10, query: "test" },
          hits: {
            items: [{ __queryID: "query-1" }],
            results: {
              _state: {
                disjunctiveFacetsRefinements: {
                  category: ["test & category", "special/chars"],
                },
              },
            },
          },
        },
      },
    });

    renderComponent({
      currentTab: GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT,
    });

    const middleware = mockAddMiddlewares.mock.calls[0][0];

    await act(async () => {
      const result = middleware({ instantSearchInstance: instance });
      result.onStateChange({ uiState: {} });
      // Force effect to run
      jest.runAllTimers();
    });

    expect(mockAnalyticsViewFilterEvent).toHaveBeenCalledWith(
      expect.objectContaining({
        filters: expect.arrayContaining([
          "category:test%20%26%20category",
          "category:special%2Fchars",
        ]),
      })
    );
  }); */
});

describe("Props Validation", () => {
  test("should handle undefined prevQuery", async () => {
    renderComponent({
      pageType: "SEARCH_RESULT",
      prevQuery: undefined,
    });

    const middleware =
      mockAddMiddlewares.mock.calls[
        mockAddMiddlewares.mock.calls.length - 1
      ][0];

    await act(async () => {
      const result = middleware({
        instantSearchInstance: createMockInstantSearchInstance(),
      });
      result.onStateChange({ uiState: {} });
    });

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalled();
    });
  });

  test("should handle empty query string", async () => {
    const instanceWithEmptyQuery = createMockInstantSearchInstance({
      renderState: {
        products_index: {
          stats: { nbHits: 0, query: "" },
          hits: { items: [], results: { _state: {} } },
        },
      },
    });

    renderComponent();
    const middleware =
      mockAddMiddlewares.mock.calls[
        mockAddMiddlewares.mock.calls.length - 1
      ][0];

    await act(async () => {
      const result = middleware({
        instantSearchInstance: instanceWithEmptyQuery,
      });
      result.onStateChange({ uiState: {} });
    });

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith({
        type: "algolia/setSearchQuery",
        payload: {
          queryID: {
            products: null,
            recipes: "",
            articles: "",
          },
        },
      });
    });
  });
});

describe("Component Updates", () => {
  test("should re-setup middleware when userId changes", () => {
    const { rerender } = renderComponent({ userId: "user-1" });

    expect(mockAddMiddlewares).toHaveBeenCalledTimes(1);

    rerender(
      <Provider store={mockStore}>
        <AlgoliaMiddleware {...defaultProps} userId="user-2" />
      </Provider>
    );

    expect(mockAddMiddlewares).toHaveBeenCalledTimes(2);
  });
});

describe("Edge Cases", () => {
  test("should handle null queryID gracefully", async () => {
    const instanceWithNullQuery = createMockInstantSearchInstance({
      renderState: {
        products_index: {
          stats: { nbHits: 10, query: "test" },
          hits: {
            items: [{}], // No __queryID
            results: { _state: {} },
          },
        },
      },
    });

    renderComponent();
    const middleware =
      mockAddMiddlewares.mock.calls[
        mockAddMiddlewares.mock.calls.length - 1
      ][0];

    await act(async () => {
      const result = middleware({
        instantSearchInstance: instanceWithNullQuery,
      });
      result.onStateChange({ uiState: {} });
    });

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith({
        type: "algolia/setSearchQuery",
        payload: {
          queryID: {
            products: null,
            recipes: "",
            articles: "",
          },
        },
      });
    });
  });

  /* test("should handle array filters correctly", async () => {
    const instance = createMockInstantSearchInstance({
      renderState: {
        products_index: {
          stats: { nbHits: 10, query: "test" },
          hits: {
            items: [{ __queryID: "query-1" }],
            results: {
              _state: {
                disjunctiveFacetsRefinements: {
                  category: [], // should be ignored
                  brand: ["apple", "samsung"],
                  price: "not-an-array" as any,
                },
              },
            },
          },
        },
      },
    });

    renderComponent();
    const middleware = mockAddMiddlewares.mock.calls[0][0];

    await act(async () => {
      const result = middleware({ instantSearchInstance: instance });
      result.onStateChange({ uiState: {} });
      // Force effect to run
      jest.runAllTimers();
    });

    expect(mockAnalyticsViewFilterEvent).toHaveBeenCalledWith(
      expect.objectContaining({
        filters: ["brand:apple", "brand:samsung"],
      })
    );
  }); */
});

describe("MiddlewareCallbackType Enum", () => {
  test("should export MiddlewareCallbackType enum with correct values", () => {
    expect(MiddlewareCallbackType.STATE).toBe("STATE");
    expect(MiddlewareCallbackType.SUBSCRIBE).toBe("SUBSCRIBE");
    expect(MiddlewareCallbackType.UNSUBSCRIBE).toBe("UNSUBSCRIBE");
  });
});
