/**
 * @jest-environment jsdom
 */

/* eslint-disable @typescript-eslint/no-require-imports */
jest.spyOn(console, "error").mockImplementation(() => {});
jest.spyOn(console, "warn").mockImplementation(() => {});
jest.spyOn(console, "log").mockImplementation(() => {});

import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import "@testing-library/jest-dom";
import Recipes from "@/templates/recipes/RecipeListing";
import { renderWithStore } from "@/utils/tests/test-utils";
import {
  mockAlgoliaClient,
  recipeToList,
  MockFavouritesRecipeSlice,
} from "@/utils/tests/ConstantRecipe";
import { algoliaClient, useAlgoliaSearch } from "@dxp-feed/algolia";
import { GigyaProvider } from "@dxp-feed/gigya";
import useMediaQuery from "@/utils/hooks/useMediaQuery";

// Mock Next.js router and navigation
const mockPush = jest.fn();
const mockReplace = jest.fn();
const mockSearchParams = new URLSearchParams();

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    replace: mockReplace,
    pathname: "/recipes",
    query: {},
    asPath: "/recipes",
    route: "/recipes",
    back: jest.fn(),
    forward: jest.fn(),
    refresh: jest.fn(),
    prefetch: jest.fn(),
  }),
  useSearchParams: () => ({
    get: jest.fn((key: string) => {
      if (key === "itemsPerPage") return "12";
      if (key === "page") return "1";
      return mockSearchParams.get(key);
    }),
    has: jest.fn(),
    set: jest.fn(),
    delete: jest.fn(),
    toString: jest.fn(() => ""),
    entries: jest.fn(),
    forEach: jest.fn(),
    keys: jest.fn(),
    values: jest.fn(),
    [Symbol.iterator]: jest.fn(),
  }),
  usePathname: () => "/recipes",
}));

// Mock the SideBarTemplate component that's causing the issue
jest.mock("@/templates/algolia/SideBarTemplate", () => ({
  __esModule: true,
  default: ({ children }: any) => (
    <div data-testid="sidebar-template">{children}</div>
  ),
}));

// Mocks for constants and components
jest.mock("@/utils/constant", () => ({
  DEFAULT_RECIPE_FILTER: true,
  FAVOURITES: "favourites",
  SHORTING_RECIPES: [
    { value: "default", label: "Default" },
    { value: "newest", label: "Newest" },
    { value: "a-z", label: "Alphabetical: A-Z" },
    { value: "z-a", label: "Alphabetical: Z-A" },
    { value: "oldest-date", label: "Oldest Date" },
    { value: "popularity", label: "Popularity" },
    { value: "rating", label: "Rating" },
    { value: "prep-time", label: "Prep Time" },
    { value: "cook-time", label: "Cook Time" },
  ],
  SORT_ORDER: [
    { attribute: "default", name: "Default" },
    { attribute: "newest", name: "Newest" },
    { attribute: "a-z", name: "Alphabetical: A-Z" },
    { attribute: "z-a", name: "Alphabetical: Z-A" },
    { attribute: "oldest-date", name: "Oldest Date" },
    { attribute: "popularity", name: "Popularity" },
    { attribute: "rating", name: "Rating" },
    { attribute: "prep-time", name: "Prep Time" },
    { attribute: "cook-time", name: "Cook Time" },
  ],
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, className, as = "div", ...props }: any) =>
    React.createElement(as, { className, ...props }, children),
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, className, as = "span", ...props }: any) =>
    React.createElement(as, { className, ...props }, children),
}));

jest.mock("@dxp-feed/ui/Button", () => ({
  Button: ({ children, onClick, className, variant, ...props }: any) => (
    <button onClick={onClick} className={className} {...props}>
      {children}
    </button>
  ),
}));

jest.mock("@dxp-feed/ui", () => ({
  Toast: ({ message, onClose, closeButton, className, bgColor }: any) => (
    <div
      className={`toast ${className}`}
      data-testid="toast"
      data-bg-color={bgColor}
    >
      <div>{message}</div>
      <button onClick={onClose} data-testid="toast-close">
        {closeButton}
      </button>
    </div>
  ),
  Select: ({
    onChange,
    defaultValue,
    options,
    className,
    selectAriaLabel,
  }: any) => (
    <select
      onChange={(e) => onChange?.(e.target.value)}
      defaultValue={defaultValue}
      className={className}
      aria-label={selectAriaLabel}
      data-testid="select"
    >
      {options?.map((opt: any) => (
        <option
          key={opt.value || opt.optionval}
          value={opt.value || opt.optionval}
        >
          {opt.label || opt.optionname}
        </option>
      ))}
    </select>
  ),
}));

jest.mock("@/components/Link", () => ({
  __esModule: true,
  default: ({ children, href, className, ...props }: any) => (
    <a href={href} className={className} {...props}>
      {children}
    </a>
  ),
}));

jest.mock("@/templates/recipes/_components/CategorieList", () => ({
  CategorieList: () => <div data-testid="categories-list">Categories List</div>,
}));

jest.mock("@/templates/recipes/_components/RecipeGrid", () => ({
  RecipeGrid: ({ list_name, searchQuery, isSearchPage }: any) => (
    <div data-testid="recipe-grid">
      Recipe Grid - {list_name || ""} - {searchQuery || ""} -{" "}
      {isSearchPage ? "Search" : "Regular"}
    </div>
  ),
}));

jest.mock("@/templates/recipes/UI/RecipeListComponents/ListHead", () => ({
  __esModule: true,
  default: ({
    text,
    aemRecipeData,
    aemFilterData,
    toggleFilter,
    toggleSort,
  }: any) => (
    <div data-testid="list-head">
      <h3>{text || "All Recipes"}</h3>
      <button onClick={toggleFilter} data-testid="filter-button">
        {aemFilterData?.filters || "Filters"}
      </button>
      <button onClick={toggleSort} data-testid="sort-button">
        Sort
      </button>
    </div>
  ),
}));

jest.mock("@/templates/home/_components/Content/RecipeCarousal", () => {
  const MockRecipeCarousel = () => (
    <div data-testid="featured-recipe">Featured Recipe Carousel</div>
  );
  return {
    __esModule: true,
    default: MockRecipeCarousel,
  };
});

jest.mock("@/templates/home/_components/Content/SectionTitle", () => {
  const MockSectionTitle = ({ title, as, titleClassname }: any) =>
    React.createElement(as || "h2", { className: titleClassname }, title);
  return {
    __esModule: true,
    default: MockSectionTitle,
  };
});

jest.mock("@/templates/readyForYou/_component/Sorting", () => {
  const MockSorting = ({ closeSort, options, onChange, selectedSort }: any) => (
    <div data-testid="sorting-component">
      <select
        data-testid="sort-select"
        value={selectedSort}
        onChange={(e) => onChange?.(e.target.value)}
      >
        {options?.map((opt: any) => (
          <option
            key={opt.value || opt.optionval}
            value={opt.value || opt.optionval}
          >
            {opt.label || opt.optionname}
          </option>
        ))}
      </select>
      <button data-testid="close-sort-button" onClick={closeSort}>
        Close Sort
      </button>
    </div>
  );
  return {
    __esModule: true,
    default: MockSorting,
  };
});

jest.mock("@/templates/readyForYou/_component/PaginationCustom", () => ({
  PaginationCustom: ({ pageNum, currentPage, onPageChange }: any) => (
    <button data-testid="pagination-custom" onClick={onPageChange}>
      {`Page ${currentPage} of ${pageNum}`}
    </button>
  ),
  PageButton: ({ ariaLabel, onClick, disabled }: any) => (
    <button
      aria-label={ariaLabel}
      onClick={onClick}
      disabled={disabled}
      data-testid={`page-button-${ariaLabel?.toLowerCase()}`}
    >
      {ariaLabel}
    </button>
  ),
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children, className }: any) => (
    <div data-testid="site-container" className={className}>
      {children}
    </div>
  ),
}));

jest.mock("@/templates/recipe-collections/CollectionCard", () => {
  const MockCollectionCard = ({ data }: any) => (
    <div data-testid="collection-card">
      {data?.map((item: any, index: number) => (
        <div key={index} data-testid={`recipe-${item.title}`}>
          {item.title}
        </div>
      ))}
    </div>
  );
  return {
    __esModule: true,
    default: MockCollectionCard,
  };
});

jest.mock("@/utils/hooks/useMediaQuery", () => jest.fn());

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppDispatch: jest.fn(() => jest.fn()),
  useAppSelector: jest.fn(),
  useState: React.useState,
  useRef: React.useRef,
  useCallback: jest.fn((fn) => fn),
  useEffect: jest.fn((fn, deps) => {
    if (!deps || deps.length === 0) return fn();
    return fn;
  }),
  useMemo: jest.fn((fn) => fn()),
}));

jest.mock("@/templates/recipes/common", () => {
  const MockRecipesCommon = () => (
    <div data-testid="recipes-common">Common Component</div>
  );
  return {
    __esModule: true,
    default: MockRecipesCommon,
  };
});

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/useScrollBlocker",
  () => ({
    __esModule: true,
    default: () => ({
      bodyRef: { current: null },
      disableBackgroundScroll: jest.fn(),
      enableBackgroundScroll: jest.fn(),
    }),
  })
);

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken",
  () => ({
    useGigya: () => ({
      isLoggedIn: true,
      logout: jest.fn(),
      login: jest.fn(),
    }),
    useGigyaToken: () => ({
      getAccountInfo: jest.fn(() => Promise.resolve({ idToken: "mock-token" })),
    }),
  })
);

jest.mock("@/templates/recipes/common/commonRecipeFunctions", () => ({
  aemSortOrder: jest.fn(() => [
    { attribute: "default", name: "Default" },
    { attribute: "newest", name: "Newest" },
    { attribute: "a-z", name: "Alphabetical: A-Z" },
    { attribute: "z-a", name: "Alphabetical: Z-A" },
    { attribute: "oldest-date", name: "Oldest Date" },
    { attribute: "popularity", name: "Popularity" },
    { attribute: "rating", name: "Rating" },
    { attribute: "prep-time", name: "Prep Time" },
    { attribute: "cook-time", name: "Cook Time" },
  ]),
}));

jest.mock("@dxp-feed/algolia", () => ({
  usePagination: jest.fn(() => ({
    currentPage: 1,
    nbPages: 1,
    refine: jest.fn(),
  })),
  useFilter: jest.fn(() => ({ refine: jest.fn() })),
  useClearFilters: jest.fn().mockReturnValue(jest.fn()),
  algoliaClient: jest.fn(),
  useAlgoliaSearch: jest.fn(() => ({ refine: jest.fn() })),
  useSortBy: jest.fn(() => ({
    options: [
      { value: "a-z", label: "Alphabetical: A-Z" },
      { value: "z-a", label: "Alphabetical: Z-A" },
      { value: "newest-date", label: "Newest Date" },
      { value: "oldest-date", label: "Oldest Date" },
      { value: "popularity", label: "Popularity" },
      { value: "rating", label: "Rating" },
      { value: "prep-time", label: "Prep Time" },
      { value: "cook-time", label: "Cook Time" },
    ],
    currentRefinement: "newest-date",
    refine: jest.fn(),
  })),
  useHits: jest.fn(() => ({
    hits: [
      { objectID: "1", title: "Apple Pie", postDategmt: "2024-06-01" },
      { objectID: "2", title: "Banana Bread", postDategmt: "2024-05-01" },
      { objectID: "3", title: "Cherry Tart", postDategmt: "2024-04-01" },
    ],
  })),
}));

// Mock Redux actions
jest.mock("@/utils/redux/recipes/addtolistSlice/actions", () => ({
  createRecipeListAction: Object.assign(
    jest.fn().mockImplementation((payload) =>
      Promise.resolve({
        type: "createRecipeListAction/fulfilled",
        payload: payload?.payload,
      })
    ),
    {
      fulfilled: { type: "createRecipeListAction/fulfilled" },
      pending: { type: "createRecipeListAction/pending" },
      rejected: { type: "createRecipeListAction/rejected" },
    }
  ),
  getRecipeListAction: Object.assign(
    jest.fn().mockImplementation((payload) =>
      Promise.resolve({
        type: "getRecipeListAction/fulfilled",
        payload: payload?.payload,
      })
    ),
    {
      fulfilled: { type: "getRecipeListAction/fulfilled" },
      pending: { type: "getRecipeListAction/pending" },
      rejected: { type: "getRecipeListAction/rejected" },
    }
  ),
  deleteRecipeListsAction: Object.assign(
    jest.fn().mockImplementation((payload) =>
      Promise.resolve({
        type: "deleteRecipeListsAction/fulfilled",
        payload: payload?.payload,
      })
    ),
    {
      fulfilled: { type: "deleteRecipeListsAction/fulfilled" },
      pending: { type: "deleteRecipeListsAction/pending" },
      rejected: { type: "deleteRecipeListsAction/rejected" },
    }
  ),
  deleteRecipeAction: Object.assign(
    jest.fn().mockImplementation((payload) =>
      Promise.resolve({
        type: "deleteRecipeAction/fulfilled",
        payload: payload?.payload,
      })
    ),
    {
      fulfilled: { type: "deleteRecipeAction/fulfilled" },
      pending: { type: "deleteRecipeAction/pending" },
      rejected: { type: "deleteRecipeAction/rejected" },
    }
  ),
  mergeRecipeListsAction: Object.assign(
    jest.fn().mockImplementation((payload) =>
      Promise.resolve({
        type: "mergeRecipeListsAction/fulfilled",
        payload: payload?.payload,
      })
    ),
    {
      fulfilled: { type: "mergeRecipeListsAction/fulfilled" },
      pending: { type: "mergeRecipeListsAction/pending" },
      rejected: { type: "mergeRecipeListsAction/rejected" },
    }
  ),
}));

jest.mock("@/utils/redux/recipes/toastMessageSlice", () => ({
  setToastMessage: jest.fn(),
}));

jest.mock("@/utils/redux/recipes/aemContentSlice", () => ({
  setAemData: jest.fn(),
}));

jest.mock("@/utils/redux/recipes/algoliaSlice", () => ({
  setClearFilters: jest.fn(),
}));

jest.mock("@/utils/redux/recipes/recipeSlice", () => ({
  setHomepageBanner: jest.fn(),
  setHomePageRecipeData: jest.fn(),
  setMessages: jest.fn(),
}));

jest.mock("@/utils/redux/mealPlan/mealPlanSlice", () => ({
  setMessages: jest.fn(),
}));

// Handle Jest teardown for async operations
afterEach(() => {
  jest.clearAllTimers();
  jest.useRealTimers();
  jest.clearAllMocks();
});

describe("Recipes Component", () => {
  let mockStore: any;
  let mockUseAppSelector: jest.MockedFunction<any>;
  let mockDispatch: jest.MockedFunction<any>;

  const mockCollectionData = [
    { objectID: "1", title: "Apple Pie", postDategmt: "2024-06-01" },
    { objectID: "2", title: "Banana Bread", postDategmt: "2024-05-01" },
    { objectID: "3", title: "Cherry Tart", postDategmt: "2024-04-01" },
  ];

   const preferredResults = [{ id: 1 }];
  const featuredResults = [
    {
      id: "pref1",
      title: "Preferred Recipe 1",
      image: "/recipes/recipes-items1.jpeg",
    },
    {
      id: "pref2",
      title: "Preferred Recipe 2",
      image: "/recipes/recipes-items2.jpeg",
    },
  ];
  const mockLayoutData = {
    columncontrol: {
      ":items": {
        "column-1": {
          ":items": {
            sortandfilter: {
              sort: "Sort Title",
              sortingOptionsMap: {
                "a-z": "Alphabetical: A-Z",
                "z-a": "Alphabetical: Z-A",
                "newest-date": "Newest Date",
                "oldest-date": "Oldest Date",
                popularity: "Popularity",
                rating: "Rating",
                "prep-time": "Prep Time",
                "cook-time": "Cook Time",
              },
            },
          },
        },
        "column-2": {
          ":items": {
            title: { text: "Collection Title" },
          },
        },
      },
    },
  };

  beforeEach(() => {
    jest.useFakeTimers();
    (algoliaClient as jest.Mock).mockReturnValue(mockAlgoliaClient);
    const mockHooks = jest.requireMock("@/utils/hooks/reactUseCustomHooks");
    mockUseAppSelector = mockHooks.useAppSelector;
    mockDispatch = jest.fn();
    mockHooks.useAppDispatch.mockReturnValue(mockDispatch);

    mockUseAppSelector.mockImplementation((selector: any) => {
      const mockState = {
        algoliaDataSlice: { filters: {}, pageFilters: {} },
        gigyaslice: { uid: "test-uid" },
        toastMessageSlice: { message: "", status: "", color: "" },
        getAemDataSlice: { aemFilterData: { filters: "Filters" } },
        RecipeToList: recipeToList,
        favouritesRecipeSlice: { favourite: MockFavouritesRecipeSlice },
        AemModalSlice: {
          aemRecipeModelData: {
            viewMealPlan: "View Meal Plan",
            viewListTitle: "View List",
          },
        },
        adsSclice: { page: "/recipes" },
        paginationSlice: { pagecount: 1 },
      };
      return selector(mockState);
    });

    mockStore = configureStore({
      reducer: {
        algoliaDataSlice: (state = { filters: {}, pageFilters: {} }) => state,
        gigyaslice: (state = { uid: "test-uid" }) => state,
        toastMessageSlice: (state = { message: "", status: "", color: "" }) =>
          state,
        getAemDataSlice: (state = { aemFilterData: { filters: "Filters" } }) =>
          state,
        RecipeToList: (state = { recipeToList: recipeToList }) => state,
        favouritesRecipeSlice: (
          state = { favourite: MockFavouritesRecipeSlice }
        ) => state,
        AemModalSlice: (
          state = {
            aemRecipeModelData: {
              viewMealPlan: "View Meal Plan",
              viewListTitle: "View List",
            },
          }
        ) => state,
        adsSclice: (state = { page: "/recipes" }) => state,
        paginationSlice: (state = { pagecount: 1 }) => state,
      },
    });

    (useMediaQuery as jest.Mock).mockReturnValue(1200); // Default to desktop view
  });

  const defaultProps = {
    text: "",
    isSearchPage: false,
    searchQuery: "",
    aemServerData: {},
    aemRecipeData: { collectionData: [], layoutData: {} },
    preferredResults: [],
  };

  const renderComponent = (props = {}) => {
    const mergedProps = { ...defaultProps, ...props };
    return render(
      <Provider store={mockStore}>
        <GigyaProvider apiKey="test-api-key" domain="test-domain">
          <Recipes {...mergedProps} />
        </GigyaProvider>
      </Provider>
    );
  };

  describe("Basic Rendering", () => {
    it("does not render categories list when is search page", () => {
      renderComponent({
        text: "Recipes",
        isSearchPage: true,
        aemRecipeData: {
          title: "Recipes",
          recipeCategories: [
            "Meal Type",
            "Preparation Method",
            "Quick & Easy Meals",
          ],
          aemFeaturedRecipe: {
            recipeHeading: { heading: "Featured Recipes" },
            featuredRecipe: featuredResults,
            homePageRecipeBannerData: [],
          },
        },
        preferredResults:preferredResults
      });
      expect(screen.queryByTestId("categories-list")).not.toBeInTheDocument();
    });

    it("renders RecipeGrid with correct props", () => {
      renderComponent({
        text: "Recipes",
        isSearchPage: true,
        searchQuery: "desserts",
       aemRecipeData: {
          title: "Recipes",
          recipeCategories: [
            "Meal Type",
            "Preparation Method",
            "Quick & Easy Meals",
          ],
          aemFeaturedRecipe: {
            recipeHeading: { heading: "Featured Recipes" },
            featuredRecipe: featuredResults,
            homePageRecipeBannerData: [],
          },
        },
        preferredResults:preferredResults
      });
      const recipeGrid = screen.getByTestId("recipe-grid");
      expect(recipeGrid).toHaveTextContent(
        "Recipe Grid - Recipes - desserts - Search"
      );
    });

    it("should handle search functionality", async () => {
      renderComponent({
        text: "Search Results",
        isSearchPage: true,
        searchQuery: "pasta",
        aemRecipeData: {
          title: "Recipes",
          recipeCategories: [
            "Meal Type",
            "Preparation Method",
            "Quick & Easy Meals",
          ],
          aemFeaturedRecipe: {
            recipeHeading: { heading: "Featured Recipes" },
            featuredRecipe: featuredResults,
            homePageRecipeBannerData: [],
          },
        },
        preferredResults:preferredResults
      });

      const searchElements = screen.queryAllByRole("textbox");
      for (const searchElement of searchElements) {
        fireEvent.change(searchElement, { target: { value: "new search" } });
      }

      expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
    });

    //       it("should handle search functionality", async () => {

    // const mockedProps = {
    //   text: "",
    //   isSearchPage: false,
    //   // searchQuery: {null},
    //   aemServerData: {},
    //   aemRecipeData: { },
    //   preferredResults: [],
    // };
    //    render(
    //     <Provider store={mockStore}>
    //       <GigyaProvider
    //         apiKey="test-api-key"
    //         domain="test-domain"
    //       >
    //         <Recipes   aemServerData= {{}}
    //   aemRecipeData={{}}
    //   preferredResults= {[]}
    //    />
    //       </GigyaProvider>
    //     </Provider>
    //   );

    //     const searchElements = screen.queryAllByRole("textbox");
    //     for (const searchElement of searchElements) {
    //       fireEvent.change(searchElement, { target: { value: "new search" } });
    //     }

    //     expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
    //   });

    // it("renders Featured Recipe Carousel when not on search page", () => {
    //   renderComponent({
    //     text: "Recipes",
    //     isSearchPage: false,
    //     aemRecipeData: { collectionData: mockCollectionData, layoutData: mockLayoutData },
    //   });
    //   expect(screen.getByTestId("featured-recipe")).toBeInTheDocument();
    // });

    // it("should render title in mobile view", () => {
    //   (useMediaQuery as jest.Mock).mockReturnValue(500); // Mobile view
    //   renderComponent({
    //     text: "Recipes",
    //     aemRecipeData: { collectionData: mockCollectionData, layoutData: mockLayoutData },
    //   });

    //   // Look for any heading element that might contain the title
    //   const headings = screen.getAllByRole("heading");
    //   expect(headings.length).toBeGreaterThan(0);
    // });

    // it("should render title in desktop view", () => {
    //   renderComponent({
    //     text: "Recipes",
    //     aemRecipeData: { collectionData: mockCollectionData, layoutData: mockLayoutData },
    //   });

    //   // Look for any heading element that might contain the title
    //   const headings = screen.getAllByRole("heading");
    //   expect(headings.length).toBeGreaterThan(0);
    // });

    // it("should sort items by oldest date when selectedSort is 'oldest-date'", async () => {
    //   renderComponent({
    //     text: "Recipes",
    //     aemRecipeData: { collectionData: mockCollectionData, layoutData: mockLayoutData },
    //   });

    //   const selects = screen.getAllByTestId("select");
    //   if (selects.length > 0) {
    //     const select = selects[0] as HTMLSelectElement;
    //     fireEvent.change(select, { target: { value: "oldest-date" } });

    //     await waitFor(() => {
    //       const recipeItems = screen.queryAllByTestId(/recipe-/);
    //       expect(recipeItems.length).toBeGreaterThanOrEqual(0);
    //     });
    //   }
    // });

    // it("should handle pagination navigation", () => {
    //   const largeData = Array.from({ length: 30 }, (_, i) => ({
    //     objectID: `${i + 1}`,
    //     title: `Recipe ${i}`,
    //     postDategmt: `2024-06-${String(i + 1).padStart(2, "0")}`,
    //   }));

    //   renderComponent({
    //     text: "Recipes",
    //     aemRecipeData: { collectionData: largeData, layoutData: mockLayoutData },
    //   });

    //   // Check if pagination elements exist
    //   const nextButton = screen.queryByTestId("page-button-next");
    //   const prevButton = screen.queryByTestId("page-button-previous");

    //   if (nextButton) {
    //     fireEvent.click(nextButton);
    //   }

    //   // Component should handle navigation without errors
    //   expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
    // });

    // it("should update items per page and reset to first page", () => {
    //   renderComponent({
    //     text: "Recipes",
    //     aemRecipeData: { collectionData: mockCollectionData, layoutData: mockLayoutData },
    //   });

    //   const selects = screen.getAllByTestId("select");
    //   if (selects.length > 1) {
    //     const itemsPerPageSelect = selects[1] as HTMLSelectElement;
    //     fireEvent.change(itemsPerPageSelect, { target: { value: "10" } });
    //   }

    //   // Component should handle change without errors
    //   expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
    // });

    // it("should not render pagination controls if collectionData is empty", () => {
    //   renderComponent({
    //     text: "Recipes",
    //     aemRecipeData: { collectionData: [], layoutData: mockLayoutData },
    //   });
    //   expect(screen.queryByTestId("pagination-custom")).not.toBeInTheDocument();
    // });

    // it("should open and close mobile sorting modal", () => {
    //   (useMediaQuery as jest.Mock).mockReturnValue(500); // Mobile view
    //   renderComponent({
    //     text: "Recipes",
    //     aemRecipeData: { collectionData: mockCollectionData, layoutData: mockLayoutData },
    //   });

    //   // Try to find and click sort button
    //   const sortButtons = screen.queryAllByText(/newest|sort/i);
    //   if (sortButtons.length > 0) {
    //     fireEvent.click(sortButtons[0]);

    //     const sortingComponent = screen.queryByTestId("sorting-component");
    //     if (sortingComponent) {
    //       const closeButton = screen.queryByTestId("close-sort-button");
    //       if (closeButton) {
    //         fireEvent.click(closeButton);
    //         expect(screen.queryByTestId("sorting-component")).not.toBeInTheDocument();
    //       }
    //     }
    //   }
    // });

    // it("should handle invalid sort option gracefully", () => {
    //   renderComponent({
    //     text: "Recipes",
    //     aemRecipeData: { collectionData: mockCollectionData, layoutData: mockLayoutData },
    //   });

    //   const selects = screen.getAllByTestId("select");
    //   if (selects.length > 0) {
    //     const select = selects[0] as HTMLSelectElement;
    //     fireEvent.change(select, { target: { value: "invalid-sort" } });

    //     // Component should still render without crashing
    //     expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
    //   }
    // });

    // it("should render collection data correctly", () => {
    //   renderComponent({
    //     text: "Recipes",
    //     aemRecipeData: { collectionData: mockCollectionData, layoutData: mockLayoutData },
    //   });

    //   const collectionCard = screen.queryByTestId("collection-card");
    //   if (collectionCard) {
    //     expect(collectionCard).toBeInTheDocument();
    //   }

    //   // Should always render the recipe grid
    //   expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
    // });

    // it("should handle empty layout data", () => {
    //   renderComponent({
    //     text: "Recipes",
    //     aemRecipeData: { collectionData: mockCollectionData, layoutData: {} },
    //   });

    //   // Component should still render
    //   expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
    // });

    // it("should render site container", () => {
    //   renderComponent({
    //     text: "Recipes",
    //     aemRecipeData: { collectionData: mockCollectionData, layoutData: mockLayoutData },
    //   });

    //   expect(screen.getByTestId("site-container")).toBeInTheDocument();
    // });
  });

  // Additional test cases for better coverage
  // describe("Edge Cases and Error Handling", () => {
  //   it("should handle missing aemRecipeData gracefully", () => {
  //     renderComponent({
  //       text: "Recipes",
  //       isSearchPage: false,
  //     });

  //     expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
  //   });

  //   it("should handle undefined collectionData", () => {
  //     renderComponent({
  //       text: "Recipes",
  //       aemRecipeData: { layoutData: mockLayoutData },
  //     });

  //     expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
  //   });

  //   it("should handle search page rendering", () => {
  //     renderComponent({
  //       text: "Search Results",
  //       isSearchPage: true,
  //       searchQuery: "chicken",
  //       aemRecipeData: { collectionData: mockCollectionData, layoutData: mockLayoutData },
  //     });

  //     expect(screen.getByTestId("recipe-grid")).toHaveTextContent("Search");
  //     expect(screen.queryByTestId("categories-list")).not.toBeInTheDocument();
  //   });

  //   it("should render without crashing when all optional props are missing", () => {
  //     renderComponent();

  //     expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
  //   });

  //   it("should handle different screen sizes", () => {
  //     // Test tablet view
  //     (useMediaQuery as jest.Mock).mockReturnValue(768);
  //     renderComponent({
  //       text: "Recipes",
  //       aemRecipeData: { collectionData: mockCollectionData, layoutData: mockLayoutData },
  //     });

  //     expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
  //   });

  //   it("should handle sorting functionality", async () => {
  //     renderComponent({
  //       text: "Recipes",
  //       aemRecipeData: { collectionData: mockCollectionData, layoutData: mockLayoutData },
  //     });

  //     const selects = screen.getAllByTestId("select");
  //     if (selects.length > 0) {
  //       const sortSelect = selects[0];
  //       fireEvent.change(sortSelect, { target: { value: "popularity" } });

  //       await waitFor(() => {
  //         expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
  //       });
  //     }
  //   });

  //   it("should handle empty search results", () => {
  //     renderComponent({
  //       text: "No Results",
  //       isSearchPage: true,
  //       searchQuery: "nonexistent",
  //       aemRecipeData: { collectionData: [], layoutData: mockLayoutData },
  //     });

  //     expect(screen.getByTestId("recipe-grid")).toHaveTextContent("Search");
  //   });

  //   it("should handle complex layout data structure", () => {
  //     const complexLayoutData = {
  //       columncontrol: {
  //         ":items": {
  //           "column-1": {
  //             ":items": {
  //               sortandfilter: {
  //                 sort: "Advanced Sort",
  //                 sortingOptionsMap: {
  //                   "difficulty": "Difficulty",
  //                   "ingredients": "Number of Ingredients",
  //                 },
  //               },
  //               filters: {
  //                 dietary: ["vegetarian", "vegan"],
  //                 cuisine: ["italian", "mexican"],
  //               }
  //             },
  //           },
  //           "column-2": {
  //             ":items": {
  //               title: { text: "Advanced Collection" },
  //               subtitle: { text: "Curated Recipes" },
  //             },
  //           },
  //         },
  //       },
  //     };

  //     renderComponent({
  //       text: "Advanced Recipes",
  //       aemRecipeData: { collectionData: mockCollectionData, layoutData: complexLayoutData },
  //     });

  //     expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
  //   });

  //   it("should handle recipe data with missing properties", () => {
  //     const incompleteRecipeData = [
  //       { objectID: "1", title: "Incomplete Recipe" },
  //       { objectID: "2", postDategmt: "2024-01-01" },
  //       { objectID: "3" },
  //     ];

  //     renderComponent({
  //       text: "Incomplete Recipes",
  //       aemRecipeData: { collectionData: incompleteRecipeData, layoutData: mockLayoutData },
  //     });

  //     expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
  //   });

  //   it("should handle preferred results", () => {
  //     const preferredResults = [
  //       { objectID: "pref1", title: "Preferred Recipe 1", featured: true },
  //       { objectID: "pref2", title: "Preferred Recipe 2", featured: true },
  //     ];

  //     renderComponent({
  //       text: "Preferred Recipes",
  //       aemRecipeData: { collectionData: mockCollectionData, layoutData: mockLayoutData },
  //       preferredResults,
  //     });

  //     expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
  //   });
  // });

  // describe("User Interactions", () => {
  //   it("should handle filter interactions", async () => {
  //     renderComponent({
  //       text: "Recipes",
  //       aemRecipeData: { collectionData: mockCollectionData, layoutData: mockLayoutData },
  //     });

  //     // Test filter functionality if available
  //     const filterElements = screen.queryAllByRole("button");
  //     filterElements.forEach(button => {
  //       if (button.textContent?.includes("filter") || button.textContent?.includes("Filter")) {
  //         fireEvent.click(button);
  //       }
  //     });

  //     expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
  //   });

  //   it("should handle keyboard navigation", () => {
  //     renderComponent({
  //       text: "Recipes",
  //       aemRecipeData: { collectionData: mockCollectionData, layoutData: mockLayoutData },
  //     });

  //     const selects = screen.getAllByTestId("select");
  //     if (selects.length > 0) {
  //       const select = selects[0];
  //       fireEvent.keyDown(select, { key: "ArrowDown", code: "ArrowDown" });
  //       fireEvent.keyDown(select, { key: "Enter", code: "Enter" });
  //     }

  //     expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
  //   });
  // });

  // describe("State Management", () => {
  //   it("should handle Redux state updates", () => {
  //     const updatedMockState = {
  //       algoliaDataSlice: { filters: { cuisine: "italian" }, pageFilters: {} },
  //       gigyaslice: { uid: "updated-uid" },
  //       toastMessageSlice: { message: "Success!", status: "success", color: "green" },
  //       getAemDataSlice: { aemFilterData: { filters: "Updated Filters" } },
  //       RecipeToList: recipeToList,
  //       favouritesRecipeSlice: { favourite: MockFavouritesRecipeSlice },
  //       AemModalSlice: {
  //         aemRecipeModelData: {
  //           viewMealPlan: "View Updated Meal Plan",
  //           viewListTitle: "View Updated List",
  //         },
  //       },
  //       adsSclice: { page: "/recipes/search" },
  //       paginationSlice: { pagecount: 5 },
  //     };

  //     const mockHooks = jest.requireMock("@/utils/hooks/reactUseCustomHooks");
  //     mockHooks.useAppSelector.mockImplementation((selector: any) => selector(updatedMockState));

  //     renderComponent({
  //       text: "Updated Recipes",
  //       aemRecipeData: { collectionData: mockCollectionData, layoutData: mockLayoutData },
  //     });

  //     expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
  //   });

  //   it("should handle dispatch actions", async () => {
  //     renderComponent({
  //       text: "Recipes",
  //       aemRecipeData: { collectionData: mockCollectionData, layoutData: mockLayoutData },
  //     });

  //     const buttons = screen.getAllByRole("button");
  //     for (const button of buttons) {
  //       fireEvent.click(button);
  //     }

  //     // The component should handle all interactions without crashing
  //     expect(screen.getByTestId("recipe-grid")).toBeInTheDocument();
  //   });
  // });
});
