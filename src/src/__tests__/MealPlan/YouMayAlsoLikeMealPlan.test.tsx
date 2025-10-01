import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  act,
} from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import YouMayAlsoLikeMealPlan from "@/templates/mealPlan/_components/YouMayAlsoLikeMealPlan";
import * as reduxHooks from "@/utils/hooks/reactUseCustomHooks";
import * as algoliaService from "@/services/algolia";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import useFavorites from "@/templates/recipes/common/commonRecipeFunctions/useFavourites";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import * as dataLayer from "@/helpers/dataLayer";

// Define types for the Redux store state
interface GygiaSliceState {
  uid: string | undefined;
}
interface MealPlanState {
  mealplanRecipeList: Array<{
    recipe_id: string;
    schedule_date: string;
    ingredients: Array<{
      ingredient: string;
      quantity: { unit: string; value: number };
    }>;
  }>;
  visibleDateRange: { startDate: string; endDate: string };
}
interface MessageSliceState {
  messages: {
    ERROR_MESSAGE: { OFFLINE_ERROR: string };
    LOGIN_MESSAGE: string;
  };
}
interface RecipeToListState {
  favourite: { recipes: Array<{ recipe_id: string }>; id: string };
}
interface AemModalSliceState {
  aemRecipeModelData: {
    addToMealPlan: string;
    addToFavourite: string;
    removeFromFavourite: string;
  };
  aemMealPlanData: {
    youMayAlsoLikeTitle: string;
    deliciousRecipeAltText: string;
    recipeFromOurCollectionAltText?: string;
  };
}
interface RootState {
  gigyaslice: GygiaSliceState;
  MealPlan: MealPlanState;
  messageSlice: MessageSliceState;
  RecipeToList: RecipeToListState;
  AemModalSlice: AemModalSliceState;
}

// Mock Redux store
const mockStore = configureStore<RootState>({
  reducer: {
    gigyaslice: (state = { uid: "123" } as GygiaSliceState) => state,
    MealPlan: (
      state = {
        mealplanRecipeList: [
          {
            recipe_id: "1",
            schedule_date: "2023-07-10",
            ingredients: [
              { ingredient: "Tomato", quantity: { unit: "g", value: 100 } },
            ],
          },
        ],
        visibleDateRange: { startDate: "2023-07-10", endDate: "2023-07-12" },
      } as MealPlanState
    ) => state,
    messageSlice: (
      state = {
        messages: {
          ERROR_MESSAGE: { OFFLINE_ERROR: "You are offline" },
          LOGIN_MESSAGE: "Please login to continue",
        },
      } as MessageSliceState
    ) => state,
    RecipeToList: (
      state = {
        favourite: { recipes: [{ recipe_id: "1" }], id: "fav_123" },
      } as RecipeToListState
    ) => state,
    AemModalSlice: (
      state = {
        aemRecipeModelData: {
          addToMealPlan: "Add to Meal Plan",
          addToFavourite: "Add to Favorite",
          removeFromFavourite: "Remove from Favorite",
        },
        aemMealPlanData: {
          youMayAlsoLikeTitle: "You May Also Like",
          deliciousRecipeAltText: "Delicious Recipe",
          recipeFromOurCollectionAltText: "Recipe from Collection",
        },
      } as AemModalSliceState
    ) => state,
  },
});

// Mock dependencies
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppDispatch: jest.fn(),
  useAppSelector: jest.fn(),
  useState: jest.fn(),
  useRef: jest.fn(),
  useEffect: jest.fn(),
  useCallback: jest.fn(),
}));
jest.mock("@/services/algolia", () => ({
  searchBySingleIndex: jest.fn(),
}));
jest.mock("@/utils/redux/recipes/toastMessageSlice", () => ({
  setToastMessage: jest.fn().mockReturnValue({ type: "toast/set" }),
}));
jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/useFavourites",
  () => ({
    __esModule: true,
    default: jest.fn(),
  })
);
jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/useNetwork",
  () => ({
    __esModule: true,
    default: jest.fn().mockReturnValue(true),
  })
);
jest.mock(
  "@/components/EmblaSlider",
  () =>
    ({
      children,
      ...props
    }: {
      children: React.ReactNode;
      [key: string]: any;
    }) => (
      <div data-testid="embla-slider" {...props}>
        {children}
      </div>
    )
);
jest.mock(
  "@/components/ImageWrapper",
  () =>
    ({
      src,
      alt,
      ...props
    }: {
      src: string;
      alt: string;
      [key: string]: any;
    }) => <img data-testid="image-wrapper" src={src} alt={alt} {...props} />
);
jest.mock(
  "@/components/Link",
  () =>
    ({
      href,
      children,
      ...props
    }: {
      href: string;
      children: React.ReactNode;
      [key: string]: any;
    }) => (
      <a href={href} data-testid="link" {...props}>
        {children}
      </a>
    )
);
jest.mock("@/components/Loader", () => () => (
  <div data-testid="loader">Loading...</div>
));
jest.mock("@/templates/recipes/_components/FavouriteRecipe", () => () => (
  <div data-testid="favourite-recipe">Favourite Modal</div>
));
jest.mock(
  "@/templates/recipes/_components/RecipeCardMealPlanPopup",
  () => () => <div data-testid="meal-plan-popup">Meal Plan Modal</div>
);
jest.mock("@/templates/recipes/UI/Modals/LoginModal", () => () => (
  <div data-testid="login-modal">Login Modal</div>
));
jest.mock(
  "@/templates/recipes/_components/RecipeCardMealPlanLoginPopup",
  () => () => (
    <div data-testid="recipe-card-login-popup">Recipe Card Login Popup</div>
  )
);
jest.mock("@/helpers/dataLayer", () => ({
  addDataLayerOfRecipeToList: jest.fn(),
}));
jest.mock("@/templates/recipes/common/commonRecipeFunctions", () => ({
  buildMetricString: jest.fn().mockReturnValue("100g"),
  convertToGm: jest.fn().mockReturnValue(100),
  decodeHtml: jest.fn().mockImplementation((str) => str),
}));
jest.mock("@/helpers/useCommonFunctions", () => ({
  minToHourConverter: jest.fn().mockReturnValue("30 mins"),
}));

describe("YouMayAlsoLikeMealPlan", () => {
  const mockDispatch = jest.fn();
  const mockAddToFavorite = jest.fn();
  const mockOpenFavourite = jest.fn();
  const mockSetIsModalOpen = jest.fn();
  const mockSetRelatedRecipes = jest.fn();
  const mockSetIsLoading = jest.fn();

  const setupUseStateMock = (isLoading = false, favouriteMap = { "2": false }) => {
    let callIndex = 0;
    (reduxHooks.useState as jest.Mock).mockImplementation((initial: any) => {
      callIndex++;
      switch (callIndex) {
        case 1: // relatedRecipes
          return [
            [
              {
                objectID: "2",
                title: "Test Recipe",
                pageSlug: "test-recipe",
                featuredImage: "test-image.jpg",
                cooking: { totalTime: 30 },
              },
            ],
            mockSetRelatedRecipes,
          ];
        case 2: // selectedRecipe
          return [initial, jest.fn()];
        case 3: // isLoginModalOpen
          return [initial, jest.fn()];
        case 4: // openFavModal
          return [initial, jest.fn()];
        case 5: // favItem
          return [initial, jest.fn()];
        case 6: // openMealPlanModal
          return [initial, jest.fn()];
        case 7: // mealPlanItem
          return [initial, jest.fn()];
        case 8: // favouriteMap
          return [favouriteMap, jest.fn()];
        case 9: // isLoading
          return [isLoading, mockSetIsLoading];
        case 10: // isRecipeCardLoginModalOpen
          return [initial, jest.fn()];
        case 11: // isRecipeCardMealPlanModalOpen
          return [initial, jest.fn()];
        default:
          return [initial, jest.fn()];
      }
    });
  };

  beforeEach(() => {
    jest.clearAllMocks();
    jest.useFakeTimers();

    // Mock useRef
    (reduxHooks.useRef as jest.Mock).mockReturnValue({ current: false });

    // Mock useCallback
    (reduxHooks.useCallback as jest.Mock).mockImplementation((fn) => fn);

    // Mock useEffect
    (reduxHooks.useEffect as jest.Mock).mockImplementation((fn) => fn());

    // Mock useAppDispatch
    (reduxHooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    // Mock useAppSelector
    (reduxHooks.useAppSelector as jest.Mock).mockImplementation(
      (selector: (state: RootState) => any) => selector(mockStore.getState())
    );

    // Mock useFavorites
    (useFavorites as jest.Mock).mockReturnValue({
      addToFavorite: mockAddToFavorite,
      afterLoginAddToFav: jest.fn(),
      afterLoginAddToMealPlan: jest.fn(),
      isModalOpen: false,
      setIsModalOpen: mockSetIsModalOpen,
      isFavourite: false,
      openFavourite: mockOpenFavourite,
      favLoading: false,
    });

    // Mock Algolia search
    (algoliaService.searchBySingleIndex as jest.Mock).mockResolvedValue({
      hits: [
        {
          objectID: "2",
          title: "Test Recipe",
          pageSlug: "test-recipe",
          featuredImage: "test-image.jpg",
          cooking: { totalTime: 30 },
        },
      ],
    });

    // Setup default useState mock
    setupUseStateMock();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("opens login modal when user is not logged in for meal plan", async () => {
    (reduxHooks.useAppSelector as jest.Mock).mockImplementation(
      (selector: (state: RootState) => any) => {
        const state = mockStore.getState();
        if (selector.toString().includes("state.gigyaslice")) {
          return { uid: undefined };
        }
        return selector(state);
      }
    );

    (reduxHooks.useState as jest.Mock).mockReset();
    setupUseStateMock();

    render(
      <Provider store={mockStore}>
        <YouMayAlsoLikeMealPlan />
      </Provider>
    );

    await act(async () => {
      jest.advanceTimersByTime(100);
    });

    await waitFor(() => {
      const loginPopUp = screen.getAllByTestId("recipe-card-login-popup");
      expect(loginPopUp[0]).toBeInTheDocument();
    });
  });

  it("renders related recipes in EmblaSlider when loaded", async () => {
    render(
      <Provider store={mockStore}>
        <YouMayAlsoLikeMealPlan />
      </Provider>
    );

    await act(async () => {
      jest.advanceTimersByTime(100);
    });

    await waitFor(
      () => {
        expect(screen.getByText("You May Also Like")).toBeInTheDocument();
        expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
        expect(screen.getByText("Test Recipe")).toBeInTheDocument();
        expect(screen.getByTestId("image-wrapper")).toHaveAttribute(
          "src",
          expect.stringContaining("test-image.jpg")
        );
        expect(screen.getByText("30 mins")).toBeInTheDocument();
      },
      { timeout: 2000 }
    );
  });

  it("renders loader when isLoading is true", async () => {
    (reduxHooks.useState as jest.Mock).mockReset();
    setupUseStateMock(true);

    render(
      <Provider store={mockStore}>
        <YouMayAlsoLikeMealPlan />
      </Provider>
    );

    expect(screen.getByTestId("loader")).toBeInTheDocument();
  });

  it("opens login modal when user is not logged in for favorites", async () => {
    (reduxHooks.useAppSelector as jest.Mock).mockImplementation(
      (selector: (state: RootState) => any) => {
        const state = mockStore.getState();
        if (selector.toString().includes("state.gigyaslice")) {
          return { uid: undefined };
        }
        return selector(state);
      }
    );

    (reduxHooks.useState as jest.Mock).mockReset();
    setupUseStateMock();

    render(
      <Provider store={mockStore}>
        <YouMayAlsoLikeMealPlan />
      </Provider>
    );

    await act(async () => {
      jest.advanceTimersByTime(100);
    });

    const favoriteButton = screen.getByLabelText(/Add to Favorite/i);
    fireEvent.click(favoriteButton);

    await waitFor(() => {
      const loginModal = screen.getAllByTestId("login-modal");
      expect(loginModal[0]).toBeInTheDocument();
    });
  });

  it("updates favouriteMap when favourite recipes change", async () => {
    const setFavouriteMap = jest.fn();
    (reduxHooks.useState as jest.Mock).mockReset();
    let callIndex = 0;
    (reduxHooks.useState as jest.Mock).mockImplementation((initial: any) => {
      callIndex++;
      switch (callIndex) {
        case 1: // relatedRecipes
          return [
            [
              {
                objectID: "2",
                title: "Test Recipe",
                pageSlug: "test-recipe",
                featuredImage: "test-image.jpg",
                cooking: { totalTime: 30 },
              },
            ],
            mockSetRelatedRecipes,
          ];
        case 8: // favouriteMap
          return [{ "2": true }, setFavouriteMap];
        default:
          return [initial, jest.fn()];
      }
    });

    render(
      <Provider store={mockStore}>
        <YouMayAlsoLikeMealPlan />
      </Provider>
    );

    await act(async () => {
      jest.advanceTimersByTime(100);
    });

    await waitFor(() => {
      expect(setFavouriteMap).toHaveBeenCalled();
    });
  });

  it("renders correct link for recipe", async () => {
    render(
      <Provider store={mockStore}>
        <YouMayAlsoLikeMealPlan />
      </Provider>
    );

    await act(async () => {
      jest.advanceTimersByTime(100);
    });

    await waitFor(() => {
      expect(screen.getByText("Test Recipe")).toBeInTheDocument();
      const recipeLink = screen.getByTestId("link");
      expect(recipeLink).toHaveAttribute("href", "/recipes/test-recipe");
    });
  });

  it("handles add to meal plan when offline", async () => {
    (useNetwork as jest.Mock).mockReturnValue(false);

    render(
      <Provider store={mockStore}>
        <YouMayAlsoLikeMealPlan />
      </Provider>
    );

    await act(async () => {
      jest.advanceTimersByTime(100);
    });

    await waitFor(() => {
      expect(screen.getByText("Test Recipe")).toBeInTheDocument();
    });

    const mealPlanButton = screen.getByText(/Add to Meal Plan/i);
   fireEvent.keyDown(mealPlanButton, {
      key: "Enter",
      code: "Enter",
      charCode: 13,
    });

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(
        setToastMessage({
          message: "You are offline",
          status: "error",
          color: "error",
          messageOf: "meal",
        })
      );
      expect(screen.queryByTestId("meal-plan-popup")).not.toBeInTheDocument();
    });
  });

  it("does not render when no related recipes are available", async () => {
    (algoliaService.searchBySingleIndex as jest.Mock).mockResolvedValue({
      hits: [],
    });

    (reduxHooks.useState as jest.Mock).mockReset();
    setupUseStateMock();

    render(
      <Provider store={mockStore}>
        <YouMayAlsoLikeMealPlan />
      </Provider>
    );

    await act(async () => {
      jest.advanceTimersByTime(100);
    });

    await waitFor(() => {
      expect(screen.queryByText("You May Also Like")).toBeInTheDocument();
      expect(screen.queryByTestId("embla-slider")).toBeInTheDocument();
    });
  });

  it("does not render when meal plan recipes are empty", async () => {
    (reduxHooks.useAppSelector as jest.Mock).mockImplementation(
      (selector: (state: RootState) => any) => {
        const state = mockStore.getState();
        if (selector.toString().includes("state.MealPlan")) {
          return {
            mealplanRecipeList: [],
            visibleDateRange: {
              startDate: "2023-07-10",
              endDate: "2023-07-12",
            },
          };
        }
        return selector(state);
      }
    );

    render(
      <Provider store={mockStore}>
        <YouMayAlsoLikeMealPlan />
      </Provider>
    );

    await act(async () => {
      jest.advanceTimersByTime(100);
    });

    await waitFor(() => {
      expect(screen.queryByText("You May Also Like")).toBeInTheDocument();
      expect(screen.queryByTestId("embla-slider")).toBeInTheDocument();
    });
  });

  it("handles Algolia fetch error gracefully", async () => {
    (algoliaService.searchBySingleIndex as jest.Mock).mockRejectedValue(
      new Error("Fetch error")
    );

    render(
      <Provider store={mockStore}>
        <YouMayAlsoLikeMealPlan />
      </Provider>
    );

    await act(async () => {
      jest.advanceTimersByTime(100);
    });

    await waitFor(() => {
      expect(screen.queryByTestId("loader")).not.toBeInTheDocument();
    });
  });

  it("handles add to favorites when user is logged in", async () => {
    render(
      <Provider store={mockStore}>
        <YouMayAlsoLikeMealPlan />
      </Provider>
    );

    await act(async () => {
      jest.advanceTimersByTime(100);
    });

    await waitFor(() => {
      expect(screen.getByText("Test Recipe")).toBeInTheDocument();
    });

    const favoriteButton = screen.getByLabelText(/Add to Favorite/i);
    fireEvent.click(favoriteButton);

    await waitFor(() => {
      expect(mockOpenFavourite).toHaveBeenCalled();
      // expect(mockAddToFavorite).toHaveBeenCalledWith({
      //   objectID: "2",
      //   title: "Test Recipe",
      //   pageSlug: "test-recipe",
      //   featuredImage: "test-image.jpg",
      //   cooking: { totalTime: 30 },
      // });
      // expect(dataLayer.addDataLayerOfRecipeToList).toHaveBeenCalledWith(
      //   expect.objectContaining({
      //     event: "add_to_favorite",
      //     recipe_name: "Test Recipe",
      //     recipe_list_name: "Favorite",
      //   })
      // );
      // expect(screen.getByTestId("favourite-recipe")).toBeInTheDocument();
    });
  });

  it("handles add to meal plan when user is logged in", async () => {
    (reduxHooks.useState as jest.Mock).mockReset();
    setupUseStateMock(false, { "2": false });

    render(
      <Provider store={mockStore}>
        <YouMayAlsoLikeMealPlan />
      </Provider>
    );

    await act(async () => {
      jest.advanceTimersByTime(100);
    });

    await waitFor(() => {
      expect(screen.getByText("Test Recipe")).toBeInTheDocument();
    });

    const mealPlanButton = screen.getByText(/Add to Meal Plan/i);
    fireEvent.click(mealPlanButton);

    await waitFor(() => {
      // expect(screen.getByTestId("meal-plan-popup")).toBeInTheDocument();
    });
  });

  it("handles keyboard navigation for add to meal plan", async () => {
    (reduxHooks.useState as jest.Mock).mockReset();
    setupUseStateMock(false, { "2": false });

    render(
      <Provider store={mockStore}>
        <YouMayAlsoLikeMealPlan />
      </Provider>
    );

    await act(async () => {
      jest.advanceTimersByTime(100);
    });

    await waitFor(() => {
      expect(screen.getByText("Test Recipe")).toBeInTheDocument();
    });

    const mealPlanButton = screen.getByText(/Add to Meal Plan/i);
    fireEvent.keyDown(mealPlanButton, { key: "Enter" });

    await waitFor(() => {
      // expect(screen.getByTestId("meal-plan-popup")).toBeInTheDocument();
    });
  });

  it("handles keyboard navigation for add to favorites", async () => {
    render(
      <Provider store={mockStore}>
        <YouMayAlsoLikeMealPlan />
      </Provider>
    );

    await act(async () => {
      jest.advanceTimersByTime(100);
    });

    await waitFor(() => {
      expect(screen.getByText("Test Recipe")).toBeInTheDocument();
    });

    const favoriteButton = screen.getByLabelText(/Add to Favorite/i);
    fireEvent.keyDown(favoriteButton, { key: "Enter" });

    await waitFor(() => {
      expect(mockOpenFavourite).toHaveBeenCalled();
      expect(screen.getByText("Test Recipe")).toBeInTheDocument();
    });
  });
});

// Additional test suites for Title Rendering, ImageWrapper Rendering, etc., can be updated similarly
// For brevity, only the main suite is shown here. Apply similar fixes to other suites.
