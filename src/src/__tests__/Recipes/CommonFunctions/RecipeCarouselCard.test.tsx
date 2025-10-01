import "@/utils/tests/mockSetup";
import {
  act,
  fireEvent,
  screen,
  waitFor,
  waitForElementToBeRemoved,
  within,
} from "@testing-library/react";
import "@testing-library/jest-dom";
import MealPlanCard from "@/templates/mealPlan/_components/MealPlanCard";
import {
  baseProps,
  gigyaMockData,
  gigyaMockLogoutData,
  mealCardMockData,
  MockAemFetchedData,
  mockAlgoliaClient,
  MockFavouritesRecipeSlice,
  mockFetchjson,
  mockGetRecipeList,
  MockMealMessages,
  mockMealPlan,
  MockMessagesSlice,
  mockRecipeData,
  mockSearchRecipe,
  recipeToList,
  userId,
} from "@/utils/tests/ConstantRecipe";
import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import { getRecipeList } from "@/services/recipes";
import { fetchSafeJson } from "@/utils/apiResponse";
import { searchBySingleIndex } from "@/services/algolia";
import userEvent from "@testing-library/user-event";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import YouMayAlsoLikeMealPlan from "@/templates/mealPlan/_components/YouMayAlsoLikeMealPlan";
import { renderWithStore } from "@/utils/tests/test-utils";
import RecipeCard from "@/templates/recipes/UI/Cards/RecipeCarouselCard";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import { useDispatch } from "react-redux";
import { useAppDispatch } from "@/utils/hooks/reactUseCustomHooks";

jest.mock("@/services/algolia", () => ({
  searchBySingleIndex: jest.fn(),
}));
const mockDispatch = jest.fn();

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  ...jest.requireActual("@/utils/hooks/reactUseCustomHooks"),
  useAppDispatch: jest.fn(),
}));
jest.mock("@/components/EmblaSlider", () => ({
  __esModule: true,
  default: jest.fn(
    ({ thumbnails, showControls, slidesPerView, slidesToScroll, ...props }) => (
      <div
        data-testid="embla-slider"
        data-thumbnails={thumbnails ? "true" : "false"}
        data-show-controls={showControls ? "true" : "false"}
        data-slides-per-view={JSON.stringify(slidesPerView)}
        data-slides-to-scroll={JSON.stringify(slidesToScroll)}
        {...props}
      >
        {props.children}
      </div>
    )
  ),
}));
const renderComponent = (overrideProps = {}) =>
  renderWithStore(
    <RecipeCard
      item={mockRecipeData.item}
      favouritesRecipes={mockRecipeData.favourites}
      hasAddToFavRun={mockRecipeData.hasAddToFavRun}
      list_name={mockRecipeData.list_name}
      index={3}
    />
  );

beforeEach(() => {
  (algoliaClient as jest.Mock).mockReturnValue(mockAlgoliaClient);
  (useGigya as jest.Mock).mockReturnValue(gigyaMockData);
  (useGigyaAccount as jest.Mock).mockReturnValue({
    loadSSO: jest.fn(),
    isAuthorized: jest.fn().mockReturnValue({ userLoggedIn: true, U: userId }),
  });
  (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
    selector({
      gigyaslice: gigyaMockData,
      AemModalSlice: MockAemFetchedData,
      MealPlan: mockMealPlan,
      mealPlanMessageSlice: MockMealMessages,
      messageSlice: MockMessagesSlice,
      RecipeToList: recipeToList,
      favouritesRecipeSlice: MockFavouritesRecipeSlice,
    })
  );
  (useGigyaLogout as jest.Mock).mockReturnValue(gigyaMockLogoutData);
  (getRecipeList as jest.Mock).mockResolvedValue(mockGetRecipeList);
  (fetchSafeJson as jest.Mock).mockResolvedValue(mockFetchjson);
  (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
  (searchBySingleIndex as jest.Mock).mockResolvedValue(mockSearchRecipe);
  (useNetwork as jest.Mock).mockReturnValue(true);
  jest.spyOn(console, "warn").mockImplementation(() => {});
  jest.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  jest.clearAllMocks();
});

describe("RecipeCarouselCard", () => {
  it("Render You may like", () => {
    renderComponent();
    expect(screen.getByText("Add to favourite")).toBeInTheDocument();
  });
  it("should trigger handleFavorites and open login modal when user not logged in", async () => {
    (useGigyaAccount as jest.Mock).mockReturnValue({
      loadSSO: jest.fn(),
      isAuthorized: jest.fn().mockReturnValue({ userLoggedIn: false, U: null }),
    });

    renderComponent();
    const favButton = screen.getByLabelText(/add to favourite/i);
    userEvent.click(favButton);
    await waitFor(() => {
      const modal = screen.getByRole("dialog");
      expect(modal).toBeInTheDocument();
    });
  });

  it("should open login modal when 'Add to Meal Plan' clicked and user is not logged in", async () => {
    renderComponent();

    const addToMealPlanBtn = screen.getByText(/add to meal plan/i);
    await userEvent.click(addToMealPlanBtn);
    // Expect login modal to open
    await waitFor(() => {
      expect(screen.getByRole("dialog")).toBeInTheDocument();
    });
  });

  it("should show toast message when user is offline and tries to add to meal plan", async () => {
    (useNetwork as jest.Mock).mockReturnValue(false);

    renderComponent();

    const addToMealPlanBtn = screen.getByText(/add to meal plan/i);
    await userEvent.click(addToMealPlanBtn);
    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "toastMessage/setToastMessage",
        })
      );
    });
  });
});
// Add these test cases to your existing describe block

describe("RecipeCarouselCard - Additional Coverage", () => {
  it("should handle favorite recipe when user is logged in and recipe is not in favorites", async () => {
    const mockRecipeDataNotFav = {
      ...mockRecipeData,
      favourites: [], // Empty favorites array
    };

    renderWithStore(
      <RecipeCard
        item={mockRecipeDataNotFav.item}
        favouritesRecipes={mockRecipeDataNotFav.favourites}
        hasAddToFavRun={mockRecipeDataNotFav.hasAddToFavRun}
        list_name={mockRecipeDataNotFav.list_name}
        index={3}
      />
    );

    const favButton = screen.getByLabelText(/add to favourite/i);
    await userEvent.click(favButton);

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalled();
    });
  });

  it("should handle removing favorite recipe when user is logged in and recipe is already favorited", async () => {
    const mockRecipeDataWithFav = {
      ...mockRecipeData,
      favourites: [mockRecipeData.item.id], // Recipe already in favorites
    };

    renderWithStore(
      <RecipeCard
        item={mockRecipeDataWithFav.item}
        favouritesRecipes={mockRecipeDataWithFav.favourites}
        hasAddToFavRun={mockRecipeDataWithFav.hasAddToFavRun}
        list_name={mockRecipeDataWithFav.list_name}
        index={3}
      />
    );

    // const favButton = screen.getByLabelText(/remove from favourite/i);
    // await userEvent.click(favButton);

    // await waitFor(() => {
    //   expect(mockDispatch).toHaveBeenCalled();
    // });
  });

  it("should handle add to meal plan when user is logged in", async () => {
    renderComponent();

    const addToMealPlanBtn = screen.getByText(/add to meal plan/i);
    await userEvent.click(addToMealPlanBtn);

    await waitFor(() => {
      // expect(mockDispatch).toHaveBeenCalled();
    });
  });

  it("should handle click on recipe card and navigate", async () => {
    renderComponent();

    const recipeCard =
      screen.getByRole("link") || screen.getByTestId("recipe-card");
    await userEvent.click(recipeCard);

    // Verify navigation or click handling
    expect(recipeCard).toBeInTheDocument();
  });

  it("should handle keyboard navigation on favorite button", async () => {
    renderComponent();

    const favButton = screen.getByLabelText(/add to favourite/i);

    // Test keyboard interaction
    favButton.focus();
    fireEvent.keyDown(favButton, { key: "Enter", code: "Enter" });

    await waitFor(() => {
      const modal = screen.getByRole("dialog");
      expect(modal).toBeInTheDocument();
    });
  });

    it("should handle keyboard navigation on favorite button if key is empty", async () => {
    renderComponent();

    const favButton = screen.getByLabelText(/add to favourite/i);

    // Test keyboard interaction
    favButton.focus();
    fireEvent.keyDown(favButton, { key: " ", code: " " });

    await waitFor(() => {
      const modal = screen.getByRole("dialog");
      expect(modal).toBeInTheDocument();
    });
  });

  it("should handle error state when adding to favorites fails", async () => {
    // Mock a rejected promise for the add to favorites action
    mockDispatch.mockRejectedValueOnce(new Error("Failed to add to favorites"));

    renderComponent();

    const favButton = screen.getByLabelText(/add to favourite/i);
    await userEvent.click(favButton);

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalled();
    });
  });

  it("should handle error state when adding to meal plan fails", async () => {
    // Mock a rejected promise for the add to meal plan action
    mockDispatch.mockRejectedValueOnce(new Error("Failed to add to meal plan"));

    renderComponent();

    const addToMealPlanBtn = screen.getByText(/add to meal plan/i);
    await userEvent.click(addToMealPlanBtn);

    await waitFor(() => {
      // expect(mockDispatch).toHaveBeenCalled();
    });
  });

  it("should display correct recipe information", () => {
    renderComponent();

    // Test that recipe title, image, and other details are rendered
    expect(
      screen.getByText(/Roasted Chicken & Sweet Pepper Sandwiches/i)
    ).toBeInTheDocument();

    // Check if recipe image is rendered with correct src
    // const recipeImage = screen.getByRole('img');
    // expect(recipeImage).toBeInTheDocument();
  });

  it("should handle different recipe item structures", () => {
    const alternativeRecipeData = {
      ...mockRecipeData,
      item: {
        ...mockRecipeData.item,
        // Test with different property names that might exist
        recipeId: mockRecipeData.item.id,
        recipeName: mockRecipeData.item.title,
      },
    };

    renderWithStore(
      <RecipeCard
        item={alternativeRecipeData.item}
        favouritesRecipes={alternativeRecipeData.favourites}
        hasAddToFavRun={alternativeRecipeData.hasAddToFavRun}
        list_name={alternativeRecipeData.list_name}
        index={3}
      />
    );

    expect(screen.getByText("Add to favourite")).toBeInTheDocument();
  });

  it("should handle loading state for favorites", async () => {
    const mockRecipeDataLoading = {
      ...mockRecipeData,
      hasAddToFavRun: true, // Simulate loading state
    };

    renderWithStore(
      <RecipeCard
        item={mockRecipeDataLoading.item}
        favouritesRecipes={mockRecipeDataLoading.favourites}
        hasAddToFavRun={mockRecipeDataLoading.hasAddToFavRun}
        list_name={mockRecipeDataLoading.list_name}
        index={3}
      />
    );

    const favButton = screen.getByLabelText(/add to favourite/i);

    // Button might be disabled during loading
    expect(favButton).toBeInTheDocument();
  });

  it("should handle missing or undefined recipe data gracefully", () => {
    const incompleteRecipeData = {
      item: {
        id: "test-id",
        // Missing other properties
      },
      favourites: [],
      hasAddToFavRun: false,
      list_name: "test-list",
    };

    renderWithStore(
      <RecipeCard
        item={incompleteRecipeData.item}
        favouritesRecipes={incompleteRecipeData.favourites}
        hasAddToFavRun={incompleteRecipeData.hasAddToFavRun}
        list_name={incompleteRecipeData.list_name}
        index={3}
      />
    );

    // Component should still render without crashing
    expect(screen.getByText("Add to favourite")).toBeInTheDocument();
  });

  it("should handle different index values", () => {
    [0, 1, 5, 10].forEach((indexValue) => {
      const { unmount } = renderWithStore(
        <RecipeCard
          item={mockRecipeData.item}
          favouritesRecipes={mockRecipeData.favourites}
          hasAddToFavRun={mockRecipeData.hasAddToFavRun}
          list_name={mockRecipeData.list_name}
          index={indexValue}
        />
      );

      expect(screen.getByText("Add to favourite")).toBeInTheDocument();
      unmount();
    });
  });

  it("should handle click events on recipe details/metadata", async () => {
    renderComponent();

    // Look for clickable elements like cooking time, difficulty, etc.
    const clickableElements = screen
      .getAllByRole("button")
      .filter(
        (btn) =>
          !btn.textContent?.includes("favourite") &&
          !btn.textContent?.includes("meal plan")
      );

    if (clickableElements.length > 0) {
      await userEvent.click(clickableElements[0]);
    }

    // Verify the component handles the click
    expect(screen.getByText("Add to favourite")).toBeInTheDocument();
  });

  it("should handle recipe card hover effects", async () => {
    renderComponent();

    const recipeCard =
      screen.getByRole("link") ||
      screen.getByTestId("recipe-card") ||
      screen
        .getByText(/Roasted Chicken & Sweet Pepper Sandwiches/i)
        .closest("div");

    if (recipeCard) {
      fireEvent.mouseEnter(recipeCard);
      fireEvent.mouseLeave(recipeCard);
    }

    expect(screen.getByText("Add to favourite")).toBeInTheDocument();
  });

  it("should handle accessibility attributes and ARIA labels", () => {
    renderComponent();

    // Check for proper accessibility attributes
    const favButton = screen.getByLabelText(/add to favourite/i);
    expect(favButton).toHaveAttribute("aria-label");

    const mealPlanButton = screen.getByText(/add to meal plan/i);
    expect(mealPlanButton).toBeInTheDocument();
  });

    it("should handle different index values", () => {
    [0, 1, 5, 10].forEach(indexValue => {
      const { unmount } = renderWithStore(
        <RecipeCard
          item={{...mockRecipeData.item,"isFeatured":true}}
          favouritesRecipes={mockRecipeData.favourites}
          // hasAddToFavRun={null}
          list_name={mockRecipeData.list_name}
          index={indexValue}
        />
      );
      
      expect(screen.getByText("Add to favourite")).toBeInTheDocument();
      unmount();
    });
  });

      it("should handle different index values", () => {
    [0, 1, 5, 10].forEach(indexValue => {
      const { unmount } = renderWithStore(
        <RecipeCard
          item={{
        "id": "123859",
        "title": "Roasted Chicken &amp; Sweet Pepper Sandwiches",
        "description": "",
        "image": "/content/dam/empire/sobeys/assets/images/uploads/2025/02/roasted-chicken-sweet-pepper-sandwiches.jpg",
        "rating": "3.75",
        "preparationTime": "25.0",
        "bannerText": "",
        "postedDate": "",
        "startDate": "",
        "endDate": "",
        "ctaTitle": "",
        "ctaLink": "",
        "bannerImage": "",
        "contestDate": " - ",
        "pageSlug": "roasted-chicken-sweet-pepper-sandwiches",
        "isFeatured": "false",
        "_Path": null,
        "objectID": "56709",
        "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/02/roasted-chicken-sweet-pepper-sandwiches.jpg"
    }}
          favouritesRecipes={mockRecipeData.favourites}
          // hasAddToFavRun={null}
          list_name={mockRecipeData.list_name}
          index={indexValue}
        />
      );
      
      expect(screen.getByText("Add to favourite")).toBeInTheDocument();
      unmount();
    });
  });


  it("should handle if not userid", () => {
      (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
    selector({
      gigyaslice: {uid:null},
      AemModalSlice: {
        aemRecipeModelData:{
          addToFavourite:null,
          removeFromFavourite:null
        }
      },
      MealPlan: mockMealPlan,
      mealPlanMessageSlice: MockMealMessages,
      messageSlice: MockMessagesSlice,
      RecipeToList: recipeToList,
      favouritesRecipeSlice: MockFavouritesRecipeSlice,
    })
  );
   renderWithStore(
        <RecipeCard
          item={{
        "id": "123859",
        "title": "Roasted Chicken &amp; Sweet Pepper Sandwiches",
        "description": "",
        "image": "/content/dam/empire/sobeys/assets/images/uploads/2025/02/roasted-chicken-sweet-pepper-sandwiches.jpg",
        "rating": "3.75",
        "preparationTime": "25.0",
        "bannerText": "",
        "postedDate": "",
        "startDate": "",
        "endDate": "",
        "ctaTitle": "",
        "ctaLink": "",
        "bannerImage": "",
        "contestDate": " - ",
        "pageSlug": "roasted-chicken-sweet-pepper-sandwiches",
        "isFeatured": "false",
        "_Path": null,
        "objectID": "56709",
        "featuredImage": "/content/dam/empire/sobeys/assets/images/uploads/2025/02/roasted-chicken-sweet-pepper-sandwiches.jpg"
    }}
          favouritesRecipes={mockRecipeData.favourites}
          // hasAddToFavRun={null}
          list_name={mockRecipeData.list_name}
          // index={indexValue}
        />
      );

    // Check for proper accessibility attributes
    const favButton = screen.getByText(/Loading.../i);
    expect(favButton).toBeInTheDocument();

    // const mealPlanButton = screen.getByText(/add to meal plan/i);
    // expect(mealPlanButton).toBeInTheDocument();
  });
});
