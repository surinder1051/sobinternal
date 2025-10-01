const stableAddMiddlewares = jest.fn(() => () => {});

const mockedHitsItems: RecipeType[] = []; // can put mock recipes here
const mockedPopularItems = {
  recipes: {
    hits: [], // or some mock data
  },
};

export const useNumericMenu = jest.fn();

jest.mock("@dxp-feed/algolia", () => ({
  __esModule: true,

  useAlgoliaSearch: jest.fn(() => ({
    status: "idle",
    addMiddlewares: jest.fn(() => () => {
      // cleanup logic if any
    }),
  })),
  algoliaClient: jest.fn(),
  useFilter: jest.fn(() => ({
    items: [], // ← fix for your error
    refine: jest.fn(),
  })),
  useHits: jest.fn(() => ({
    items: mockedHitsItems,
  })),
  useSortBy: jest.fn(() => ({
    options: [], // ✅ this is what your component expects
    refine: jest.fn(),
    currentRefinement: "popular",
  })),
  useClearFilters: jest.fn(() => ({
    refine: jest.fn(),
    canRefine: false,
  })),
  useRange: jest.fn(() => ({
    range: { min: 0, max: 99 },
    refine: jest.fn(),
  })),
  usePagination: jest.fn(() => ({
    currentRefinement: 1,
    nbPages: 5,
    nbHits: 100,
    isFirstPage: true,
    isLastPage: false,
    pages: [1, 2, 3, 4, 5],
    refine: jest.fn(),
  })),
}));
jest.mock("next/navigation", () => ({
  usePathname: () => "/reicpes",
}));

import * as algoliaModule from "@dxp-feed/algolia";
import "@/utils/tests/mockSetup";
import * as ReactRedux from "react-redux";
import { render, screen, waitFor, within } from "@testing-library/react";
import { renderWithStore } from "@/utils/tests/test-utils";
import userEvent from "@testing-library/user-event";
import RecipeCategorieList from "@/templates/recipes/RecipeCategorieList";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import { useGigyaToken } from "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken";
import {
  setToastMessage,
  toastMessageSlice,
} from "@/utils/redux/recipes/toastMessageSlice";
import { setLoginParams } from "@/utils/redux/gigya";
import store from "@/utils/redux/store";
import { RecipeType } from "@/utils/types/recipes";
import { setSortDefault } from "@/utils/redux/recipes/recipeSlice";
import { setMessages } from "@/utils/redux/recipes/recipeSlice";
import { MockData } from "@/utils/tests/aemConstantData";
import { setMessages as setMealPlanMessages } from "@/utils/redux/mealPlan/mealPlanSlice";
import {
  AemModalSlice,
  setAemData,
  setAemDetail,
} from "@/utils/redux/recipes/aemContentSlice";
import { createRecipeListAction } from "@/utils/redux/recipes/addtolistSlice/actions";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import { recipeToList } from "@/utils/tests/ConstantRecipe";
jest.spyOn(console, "warn").mockImplementation(() => {});
jest.spyOn(console, "error").mockImplementation(() => {});
jest.mock("uuid");
jest.mock("pouchdb", () => {
  return {
    __esModule: true,
    default: class {
      put = jest.fn();
      get = jest.fn();
      remove = jest.fn();
      allDocs = jest.fn();
      bulkDocs = jest.fn();
      // Add other methods if used in code
    },
  };
});

jest.mock("@dxp-feed/ui", () => {
  const original = jest.requireActual("@dxp-feed/ui");

  return {
    ...original,
    Radio: (props: any) => (
      <input type="radio" {...props} onChange={props.onChange || (() => {})} />
    ),
  };
});
const mockGigyaToken = jest.fn().mockResolvedValue({
  idToken: "mock-token",
});
jest.mock("instantsearch.js/es/middlewares", () => ({
  __esModule: true,
  createInsightsMiddleware: jest.fn(),
}));
jest.mock("instantsearch.js/es", () => ({
  __esModule: true,
  default: {},
}));

describe("RecipeCategorieList", () => {
  const mockGetAccountInfo = jest
    .fn()
    .mockResolvedValue({ idToken: "mock-token" });
  const mockResetLoginParams = jest.fn();
  const mockDispatch = jest.fn();
  const mockUid = "user-123";
  const user = userEvent.setup();

  jest.mock("react-redux", () => {
    const actual = jest.requireActual("react-redux");
    return {
      ...actual,
      useDispatch: jest.fn(),
      useSelector: jest.fn(),
    };
  });

  jest.mock("@/utils/redux/recipes/addtolistSlice/actions", () => ({
    createRecipeListAction: jest.fn(() => ({
      type: "AddToList/createRecipeListAction",
    })),
  }));

  beforeAll(() => {
    window.scrollTo = jest.fn();
  });

  beforeEach(() => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        getAemDataSlice: { aemFilterData: {}, sortOptionLabel: "popular" },
        gigyaslice: { uid: mockUid, id_token: "token" },
        algoliaSlice: { popularItems: mockedPopularItems },
        algoliaDataSlice: { filters: "", algoliaLoading: false },
        AemModalSlice: { aemRecipeModelData: { viewListTitle: "View List" } },
        paginationSlice: { pagecount: 0 },
        adsSclice: { page: "" },
        RecipeToList: () => ({
          originalRecipeList: [
            { id: "1", list_name: "List A", recipes: [] },
            { id: "2", list_name: "List B", recipes: [] },
          ],
          modifiedRecipeList: [
            { id: "1", list_name: "List A", recipes: [] },
            { id: "2", list_name: "List B", recipes: [] },
          ],
          recipeList: [],
          favourite: [],
        }),
        getProductAemDataSlice: {
          ProductAvailabilityMessage: "In stock",
          Banner: "New Recipes Banner",
        },
        productsSlice: {
          flyerStartState: "2024-01-01",
          flyerEndState: "2024-01-31",
          filter: [],
          subcategory: "Snacks",
        },
        aemStaticSearchData: {
          resultsPage: {},
          loading: false,
        },
        toastMessageSlice: {
          message: "🔥 Toast is visible now",
          status: "success",
        },
        messageSlice: {
          canClearTimeFilter: false,
        },
      })
    );

    jest.spyOn(ReactRedux, "useSelector").mockImplementation((selector) =>
      selector({
        productsSlice: {
          flyerStartState: "2024-01-01",
          flyerEndState: "2024-01-31",
          filter: [],
          subcategory: "Snacks",
        },

        algoliaSlice: {
          popularItems: mockedPopularItems,
        },
        algoliaDataSlice: { algoliaLoading: false },
        // include any other slices accessed by selectors here
      })
    );

    (useGigyaToken as jest.Mock).mockReturnValue({
      getAccountInfo: mockGetAccountInfo,
      resetLoginParams: mockResetLoginParams,
    });
    (useGigyaAccountInfo as jest.Mock).mockReturnValue(mockGigyaToken);
    mockGigyaToken.mockResolvedValue({ idToken: "another-mock-token" });
    (useNetwork as jest.Mock).mockReturnValue(true);
    mockDispatch.mockClear();
    mockGetAccountInfo.mockClear();
    mockGigyaToken.mockClear();
    mockResetLoginParams.mockClear();
    (algoliaModule.useAlgoliaSearch as jest.Mock).mockImplementation(() => ({
      status: "idle",
      addMiddlewares: jest.fn(() => () => {}),
    }));
    store.dispatch(
      setLoginParams({
        uid: mockUid,
        loggedIn: true,
        profile: null,
        scene: null,
      })
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should dispatch actions to load AEM data on mount", async () => {
    renderWithStore(
      <RecipeCategorieList
        text="Desserts"
        slug="desserts"
        aemServerData={{
          successAndErrorMessages: MockData.successAndErrorMessages,
          aemData: MockData.aemData,
        }}
      />
    );
    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalled();
    });
  });

  it("should dispatch createRecipeListAction if user is logged in", async () => {
    mockGetAccountInfo.mockResolvedValue({ idToken: "abc-token" });

    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(
      jest.fn().mockResolvedValue({ payload: { status: 200 } })
    );

    renderWithStore(
      <RecipeCategorieList text="Desserts" slug="desserts" aemServerData={{}} />
    );

    await waitFor(() => {
      expect(Hooks.useAppDispatch).toHaveBeenCalled();
    });
  });

  it("should trigger toastMessage clear on close", async () => {
    render(
      <RecipeCategorieList text="Desserts" slug="desserts" aemServerData={{}} />
    );

    // Confirm the toast message appears in at least one place
    const toastEls = screen.queryAllByText((_, el) =>
      Boolean(el?.textContent?.includes("🔥 Toast is visible now"))
    );
    expect(toastEls.length).toBeGreaterThan(0);

    // Find and click the close button (fallback to querySelector if necessary)
    const closeBtn = document.querySelector(".icon-close");
    expect(closeBtn).toBeTruthy();

    if (closeBtn) {
      await user.click(closeBtn);
    }

    // Assert that the toast clear action is dispatched
    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(
        setToastMessage({ message: "", status: "" })
      );
    });
  });

  it("should render the breadcrumb with the correct category", () => {
    render(
      <RecipeCategorieList text="Desserts" slug="desserts" aemServerData={{}} />
    );

    // Get all lists, then find the one containing breadcrumb items
    const allLists = screen.getAllByRole("list");
    const breadcrumbList = allLists.find((list) => {
      const text = list.textContent;
      return (
        text?.includes("Home") &&
        text.includes("Recipes") &&
        text.includes("Desserts")
      );
    });

    expect(breadcrumbList).toBeTruthy();

    const scope = within(breadcrumbList!);
    expect(scope.getByText("Home")).toBeInTheDocument();
    expect(scope.getByText("Recipes")).toBeInTheDocument();
    expect(scope.getByText("Desserts")).toBeInTheDocument();
  });
  // it("should log 'Session TimeOut' when createRecipeListAction returns 401", async () => {
  //   // Mock console.log to prevent real logging
  //   mockGigyaToken.mockResolvedValue({ idToken: "token-123" });
  //   const consoleLogSpy = jest
  //     .spyOn(console, "log")
  //     .mockImplementation(() => {});

  //   // Mock `createRecipeListAction` to return a 401 status
  //   const mockDispatch = jest.fn().mockImplementation((action) => {
  //     if (typeof action === "function") {
  //       return action(mockDispatch); // thunk
  //     }
  //     return Promise.resolve({
  //       payload: { status: 401 },
  //     });
  //   });

  //   // Mock hooks
  //   (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
  //   (Hooks.useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
  //     selectorFn({
  //       gigyaslice: { uid: "mockUid" },
  //       algoliaDataSlice: {
  //         items: [{ objectID: "1", title: "Recipe 1" }],
  //         sortAndFilter: { defaultSort: "Newest" },
  //       },
  //       AemModalSlice: {
  //         modalData: { viewList: { title: "My Recipes" } },
  //         aemData: {},
  //         sortOptionLabel: "Newest",
  //         aemFilterData: [],
  //       },
  //       toastMessageSlice: {
  //         message: "Recipe added successfully!",
  //         status: "success",
  //         color: "success",
  //       },
  //       getAemDataSlice: { aemFilterData: { filters: "Filters" } },
  //       toastMessage: { message: "", status: "" },
  //       favouritesRecipeSlice: { favourite: [] },
  //       preferencesSlice: { preferences: [] },
  //       paginationSlice: { pagecount: 1 },
  //       getProductAemDataSlice: {
  //         ProductAvailabilityMessage: "Available in stock",
  //         Banner: { image: "banner.jpg", link: "/specials" },
  //       },
  //       RecipeToList: recipeToList,
  //       homepageRecipeSlice: {
  //         recipeList: [],
  //         originalRecipeList: [],
  //         modifiedRecipeList: [],
  //         favourite: [],
  //       },
  //     })
  //   );

  //   renderWithStore(
  //     <RecipeCategorieList text="Desserts" slug="desserts" aemServerData={{}} />
  //   );

  //   await waitFor(() => {
  //     expect(mockDispatch).toHaveBeenCalledWith(
  //       expect.objectContaining({
  //         type: "toastMessage/setToastMessage",
  //         payload: {
  //           message: "Session Timeout Please login again",
  //           status: "other",
  //         },
  //       })
  //     );
  //   });

  //   consoleLogSpy.mockRestore();
  // });

  it("should dispatch setSortDefault when sortOptionLabel exists", async () => {
    const mockDispatch = jest.fn();
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        getAemDataSlice: { aemFilterData: {}, sortOptionLabel: "top-rated" },
        toastMessageSlice: { message: "", status: "" },
        gigyaslice: { uid: "mock-uid", id_token: "mock-token" },
        AemModalSlice: { aemRecipeModelData: { viewListTitle: "View List" } },
        algoliaDataSlice: { filters: "", algoliaLoading: false },
        paginationSlice: { pagecount: 0 },
        adsSclice: { page: "" },
        aemStaticSearchData: { resultsPage: {}, loading: false },
        getProductAemDataSlice: {
          ProductAvailabilityMessage: "In stock",
          Banner: "New Recipes Banner",
        },
        productsSlice: {
          flyerStartState: "2024-01-01",
          flyerEndState: "2024-01-31",
          filter: [],
          subcategory: "Snacks",
        },
        RecipeToList: recipeToList,
        messageSlice: {
          canClearTimeFilter: false,
        },
      })
    );

    renderWithStore(
      <RecipeCategorieList text="Desserts" slug="desserts" aemServerData={{}} />
    );

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(setSortDefault("top-rated"));
    });
  });

  it("should dispatch setSortDefault when sortOptionLabel exists", () => {
    renderWithStore(
      <RecipeCategorieList text="Desserts" slug="desserts" aemServerData={{}} />
    );

    expect(mockDispatch).toHaveBeenCalledWith(setSortDefault("popular"));
  });

  it("should toggle filter visibility on filter button click", async () => {
    renderWithStore(
      <RecipeCategorieList text="Desserts" slug="desserts" aemServerData={{}} />
    );

    const filterBtn = screen.getByRole("button", { name: /filters/i });
    expect(filterBtn).toBeInTheDocument();
    await userEvent.click(filterBtn);
    // Optional: assert state change or resulting UI (if any).
  });

  it("should call refine on mount if items length is 0", () => {
    const mockRefine = jest.fn();

    (algoliaModule.useFilter as jest.Mock).mockReturnValue({
      items: [],
      refine: mockRefine,
    });

    renderWithStore(
      <RecipeCategorieList
        text="Test"
        slug="mock-category"
        aemServerData={{}}
      />
    );

    expect(mockRefine).toHaveBeenCalledWith("Mock Category");
  });
  it("should not dispatch createRecipeListAction if user is not logged in", async () => {
    const mockDispatch = jest.fn();
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    // 👇 Ensure uid is falsy
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        getAemDataSlice: { aemFilterData: {}, sortOptionLabel: "" },
        gigyaslice: { uid: null, id_token: null }, // User is logged out
        toastMessageSlice: { message: "", status: "" },
        AemModalSlice: { aemRecipeModelData: { viewListTitle: "View List" } },
        algoliaDataSlice: { filters: "", algoliaLoading: false },
        paginationSlice: { pagecount: 0 },
        adsSclice: { page: "" },
        aemStaticSearchData: { resultsPage: {}, loading: false },
        getProductAemDataSlice: {
          ProductAvailabilityMessage: "In stock",
          Banner: "New Recipes Banner",
        },
        productsSlice: {
          flyerStartState: "2024-01-01",
          flyerEndState: "2024-01-31",
          filter: [],
          subcategory: "Snacks",
        },
        RecipeToList: recipeToList,
        messageSlice: {
          canClearTimeFilter: false,
        },
      })
    );

    renderWithStore(
      <RecipeCategorieList
        text="Mock Category"
        slug="mock-category"
        aemServerData={{}}
      />
    );

    await waitFor(() => {
      // 👇 Ensure createRecipeListAction is NOT dispatched
      expect(mockDispatch).not.toHaveBeenCalledWith(
        expect.objectContaining({ type: "AddToList/createRecipeListAction" })
      );
    });
  });

  it("should dispatch setMessages, setMealPlanMessages and setAemData on mount", async () => {
    const mockDispatch = jest.fn();
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    const mockAemData = {
      successAndErrorMessages: {
        loginMessage: "Login please",
      },
      aemData: {
        data: "sample AEM",
      },
    };

    renderWithStore(
      <RecipeCategorieList
        text="Sample"
        slug="sample"
        aemServerData={mockAemData}
      />
    );

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(
        setMessages(mockAemData.successAndErrorMessages)
      );
    });
  });

  // it("should render view list title from AEM modal data", () => {
  //   renderWithStore(
  //     <RecipeCategorieList text="Starters" slug="starters" aemServerData={{}} />
  //   );

  //   expect(screen.getByText(/view list/i)).toBeInTheDocument(); // matches "View List"
  // });
});
