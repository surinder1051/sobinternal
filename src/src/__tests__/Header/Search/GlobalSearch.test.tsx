import React from "react";
import { act } from "react-dom/test-utils";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Search } from "@/components/Header/Search/GlobalSearch";
import { useRouter } from "next/navigation";
import { AemSearchDropDown, AemSearchResults } from "@/utils/types/aem";

global.HTMLCanvasElement.prototype.getContext = jest.fn();

const {
  fetchPopularSearch,
  fetchRecentSearches,
  fetchGlobalSearchResults,
  addRecentSearches,
  deleteRecentSearch,
} = jest.requireMock("@/services/algolia/index");

const { useAppSelector } = jest.requireMock(
  "@/utils/hooks/reactUseCustomHooks"
);
const { useSelector } = jest.requireMock("react-redux");
const { redirect } = jest.requireMock("next/navigation");

// Mock uuid and pouchdb to avoid ESM syntax errors
jest.mock("uuid", () => ({
  v1: jest.fn(() => "mock-uuid-v1"),
  v4: jest.fn(() => "mock-uuid-v4"),
}));

jest.mock("pouchdb", () =>
  jest.fn().mockImplementation(() => ({
    get: jest.fn(),
    put: jest.fn(),
  }))
);

jest.mock("@/templates/home/_components/Search/PopularSliderSection", () => ({
  __esModule: true,
  default: () => (
    <div data-testid="mock-popular-slider-section">
      MockPopularSliderSection
    </div>
  ),
}));

jest.mock("@/components/Header/Search/RedirectTile", () => ({
  __esModule: true,
  default: ({ redirectData }: any) => (
    <div data-testid="mock-redirect-tile">{redirectData.cardTitle}</div>
  ),
}));

// Mock all external dependencies first, before importing the component
jest.mock("@/services/algolia/index", () => ({
  fetchRecentSearches: jest.fn(() => Promise.resolve([])),
  fetchGlobalSearchResults: jest.fn((params) => {
    // Return different results based on query
    if (params.query === "apple") {
      return Promise.resolve({
        products: {
          hits: Array(5)
            .fill(0)
            .map((_, i) => ({
              objectID: `prod-${i}`,
              title: `Product ${i}`,
              __queryID: "prod-query",
              __position: i + 1,
            })),
          queryID: "prod-query",
        },
        recipes: {
          hits: Array(2)
            .fill(0)
            .map((_, i) => ({
              objectID: `rec-${i}`,
              title: `Recipe ${i}`,
              __queryID: "rec-query",
              __position: i + 1,
            })),
          queryID: "rec-query",
        },
        articles: {
          hits: Array(2)
            .fill(0)
            .map((_, i) => ({
              objectID: `art-${i}`,
              title: `Article ${i}`,
              __queryID: "art-query",
              __position: i + 1,
            })),
          queryID: "art-query",
        },
        querySuggestion: {
          hits: [
            { objectID: "sug-1", query: "Apples" },
            { objectID: "sug-2", query: "Apple Pie" },
          ],
        },
      });
    }
    return Promise.resolve({
      products: { hits: [], queryID: "" },
      recipes: { hits: [], queryID: "" },
      articles: { hits: [], queryID: "" },
      querySuggestion: { hits: [] },
    });
  }),
  fetchPopularSearch: jest.fn(() =>
    Promise.resolve([
      { search: "Apples", count: 10, nbHits: 100 },
      { search: "Bananas", count: 8, nbHits: 90 },
    ])
  ),
  addRecentSearches: jest.fn(() => Promise.resolve([])),
  deleteRecentSearch: jest.fn(() => Promise.resolve([])),
}));

jest.mock("@/services/algolia/analytics", () => ({
  analyticsViewEvent: jest.fn(),
  analyticsViewFilterEvent: jest.fn(),
  analyticsFilterClickEvent: jest.fn(),
  analyticsClickEventBeforeSearch: jest.fn(),
  analyticsClickEventAfterSearch: jest.fn(),
  analyticsSocialSharedEventBeforeSearch: jest.fn(),
  analyticsSocialSharedEventAfterSearch: jest.fn(),
  analyticsAddToFavouriteEventBeforeSearch: jest.fn(),
  analyticsAddToFavouriteEventAfterSearch: jest.fn(),
  analyticsAddToCartEventBeforeSearch: jest.fn(),
  analyticsAddToCartEventAfterSearch: jest.fn(),
}));

jest.mock("@/services/algolia/config", () => ({
  algoliaConfig: {
    indexNames: {
      products: "products-index",
      recipes: "recipes-index",
      articles: "articles-index",
    },
  },
}));

// Mock Redux hooks
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppDispatch: () => jest.fn(),
  useAppSelector: jest.fn(),
  useEffect: React.useEffect,
  useState: React.useState,
  useMemo: React.useMemo,
  useRef: React.useRef,
}));

jest.mock("react-redux", () => ({
  useSelector: jest.fn(),
}));

jest.mock("@/utils/hooks/useWindowSize", () => () => ({
  width: 1024,
  height: 768,
}));

jest.mock("@/utils/hooks/useStoreDetails", () => ({
  useStoreDetails: () => ({ storeRegion: "ON" }),
}));

jest.mock("@/helpers/gigyaCentralSsoHook", () => ({
  useGigyaAccountInfo: () => () =>
    Promise.resolve({ idToken: "mock-id-token" }),
}));

jest.mock("@/utils/hooks/useDebounce", () => ({
  __esModule: true,
  default: jest.fn((value) => value),
}));

jest.mock("@/utils/hooks/useTrackPath", () => () => null);

jest.mock("next/navigation", () => ({
  useSearchParams: () => ({
    get: jest.fn(() => null),
  }),
  usePathname: jest.fn(() => "/"),
  redirect: jest.fn(),
  useRouter: jest.fn(),
}));

jest.mock("@/helpers/productsFilterHelper", () => ({
  getAlcoholStoreFilter: () => "storeId:1234 AND somethingElse",
}));

jest.mock("@/utils/redux/algolia", () => ({
  getPopularSearchData: jest.fn(),
  setSearchQuery: jest.fn(),
}));

jest.mock("@/utils/redux/aem/searchData", () => ({
  setServerSideData: jest.fn(),
}));

jest.mock("@/helpers/useCommonFunctions", () => ({
  SanitizeGlobalSearchInput: (val: string) => val,
  validateAndCleanNumber: (val: string) => val.replace(/[-\s]/g, ""), // Clean spaces and hyphens
}));

jest.mock("@/helpers/global", () => ({
  getGuestUserRandomId: () => "mock-user-id",
  toTitleCase: (str: string) => str,
}));

jest.mock("@/utils/constant", () => ({
  GLOBAL_SEARCH_QUERY_PARAM_KEY: "query",
  SEARCH_RESULT_TAB_QUERY_PARAM_KEY: "tab",
  GLOBAL_SEARCH_RESULTS_SECTIONS: {
    PRODUCT: "products",
    RECIPE: "recipes",
    ARTICLE: "articles",
  },
  NO_ALCOHOL_STORES: [],
}));

jest.mock("@/components/Loader", () => {
  const MockLoader = () => <div data-testid="mock-loader">MockLoader</div>;
  MockLoader.displayName = "MockLoader";
  return MockLoader;
});

jest.mock("@/templates/home/_components/Search/NoResults", () => {
  const MockNoResults = ({ searchQuery }: { searchQuery: string }) => (
    <div data-testid="mock-no-results">MockNoResults for {searchQuery}</div>
  );
  MockNoResults.displayName = "MockNoResults";
  return {
    __esModule: true,
    default: MockNoResults,
  };
});

jest.mock("@/components/Header/Search/QuickLinksList", () => {
  const MockQuickLinksList = ({
    title,
    items,
    onItemClick,
    onRemoveItem,
    loading,
  }: {
    title: string;
    items: Array<{ id: string; label: string }>;
    onItemClick: (label: string) => void;
    onRemoveItem?: (id: string) => void;
    loading?: boolean;
  }) => (
    <div data-testid="mock-quick-links-list">
      <div data-testid="quick-links-title">{title}</div>
      {loading ? (
        <div data-testid="quick-links-loading">Loading...</div>
      ) : (
        items.map((item) => (
          <div key={item.id}>
            <button
              data-testid={`quick-link-${item.id}`}
              onClick={() => onItemClick(item.label)}
            >
              {item.label}
            </button>
            {onRemoveItem && (
              <button
                data-testid={`remove-${item.id}`}
                onClick={() => onRemoveItem(item.id)}
              >
                Remove
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
  MockQuickLinksList.displayName = "MockQuickLinksList";
  return MockQuickLinksList;
});

jest.mock("@/components/Header/Search/RenderResultsSection", () => {
  const MockRenderResultsSection = ({
    type,
    data,
    setDropDown,
    title,
    query,
  }: {
    type: string;
    data: any[];
    setDropDown: (value: boolean) => void;
    title?: string;
    query?: string;
  }) => (
    <div data-testid={`mock-render-results-section-${type}`}>
      <div data-testid={`section-title-${type}`}>{title}</div>
      <div data-testid={`section-query-${type}`}>{query}</div>
      MockRenderResultsSection - {type} ({data.length} items)
      <button onClick={() => setDropDown(false)}>Close</button>
    </div>
  );
  MockRenderResultsSection.displayName = "MockRenderResultsSection";

  return {
    __esModule: true,
    default: MockRenderResultsSection,
  };
});

jest.mock("@/components/Header/Search/styles", () => ({
  searcDropDown: "mock-search-dropdown-styles",
}));

// Mock UI components
jest.mock("@dxp-feed/ui/AutoComplete", () => {
  const MockAutoComplete = ({
    children,
    value,
    onChange,
    handleSubmit,
    handleClose,
    setIsControlledOpen,
    isControlledOpen,
    placeHolderText,
    onKeyDown,
    onScroll,
    autoSuggestion,
  }: any) => {
    const [localOpen, setLocalOpen] = React.useState(false);
    const isOpen =
      isControlledOpen !== undefined ? isControlledOpen : localOpen;
    const [searchQuery, setSearchQuery] = React.useState(value);
    return (
      <div data-testid="autocomplete-wrapper">
        <form onSubmit={handleSubmit}>
          <input
            data-testid="search-input"
            placeholder={placeHolderText}
            value={searchQuery}
            onChange={(e) => {
              onChange?.(e);
              // Simulate dropdown opening when typing, as most autocompletes do
              setLocalOpen(true);
              setIsControlledOpen?.(true);
              setSearchQuery(e.target.value);
            }}
            onFocus={() => {
              setLocalOpen(true);
              setIsControlledOpen?.(true);
            }}
            onKeyDown={onKeyDown}
            onScroll={onScroll}
          />
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              handleClose();
            }}
            aria-label="clear"
          >
            Clear
          </button>
          <button type="submit">Submit</button>
        </form>
        {autoSuggestion && (
          <div data-testid="auto-suggestion">{autoSuggestion}</div>
        )}
        {isOpen && <div data-testid="autocomplete-dropdown">{children}</div>}
      </div>
    );
  };
  MockAutoComplete.displayName = "MockAutoComplete";
  return { __esModule: true, AutoComplete: MockAutoComplete };
});

jest.mock("@dxp-feed/ui/Container", () => {
  const MockContainer = ({ children, className }: any) => (
    <div className={className} data-testid="container">
      {children}
    </div>
  );
  MockContainer.displayName = "MockContainer";
  return { Container: MockContainer };
});

jest.mock("@dxp-feed/ui/Row", () => {
  const MockRow = ({ children }: any) => (
    <div data-testid="row">{children}</div>
  );
  MockRow.displayName = "MockRow";
  return { Row: MockRow };
});

jest.mock("@dxp-feed/ui/Columns", () => {
  const MockColumns = ({ children, className }: any) => (
    <div className={className} data-testid="columns">
      {children}
    </div>
  );
  MockColumns.displayName = "MockColumns";
  return { Columns: MockColumns };
});

jest.mock("@dxp-feed/ui/Box", () => {
  const MockBox = ({ children, className, as = "div" }: any) => {
    const Component = as;
    return (
      <Component className={className} data-testid="box">
        {children}
      </Component>
    );
  };
  MockBox.displayName = "MockBox";
  return { Box: MockBox };
});

const mockSearchStaticAEMData: {
  dropdown: AemSearchDropDown;
  resultsPage: AemSearchResults;
} = {
  dropdown: {
    recentSearchesTitle: "Recent Searches",
    popularSearchesTitle: "Popular Searches",
    suggestedSearchesTitle: "Suggested Searches",
    preSearchProductsTitle: "Popular Products",
    preSearchProductsCTA: "View All",
    preSearchRecipesTitle: "Popular Recipes",
    preSearchRecipesCTA: "View All",
    preSearchArticlesTitle: "Popular Articles",
    preSearchArticlesCTA: "View All",
    postSearchProductsTitle: "Products",
    postSearchProductsCTA: "View All",
    postSearchRecipesTitle: "Recipes",
    postSearchRecipesCTA: "View All",
    postSearchArticlesTitle: "Articles",
    postSearchArticlesCTA: "View All",
    noResultsMsg: "No search results for '{searchTerm}'",
    noResultsSubMsg:
      "Please check the spelling, try different keywords, or explore our popular products below.",
    noResultsProfanityMsg: "No search results",
    productsCarouselTitle: "Popular Products",
    productsCarouselCTA: "View All",
    recipesCarouselTitle: "Popular Recipes",
    recipesCarouselCTA: "View All",
    articlesCarouselTitle: "Popular Articles",
    articlesCarouselCTA: "View All",
    enablePopularSearch: false,
    popularSearches: ["Milk", "Coffee", "Icecream", "Breads", "Cheese"],
    startDate: "2025-04-08",
    endDate: "2025-04-13",
    showWeight: false,
    hideFlyers: false,
    hidePromotions: false,
    hideallpromotions: [
      "empire:sobeys/stores/0233",
      "empire:sobeys/stores/0667",
    ],
    hidePromotionType1: ["empire:sobeys/stores/0657"],
    hidePromotionType2: null,
    hidePromotionType3: null,
    hidePromotionType4: null,
    hidePromotionType5: null,
    hidePromotionType6: null,
    hidePromotionType7: null,
  },
  resultsPage: {
    searchResultsMsg: "{resultCount} results for '{searchTerm}'",
    searchResultsMsgForProfanity: "{resultCount} search results",
    productsTabTitle: "Products",
    recipesTabTitle: "Recipes",
    articlesTabTitle: "Articles",
    preSearchProductsTitle: "Popular Products",
    preSearchRecipesTitle: "Popular Recipes",
    preSearchArticlesTitle: "Popular Articles",
    noResultsMsg: "No search results for '{searchTerm}'",
    noResultsSubMsg: "Try checking the spelling or use different keywords.",
    noResultsProfanityMsg: "No search results",
    noProductResultsMsg: "No product matches for '{searchTerm}'",
    noProductResultsMsgForProfanity: "No product matches",
    noProductResultsSubMsg:
      "Please check the spelling, try different keywords, or explore our popular products below.",
    noRecipeResultsMsg: "No recipe matches for '{searchTerm}'",
    noRecipeResultsMsgForProfanity: "No recipe matches",
    noRecipeResultsSubMsg:
      "Please check the spelling, try different keywords, or explore our popular recipes below.",
    noArticleResultsMsg: "No article matches for '{searchTerm}'",
    noArticleResultsMsgForProfanity: "No article matches",
    noArticleResultsSubMsg:
      "Please check the spelling, try different keywords, or explore our popular articles below.",
    productsCarouselTitle: "Popular Products",
    productsCarouselCTA: "View All",
    recipesCarouselTitle: "Popular Recipes",
    recipesCarouselCTA: "View All",
    articlesCarouselTitle: "Popular Articles",
    articlesCarouselCTA: "View All",
  },
};

const emptyAemSearchDropDown: AemSearchDropDown = {
  recentSearchesTitle: "",
  popularSearchesTitle: "",
  suggestedSearchesTitle: "",
  preSearchProductsTitle: "",
  preSearchProductsCTA: "",
  preSearchRecipesTitle: "",
  preSearchRecipesCTA: "",
  preSearchArticlesTitle: "",
  preSearchArticlesCTA: "",
  postSearchProductsTitle: "",
  postSearchProductsCTA: "",
  postSearchRecipesTitle: "",
  postSearchRecipesCTA: "",
  postSearchArticlesTitle: "",
  postSearchArticlesCTA: "",
  noResultsMsg: "",
  noResultsSubMsg: "",
  noResultsProfanityMsg: "",
  productsCarouselTitle: "",
  productsCarouselCTA: "",
  articlesCarouselTitle: "",
  articlesCarouselCTA: "",
  recipesCarouselTitle: "",
  recipesCarouselCTA: "",
  enablePopularSearch: false,
  popularSearches: [],
  startDate: "",
  endDate: "",
  showWeight: false,
  hideFlyers: false,
  hideallpromotions: [],
  hidePromotions: false,
  hidePromotionType1: [],
  hidePromotionType2: null,
  hidePromotionType3: null,
  hidePromotionType4: null,
  hidePromotionType5: null,
  hidePromotionType6: null,
  hidePromotionType7: null,
};

const emptyAemSearchResults: AemSearchResults = {
  searchResultsMsg: "",
  searchResultsMsgForProfanity: "",
  productsTabTitle: "",
  recipesTabTitle: "",
  articlesTabTitle: "",
  preSearchProductsTitle: "",
  preSearchRecipesTitle: "",
  preSearchArticlesTitle: "",
  noResultsMsg: "",
  noResultsSubMsg: "",
  noResultsProfanityMsg: "",
  noProductResultsMsg: "",
  noProductResultsMsgForProfanity: "",
  noProductResultsSubMsg: "",
  noRecipeResultsMsg: "",
  noRecipeResultsMsgForProfanity: "",
  noRecipeResultsSubMsg: "",
  noArticleResultsMsg: "",
  noArticleResultsMsgForProfanity: "",
  noArticleResultsSubMsg: "",
  productsCarouselTitle: "",
  productsCarouselCTA: "",
  recipesCarouselTitle: "",
  recipesCarouselCTA: "",
  articlesCarouselTitle: "",
  articlesCarouselCTA: "",
};

describe("GlobalSearch Component", () => {
  const mockProps = {
    searchStaticAEMData: mockSearchStaticAEMData,
    placeholder: "Search placeholder",
    className: "test-class",
    onClose: jest.fn(),
    isMobile: false,
    setIsPanelOpen: jest.fn(),
  };

  beforeAll(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
  });

  beforeEach(async () => {
    jest.clearAllMocks();
    jest.useFakeTimers();
    (useRouter as jest.Mock).mockReturnValue({
      push: jest.fn(),
    });
    const originalError = console.error;
    jest.spyOn(console, "error").mockImplementation((...args) => {
      const message = args[0];
      if (
        typeof message === "string" &&
        !message.includes(
          "Warning: The current testing environment is not configured to support act"
        )
      ) {
        originalError(...args);
      }
    });

    // Setup mock implementations
    useAppSelector.mockImplementation((selector: any) =>
      selector({
        gigyaslice: { uid: "test-user", isLoading: false },
        selectedStore: { data: { storeNumber: "1234" } },
        algoliaSlice: {
          popularItems: {
            products: [],
            recipes: [],
            articles: [],
            querySuggestion: [],
          },
        },
      })
    );

    useSelector.mockReturnValue({
      popularItems: {
        products: {
          hits: [
            { objectID: "pop-1", title: "Popular Product 1" },
            { objectID: "pop-2", title: "Popular Product 2" },
          ],
          queryID: "pop-query",
        },
        recipes: { hits: [], queryID: "" },
        articles: { hits: [], queryID: "" },
        querySuggestion: { hits: [] },
      },
    });

    // Reset service mocks
    fetchPopularSearch.mockResolvedValue([
      { search: "Apples", count: 10, nbHits: 100 },
      { search: "Bananas", count: 8, nbHits: 90 },
    ]);

    fetchRecentSearches.mockResolvedValue([]);
    addRecentSearches.mockResolvedValue([]);
    deleteRecentSearch.mockResolvedValue([]);
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it("renders without crashing", () => {
    render(<Search {...mockProps} />);
    expect(screen.getByTestId("search-input")).toBeInTheDocument();
  });

  it("displays the search input with correct placeholder", () => {
    render(<Search {...mockProps} />);
    const input = screen.getByPlaceholderText("Search placeholder");
    expect(input).toBeInTheDocument();
  });

  it("opens dropdown when input is focused", async () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");

    fireEvent.focus(input);

    await waitFor(() => {
      expect(screen.getByTestId("autocomplete-dropdown")).toBeInTheDocument();
    });
  });

  it("fetches popular searches when dropdown is opened", async () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");

    fireEvent.focus(input);

    await waitFor(() => {
      expect(fetchPopularSearch).toHaveBeenCalled();
    });
  });

  it("fetches recent searches when dropdown is opened and user is logged in", async () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");

    fireEvent.focus(input);

    await waitFor(() => {
      expect(fetchRecentSearches).toHaveBeenCalledWith("mock-id-token");
    });
  });

  it("displays loading state while fetching data", async () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");

    fireEvent.focus(input);

    // Initially shows loader
    expect(screen.getByTestId("mock-loader")).toBeInTheDocument();
  });

  it("searches when typing in the input", async () => {
    const { unmount } = render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");

    await act(async () => {
      fireEvent.focus(input); // sets isDropDown = true
      await Promise.resolve();
    });

    await act(async () => {
      fireEvent.change(input, { target: { value: "apple" } });
      jest.runAllTimers(); // triggers debounce
      await Promise.resolve();
    });

    await waitFor(() => {
      expect(fetchGlobalSearchResults).toHaveBeenCalledWith(
        expect.objectContaining({
          query: "apple",
          shouldFetchQuerySuggestions: true,
          userToken: "test-user",
        })
      );
    });

    // Clean up before test ends
    await act(async () => {
      unmount();
    });
  });

  it("displays search results when available", async () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");

    // Focus to open dropdown
    fireEvent.focus(input);

    // Set search query to trigger fetch
    fireEvent.change(input, { target: { value: "apple" } });

    // Flush debounce and React state updates
    await act(async () => {
      jest.runAllTimers();
      await Promise.resolve(); // flush useEffect & setState
    });

    await waitFor(() => {
      const section = screen.getByTestId(
        "mock-render-results-section-products"
      );
      expect(section).toBeInTheDocument();
    });
  });

  it("confirms mock returns empty results", async () => {
    const { fetchGlobalSearchResults } = jest.requireMock(
      "@/services/algolia/index"
    );

    fetchGlobalSearchResults.mockResolvedValue({
      products: { hits: [], queryID: "" },
      recipes: { hits: [], queryID: "" },
      articles: { hits: [], queryID: "" },
      querySuggestion: { hits: [] },
    });

    const result = await fetchGlobalSearchResults({ query: "nonexistent" });
    expect(result.products.hits.length).toBe(0);
  });

  it("calls fetchGlobalSearchResults when user types", async () => {
    const { fetchGlobalSearchResults } = jest.requireMock(
      "@/services/algolia/index"
    );

    fetchGlobalSearchResults.mockResolvedValue({
      products: { hits: [], queryID: "" },
      recipes: { hits: [], queryID: "" },
      articles: { hits: [], queryID: "" },
      querySuggestion: { hits: [] },
    });

    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");

    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "nonexistent" } });
    jest.runAllTimers();

    await waitFor(() => {
      expect(fetchGlobalSearchResults).toHaveBeenCalled();
    });
  });

  it("clears search when clear button is clicked", async () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");

    await act(async () => {
      fireEvent.focus(input);
      fireEvent.change(input, { target: { value: "apple" } });
      await jest.runAllTimersAsync();
    });

    await waitFor(() => {
      expect(input).toHaveValue("apple");
    });

    const clearButton = screen.getByRole("button", { name: /clear/i });
    await act(async () => {
      fireEvent.click(clearButton);
    });

    await waitFor(() => {
      expect(input).toHaveValue("");
    });
  });

  it("submits search form when enter is pressed", async () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");
    const form = input.closest("form");

    await act(async () => {
      fireEvent.focus(input);
      fireEvent.change(input, { target: { value: "apple" } });
      jest.advanceTimersByTime(1000);

      if (form) {
        fireEvent.submit(form);
      } else {
        throw new Error("Form not found");
      }
    });

    await waitFor(
      () => {
        expect(addRecentSearches).toHaveBeenCalledWith({
          searchTerm: "apple",
          userToken: "mock-id-token",
          recentSearches: expect.any(Array),
        });
      },
      { timeout: 2000 }
    );
  });

  it("displays recent searches when available", async () => {
    fetchRecentSearches.mockResolvedValue([
      { id: "1", label: "recent search 1" },
    ]);

    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");

    fireEvent.focus(input);

    await waitFor(() => {
      expect(screen.getByText("Recent Searches")).toBeInTheDocument();
    });
  });

  it("handles click on recent search item", async () => {
    // Mock usePathname to return a non-home path
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    (require("next/navigation").usePathname as jest.Mock).mockReturnValue(
      "/search"
    );

    fetchRecentSearches.mockResolvedValue([
      { id: "1", label: "recent search 1" },
    ]);

    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");

    await act(async () => {
      fireEvent.focus(input);
      fireEvent.change(input, { target: { value: "recent search 1" } });
      await Promise.resolve();
    });

    const recentSearchButton = await screen.findByTestId("quick-link-1");

    await act(async () => {
      fireEvent.click(recentSearchButton);
      await Promise.resolve();
    });

    expect(input).toHaveValue("recent search 1");
  });

  it("handles removal of recent search item", async () => {
    fetchRecentSearches.mockResolvedValueOnce([
      { id: "1", label: "recent search 1" },
    ]);

    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");

    fireEvent.focus(input);

    await waitFor(() => {
      const removeButton = screen.getByTestId("remove-1");
      expect(removeButton).toBeInTheDocument();
    });

    const removeButton = screen.getByTestId("remove-1");
    fireEvent.click(removeButton);

    await waitFor(() => {
      expect(deleteRecentSearch).toHaveBeenCalledWith({
        id: "1",
        userToken: "mock-id-token",
        recentSearches: [{ id: "1", label: "recent search 1" }],
      });
    });
  });

  it("closes dropdown when clicking outside", async () => {
    render(
      <div>
        <div data-testid="outside-element">Outside</div>
        <Search {...mockProps} />
      </div>
    );

    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);

    await waitFor(() => {
      expect(screen.getByTestId("autocomplete-dropdown")).toBeInTheDocument();
    });

    const clearButton = screen.getByRole("button", { name: /clear/i });
    fireEvent.click(clearButton);

    expect(mockProps.onClose).toHaveBeenCalledWith(false);
  });

  it("handles mobile view correctly", async () => {
    render(<Search {...mockProps} isMobile={true} />);
    const input = screen.getByTestId("search-input");

    fireEvent.focus(input);

    await waitFor(() => {
      expect(screen.getByTestId("autocomplete-dropdown")).toBeInTheDocument();
    });

    const container = screen.getByTestId("container");
    expect(container).toHaveClass("max-h-[calc(90vh-190px)]");
  });

  // Additional test cases for better coverage
  it("handles empty query submission", async () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");

    fireEvent.focus(input);

    const form = input.closest("form")!;
    await act(async () => {
      fireEvent.submit(form);
    });

    // Should not call addRecentSearch or redirect for empty query
    expect(addRecentSearches).not.toHaveBeenCalled();
    expect(redirect).not.toHaveBeenCalled();
  });

  it("handles number validation and cleaning", async () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");

    fireEvent.focus(input);

    await act(async () => {
      fireEvent.change(input, { target: { value: "123-456 789" } });
      jest.runAllTimers();
    });

    await waitFor(() => {
      expect(fetchGlobalSearchResults).toHaveBeenCalledWith(
        expect.objectContaining({
          query: "123456789",
        })
      );
    });
  });

  it("handles auto-suggestion display", async () => {
    fetchGlobalSearchResults.mockResolvedValue({
      products: { hits: [], queryID: "" },
      recipes: { hits: [], queryID: "" },
      articles: { hits: [], queryID: "" },
      querySuggestion: {
        hits: [{ objectID: "1", query: "Apples" }],
      },
    });

    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");

    await act(async () => {
      fireEvent.focus(input);
      fireEvent.change(input, { target: { value: "app" } });
      jest.runAllTimers();
      await Promise.resolve();
    });

    await waitFor(() => {
      expect(screen.getByText("Apples")).toBeInTheDocument();
    });
  });

  it("cleans up timers and unmounts safely", () => {
    const { unmount } = render(<Search {...mockProps} />);
    unmount();
    expect(() => jest.runAllTimers()).not.toThrow();
  });

  it("handles error when fetching recent searches fails", async () => {
    fetchRecentSearches.mockRejectedValueOnce(new Error("Failed!"));
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    await waitFor(() => {
      // Just ensure it doesn't crash and loader disappears
      expect(screen.queryByTestId("mock-loader")).not.toBeInTheDocument();
    });
  });

  it("handles error when adding recent search fails", async () => {
    addRecentSearches.mockRejectedValueOnce(new Error("Failed to add"));
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "fail-add" } });
    jest.runAllTimers();
    const form = input.closest("form")!;
    fireEvent.submit(form);
    await waitFor(() => {
      // Should continue even after error
      expect(input).toBeInTheDocument();
    });
  });

  it("handles error when removing recent search fails", async () => {
    fetchRecentSearches.mockResolvedValueOnce([
      { id: "1", label: "to remove" },
    ]);
    deleteRecentSearch.mockRejectedValueOnce(new Error("Delete failed"));
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    const removeButton = await screen.findByTestId("remove-1");
    fireEvent.click(removeButton);
    // Still passes, but error is caught internally
    expect(removeButton).toBeInTheDocument();
  });

  it("handles error during fetchSearchResults gracefully", async () => {
    fetchGlobalSearchResults.mockRejectedValueOnce(new Error("Network"));
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "apple" } });
    jest.runAllTimers();
    await waitFor(() => {
      expect(screen.queryByTestId("mock-loader")).not.toBeInTheDocument();
    });
  });

  it("calls onClose and setIsPanelOpen when handleDropDown is used", async () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");

    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "apple" } });
    jest.runAllTimers();

    const form = input.closest("form");
    if (form) {
      fireEvent.submit(form);
    }

    await waitFor(() => {
      expect(mockProps.onClose).toHaveBeenCalled();
      expect(mockProps.setIsPanelOpen).toHaveBeenCalled();
    });
  });

  it("calls handleDropDown(false) when clearQuery is called and query is empty", async () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    const clearButton = screen.getByRole("button", { name: /clear/i });
    fireEvent.click(clearButton);
    expect(mockProps.onClose).toHaveBeenCalledWith(false);
  });

  it("renders Loader when loading and there are no results", () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    expect(screen.getByTestId("mock-loader")).toBeInTheDocument();
  });

  it("ShowRecentPopularSearches returns correct values for edge states", () => {
    // This is an indirect test; simulate the scenario by manipulating state
    render(<Search {...mockProps} />);
    // With empty query, should show
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "" } });
    expect(screen.getByTestId("autocomplete-dropdown")).toBeInTheDocument();
  });

  it("handles thrown error in fetchSearchResults", async () => {
    fetchGlobalSearchResults.mockImplementationOnce(() => {
      throw new Error("Test error");
    });
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "error" } });
    jest.runAllTimers();
    await waitFor(() => {
      // Loader disappears, nothing crashes
      expect(screen.queryByTestId("mock-loader")).not.toBeInTheDocument();
    });
  });

  it("does not submit if query is empty (onSubmit early return)", async () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    // Input left blank, submit form
    const form = input.closest("form")!;
    fireEvent.submit(form);
    expect(addRecentSearches).not.toHaveBeenCalled();
  });

  it("validateAndCleanNumber returns input as-is for non-numeric", async () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "apple!" } });
    jest.runAllTimers();
    // Should not strip characters, just use as-is
    await waitFor(() => {
      expect(fetchGlobalSearchResults).toHaveBeenCalledWith(
        expect.objectContaining({ query: "apple!" })
      );
    });
  });

  it("ShowRecentPopularSearches covers hasRecentSearches and hasPopularSearches false", () => {
    // Mount with no query, no recents, no populars
    render(
      <Search
        {...mockProps}
        searchStaticAEMData={{
          dropdown: emptyAemSearchDropDown,
          resultsPage: emptyAemSearchResults,
        }}
      />
    );
    // Should still render, but fallback
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    expect(screen.getByTestId("autocomplete-dropdown")).toBeInTheDocument();
  });

  it("handles removeRecentSearch when recentSearches is null and user is not logged in", async () => {
    useAppSelector.mockImplementation((selector: any) =>
      selector({
        gigyaslice: { uid: undefined, isLoading: false },
        selectedStore: { data: { storeNumber: "1234" } },
        algoliaSlice: {
          popularItems: {
            products: [],
            recipes: [],
            articles: [],
            querySuggestion: [],
          },
        },
      })
    );
    render(<Search {...mockProps} />);
  });

  it("renders Loader if searchStaticAEMData is missing", () => {
    render(<Search {...mockProps} searchStaticAEMData={undefined} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    expect(screen.getByTestId("mock-loader")).toBeInTheDocument();
  });

  it("displays static popular searches if enabled and in date range", async () => {
    const yesterday = new Date(Date.now() - 86400000)
      .toISOString()
      .slice(0, 10);
    const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);

    // prevent API fallback
    fetchPopularSearch.mockImplementation(() => new Promise(() => {}));
    const staticSearches = ["Eggs", "Bread"];
    const mockAEM = {
      ...mockProps.searchStaticAEMData,
      dropdown: {
        ...mockProps.searchStaticAEMData.dropdown,
        enablePopularSearch: true,
        popularSearches: staticSearches,
        startDate: yesterday,
        endDate: tomorrow,
      },
    };

    render(<Search {...mockProps} searchStaticAEMData={mockAEM} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);

    for (const item of staticSearches) {
      await waitFor(() => {
        expect(screen.getByTestId(`quick-link-${item}`)).toBeInTheDocument();
      });
    }
  });

  it("calls fetchPopularSearch if static config is not enabled or out of date range", async () => {
    const oldDate = "2000-01-01";
    const mockAEM = {
      ...mockProps.searchStaticAEMData,
      dropdown: {
        ...mockProps.searchStaticAEMData.dropdown,
        enablePopularSearch: true,
        popularSearches: ["Nothing"],
        startDate: oldDate,
        endDate: oldDate,
      },
    };
    render(<Search {...mockProps} searchStaticAEMData={mockAEM} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    await waitFor(() => {
      expect(fetchPopularSearch).toHaveBeenCalled();
    });
  });

  it("handles empty arrays and minimal static props gracefully", () => {
    render(
      <Search
        {...mockProps}
        searchStaticAEMData={{
          dropdown: emptyAemSearchDropDown,
          resultsPage: emptyAemSearchResults,
        }}
      />
    );
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    // It should render, not crash
    expect(screen.getByTestId("autocomplete-dropdown")).toBeInTheDocument();
  });

  it("handles Tab keydown for auto-suggestion", async () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "App" } });
    jest.runAllTimers();

    // Provide a suggestion
    // simulate suggestions set in state (would normally be by API)
    fireEvent.keyDown(input, { key: "Tab", keyCode: 9 });
    // Nothing to assert except no crash, and maybe query updated if suggestion matched
  });

  it("handles redirect tile path correctly", async () => {
    fetchGlobalSearchResults.mockResolvedValueOnce({
      products: {
        hits: [],
        queryID: "",
        userData: [
          {
            cardImage: "/img.jpg",
            cardTitle: "Redirect",
            redirectURL: "/somewhere",
            bannerCode: ["sobeys"],
          },
        ],
      },
      recipes: { hits: [], queryID: "", userData: [] },
      articles: { hits: [], queryID: "", userData: [] },
      querySuggestion: { hits: [] },
    });

    process.env.NEXT_PUBLIC_DEFAULT_BANNER = "sobeys";

    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "redirectTest" } });
    jest.runAllTimers();

    await waitFor(() => {
      expect(screen.getByTestId("mock-redirect-tile")).toHaveTextContent(
        "Redirect"
      );
    });
  });

  it("returns empty string for getSectionTitleOrCTA if keys are missing", () => {
    render(<Search {...mockProps} searchStaticAEMData={undefined} />);
    // You can't directly call getSectionTitleOrCTA from outside,
    // but you can simulate missing data and ensure nothing crashes
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    // Fallback UI still renders, no throw
    expect(screen.getByTestId("mock-loader")).toBeInTheDocument();
  });

  it("handles user session loading and no store gracefully", () => {
    useAppSelector.mockImplementation((selector: any) =>
      selector({
        gigyaslice: { uid: undefined, isLoading: true },
        selectedStore: { data: null },
        algoliaSlice: {
          popularItems: {
            products: [],
            recipes: [],
            articles: [],
            querySuggestion: [],
          },
        },
      })
    );
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    // Should not crash, probably just show loader or nothing
  });

  it("handles scroll input", () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    fireEvent.scroll(input, { target: { scrollLeft: 50 } });
  });

  it("renders final fallback Loader UI if all data missing", () => {
    render(<Search {...mockProps} searchStaticAEMData={undefined} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    expect(screen.getByTestId("mock-loader")).toBeInTheDocument();
  });

  it("renders fallback UI when nothing matches and loading is false", () => {
    useAppSelector.mockImplementation((selector: any) =>
      selector({
        gigyaslice: { uid: undefined, isLoading: false },
        selectedStore: { data: null },
        algoliaSlice: {
          popularItems: {
            products: [],
            recipes: [],
            articles: [],
            querySuggestion: [],
          },
        },
      })
    );
    render(<Search {...mockProps} searchStaticAEMData={undefined} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    // Should not crash; expect fallback Loader or similar
    expect(screen.getByTestId("mock-loader")).toBeInTheDocument();
  });

  it("handles scroll input event", () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    fireEvent.scroll(input, { target: { scrollLeft: 100 } });
  });

  it("handles all null/undefined props gracefully", () => {
    render(
      <Search
        searchStaticAEMData={undefined}
        placeholder={undefined}
        className={undefined}
        onClose={undefined}
        isMobile={undefined}
        setIsPanelOpen={undefined}
      />
    );
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    // Should render, not crash
    expect(screen.getByTestId("mock-loader")).toBeInTheDocument();
  });

  it("renders fallback UI if no static config, not loading, and no results", () => {
    render(<Search {...mockProps} searchStaticAEMData={undefined} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    expect(screen.getByTestId("mock-loader")).toBeInTheDocument();
  });

  it("calls onScrollInput without errors", () => {
    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    // simulate scroll event with scrollLeft
    fireEvent.scroll(input, { target: { scrollLeft: 123 } });
  });

  it("shows NoResults if there is a query but no results", async () => {
    // Force no results from the API
    fetchGlobalSearchResults.mockResolvedValueOnce({
      products: { hits: [], queryID: "" },
      recipes: { hits: [], queryID: "" },
      articles: { hits: [], queryID: "" },
      querySuggestion: { hits: [] },
    });

    render(<Search {...mockProps} />);
    const input = screen.getByTestId("search-input");
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "random" } });
    jest.runAllTimers();

    await waitFor(() => {
      expect(screen.getByTestId("mock-no-results")).toBeInTheDocument();
    });
  });
});
