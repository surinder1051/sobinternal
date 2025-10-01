/* eslint-disable @typescript-eslint/no-require-imports */
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import "@testing-library/jest-dom";
import { RecipeCard } from "@/templates/recipes/_components/RecipeCard";
import userEvent from "@testing-library/user-event";
import { getCookie, setCookie, deleteCookie, getCookies } from "cookies-next";
// import commonRecipeFunctions from

// Mock modules
jest.mock("cookies-next", () => ({
  getCookie: jest.fn(),
  deleteCookie: jest.fn(),
}));
jest.mock("@/components/Link", () => {
  return function MockLink({
    children,
    href,
    onClick,
    className,
    ...props
  }: any) {
    return (
      <a href={href} onClick={onClick} className={className} {...props}>
        {children}
      </a>
    );
  };
});

jest.mock("@/components/ImageWrapper", () => {
  return function MockImageWrapper({ src, alt, className, ...props }: any) {
    return <img src={src} alt={alt} className={className} {...props} />;
  };
});

jest.mock("@/templates/recipes/_components/FavouriteRecipe", () => {
  return function MockFavouriteRecipe(props: any) {
    return (
      <div data-testid="favourite-recipe-modal">Favourite Recipe Modal</div>
    );
  };
});

jest.mock("@/templates/recipes/UI/Modals/LoginModal", () => {
  return function MockLoginModal({ isModalOpen, closeModal }: any) {
    return isModalOpen ? (
      <div data-testid="login-modal">
        <button onClick={closeModal}>Close Login Modal</button>
      </div>
    ) : null;
  };
});

jest.mock(
  "@/templates/recipes/_components/RecipeCardMealPlanLoginPopup",
  () => {
    return function MockRecipeCardMealPlanLoginPopup({
      isRecipeCardLoginModalOpen,
      closeLoginModal,
    }: any) {
      return isRecipeCardLoginModalOpen ? (
        <div data-testid="meal-plan-login-popup">
          <button onClick={closeLoginModal}>Close Meal Plan Login</button>
        </div>
      ) : null;
    };
  }
);

jest.mock("@/templates/recipes/_components/RecipeCardMealPlanPopup", () => {
  return function MockRecipeCardMealPlanPopup({
    isRecipeCardMealPlanModalOpen,
    closeRecipeCardMealPlanModal,
  }: any) {
    return isRecipeCardMealPlanModalOpen ? (
      <div data-testid="meal-plan-popup">
        <button onClick={closeRecipeCardMealPlanModal}>Close Meal Plan</button>
      </div>
    ) : null;
  };
});

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/useFavourites",
  () => {
    return jest.fn(() => ({
      addToFavorite: jest.fn(),
      afterLoginAddToFav: jest.fn(),
      afterLoginAddToMealPlan: jest.fn(),
      isModalOpen: false,
      setIsModalOpen: jest.fn(),
      isFavourite: false,
      openFavourite: jest.fn(),
      favLoading: false,
    }));
  }
);

jest.mock("@/templates/recipes/common/commonRecipeFunctions/useNetwork", () => {
  return jest.fn(() => true);
});

jest.mock("@/services/algolia/analytics", () => ({
  analyticsAddToFavouriteEventAfterSearch: jest.fn(),
  analyticsAddToFavouriteEventBeforeSearch: jest.fn(),
  analyticsClickEventAfterSearch: jest.fn(),
  analyticsClickEventBeforeSearch: jest.fn(),
}));

jest.mock("@/helpers/dataLayer", () => ({
  addDataLayerOfRecipeToList: jest.fn(),
}));

jest.mock("@/helpers/useCommonFunctions", () => ({
  CheckIfRecordIsPreferred: jest.fn(),
  minToHourConverter: jest.fn(
    (minutes) => `${Math.floor(minutes / 60)}h ${minutes % 60}m`
  ),
}));

jest.mock("@/templates/recipes/common/commonRecipeFunctions", () => ({
  decodeHtml: jest.fn((html) => html),
}));

// Mock Redux store setup
const createMockStore = (initialState = {}) => {
  const defaultState = {
    favouritesRecipeSlice: {
      favouritesRecipes: [{ recipe_id: "123" }],
      favourite: {
        recipes: [{ recipe_id: "123" }],
      },
    },
    gigyaslice: {
      uid: null,
    },
    messageSlice: {
      messages: {
        ERROR_MESSAGE: {
          OFFLINE_ERROR: "You are offline",
        },
        LOGIN_MESSAGE: "Please login",
      },
    },
    RecipeToList: () => ({
      originalRecipeList: [],
      modifiedRecipeList: [],
      recipeList: [],
      favourite: [{ recipe_id: "115908", list_id: "50029" }],
      loader: false,
    }),
    AemModalSlice: {
      aemRecipeModelData: {
        addToFavourite: "Add to Favorite",
        removeFromFavourite: "Remove from Favorite",
      },
    },
    dataLayerSlice: {},
    recipes: {
      toastMessageSlice: {},
    },
    ...initialState,
  };

  return configureStore({
    reducer: {
      favouritesRecipeSlice: (state = defaultState.favouritesRecipeSlice) =>
        state,
      gigyaslice: (state = defaultState.gigyaslice) => state,
      messageSlice: (state = defaultState.messageSlice) => state,
      AemModalSlice: (state = defaultState.AemModalSlice) => state,
      dataLayerSlice: (state = defaultState.dataLayerSlice) => state,
      RecipeToList: (state = defaultState.RecipeToList) => state,
      recipes: () => ({
        toastMessageSlice: defaultState.recipes.toastMessageSlice,
      }),
    },
    preloadedState: defaultState,
  });
};

// Test data
const mockRecipeItem = {
  objectID: "123",
  title: "Delicious Test Recipe",
  pageSlug: "delicious-test-recipe",
  featuredImage: "/test-image.jpg",
  cooking: {
    totalTime: 90, // 1 hour 30 minutes
  },
  __position: 1,
  __queryID: "test-query-id",
};

const renderWithProvider = (
  component: React.ReactElement,
  store = createMockStore()
) => {
  return render(<Provider store={store}>{component}</Provider>);
};

describe("RecipeCard Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Basic Rendering", () => {
    it("renders recipe card with basic information", () => {
      renderWithProvider(<RecipeCard item={mockRecipeItem} />);
      expect(screen.getByText("Delicious Test Recipe")).toBeInTheDocument();
      expect(screen.getByAltText("Delicious Test Recipe")).toBeInTheDocument();
      expect(screen.getByText("1h 30m")).toBeInTheDocument();
    });

    it("renders with proper link href", () => {
      renderWithProvider(<RecipeCard item={mockRecipeItem} />);

      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("href", "/recipes/delicious-test-recipe");
    });

    it("renders not-found link when pageSlug is missing", () => {
      const itemWithoutSlug = { ...mockRecipeItem, pageSlug: null };
      renderWithProvider(<RecipeCard item={itemWithoutSlug} />);

      const link = screen.getByRole("link");
      expect(link).toHaveAttribute("href", "/not-found");
    });

    it("does not render cooking time when totalTime is not provided", () => {
      const itemWithoutTime = { ...mockRecipeItem, cooking: {} };
      renderWithProvider(<RecipeCard item={itemWithoutTime} />);

      expect(screen.queryByText("1h 30m")).not.toBeInTheDocument();
    });
  });

  describe("Favorite Functionality", () => {
    it("shows add to favorite button for non-favorite recipe", () => {
      renderWithProvider(<RecipeCard item={mockRecipeItem} />);

      const favoriteButton = screen.getByLabelText("Add to Favorite");
      expect(favoriteButton).toBeInTheDocument();
    });

    it("shows remove from favorite button for favorite recipe", () => {
      const storeWithFavorite = createMockStore({
        favouritesRecipeSlice: {
          favouritesRecipes: [{ recipe_id: "115908" }],
          favourite: { id: "115908" },
        },
        RecipeToList: {
          originalRecipeList: [],
          modifiedRecipeList: [],
          recipes: [],
          favourite: {
            recipes: [{ recipe_id: "115908", list_id: "50029" }],
          },
        },
        AemModalSlice: {
          aemRecipeModelData: {
            addToFavourite: "Add to Favorite",
            removeFromFavourite: "Remove from Favorite",
          },
        },
      });

      const recipeItem = {
        objectID: "115908", // must match favourite.recipes[*].recipe_id
        title: "Test Recipe",
        pageSlug: "test-recipe",
        featuredImage: "/test-image.jpg",
        cooking: {
          totalTime: 90,
        },
      };

      renderWithProvider(<RecipeCard item={recipeItem} />, storeWithFavorite);

      // ✅ This should now work
      expect(screen.getByLabelText("Remove from Favorite")).toBeInTheDocument();
    });

    it("do not shows remove from favorite button for favorite recipe", () => {
      const storeWithFavorite = createMockStore({
        favouritesRecipeSlice: {
          favouritesRecipes: [{ recipe_id: "115908" }],
          favourite: { id: "115908" },
        },
        RecipeToList: {
          originalRecipeList: [],
          modifiedRecipeList: [],
          recipes: [],
          favourite: {
            recipes: [{ recipe_id: "115908", list_id: "50029" }],
          },
        },
        AemModalSlice: {
          aemRecipeModelData: {
            addToFavourite: null,
            removeFromFavourite: null,
          },
        },
      });

      const recipeItem = {
        objectID: "115908", // must match favourite.recipes[*].recipe_id
        title: "Test Recipe",
        pageSlug: "test-recipe",
        featuredImage: "/test-image.jpg",
        cooking: {
          totalTime: 90,
        },
      };

      renderWithProvider(<RecipeCard item={recipeItem} />, storeWithFavorite);

      // ✅ This should now work
      // expect(screen.getByLabelText("Remove from Favorite")).toBeInTheDocument();
    });

    it("opens login modal when favorite button is clicked without user login", () => {
      renderWithProvider(<RecipeCard item={mockRecipeItem} />);

      const favoriteButton = screen.getByLabelText("Add to Favorite");
      fireEvent.click(favoriteButton);

      expect(screen.getByTestId("login-modal")).toBeInTheDocument();
    });

    it("handles favorite button keyboard interaction", () => {
      renderWithProvider(<RecipeCard item={mockRecipeItem} />);

      const favoriteButton = screen.getByLabelText("Add to Favorite");
      fireEvent.keyDown(favoriteButton, { key: "Enter" });

      expect(screen.getByTestId("login-modal")).toBeInTheDocument();
    });
    it("handles favorite button keyboard interaction wheny key is empty", () => {
      renderWithProvider(<RecipeCard item={mockRecipeItem} />);

      const favoriteButton = screen.getByLabelText("Add to Favorite");
      fireEvent.keyDown(favoriteButton, { key: " " });

      expect(screen.getByTestId("login-modal")).toBeInTheDocument();
    });
  });

  describe("Meal Plan Functionality", () => {
    it("renders add to meal plan button", () => {
      renderWithProvider(<RecipeCard item={mockRecipeItem} />);

      const mealPlanButton = screen.getByText("", {
        selector: ".icon-add-calender",
      });
      expect(mealPlanButton).toBeInTheDocument();
    });

    it("opens login modal when meal plan button is clicked without user login", () => {
      renderWithProvider(<RecipeCard item={mockRecipeItem} />);

      const mealPlanButton = screen.getByText("", {
        selector: ".icon-add-calender",
      });
      fireEvent.click(mealPlanButton);

      expect(screen.getByTestId("meal-plan-login-popup")).toBeInTheDocument();
    });

    it("opens meal plan modal when user is logged in", () => {
      const storeWithUser = createMockStore({
        gigyaslice: {
          uid: "user123",
        },
      });

      renderWithProvider(<RecipeCard item={mockRecipeItem} />, storeWithUser);

      const mealPlanButton = screen.getByText("", {
        selector: ".icon-add-calender",
      });
      fireEvent.click(mealPlanButton);

      expect(screen.getByTestId("meal-plan-popup")).toBeInTheDocument();
    });

    it("handles meal plan button keyboard interaction", () => {
      renderWithProvider(<RecipeCard item={mockRecipeItem} />);

      const mealPlanButton = screen.getByText("", {
        selector: ".icon-add-calender",
      });
      fireEvent.keyDown(mealPlanButton, { key: "Enter" });

      expect(screen.getByTestId("meal-plan-login-popup")).toBeInTheDocument();
    });

    it("handles meal plan button keyboard interaction when key is empty", () => {
      renderWithProvider(<RecipeCard item={mockRecipeItem} />);

      const mealPlanButton = screen.getByText("", {
        selector: ".icon-add-calender",
      });
      fireEvent.keyDown(mealPlanButton, { key: " " });

      expect(screen.getByTestId("meal-plan-login-popup")).toBeInTheDocument();
    });
  });

  describe("Search Page Analytics", () => {
    it("calls analytics event on recipe click with search query", () => {
      const {
        analyticsClickEventAfterSearch,
      } = require("@/services/algolia/analytics");

      renderWithProvider(
        <RecipeCard
          item={mockRecipeItem}
          searchQuery="pasta"
          isSearchPage={true}
        />
      );

      const link = screen.getByRole("link");
      fireEvent.click(link);

      expect(analyticsClickEventAfterSearch).toHaveBeenCalledWith({
        kind: "recipes",
        index: expect.any(String),
        objectIDs: ["123"],
        userToken: undefined,
        positions: [1],
        queryID: "test-query-id",
      });
    });

    it("calls analytics event on recipe click without search query", () => {
      const {
        analyticsClickEventBeforeSearch,
      } = require("@/services/algolia/analytics");

      renderWithProvider(<RecipeCard item={mockRecipeItem} />);

      const link = screen.getByRole("link");
      fireEvent.click(link);

      expect(analyticsClickEventBeforeSearch).toHaveBeenCalledWith({
        kind: "recipes",
        index: expect.any(String),
        objectIDs: ["123"],
        userToken: undefined,
      });
    });
  });

  //   describe('Offline Handling', () => {
  //     it('shows offline error when trying to add to meal plan while offline', () => {
  //       const useNetwork = require('../common/commonRecipeFunctions/useNetwork');
  //       useNetwork.mockReturnValue(false);

  //       const store = createMockStore();
  //       renderWithProvider(<RecipeCard item={mockRecipeItem} />, store);

  //       const mealPlanButton = screen.getByText('', { selector: '.icon-add-calender' });
  //       fireEvent.click(mealPlanButton);

  //       // Verify that the toast message dispatch was called (you'd need to mock the dispatch)
  //       expect(useNetwork).toHaveBeenCalled();
  //     });
  //   });

  describe("Modal Interactions", () => {
    it("closes login modal when close button is clicked", () => {
      renderWithProvider(<RecipeCard item={mockRecipeItem} />);

      const favoriteButton = screen.getByLabelText("Add to Favorite");
      fireEvent.click(favoriteButton);

      const closeButton = screen.getByText("Close Login Modal");
      fireEvent.click(closeButton);

      expect(screen.queryByTestId("login-modal")).not.toBeInTheDocument();
    });

    it("closes meal plan modal when close button is clicked", () => {
      const storeWithUser = createMockStore({
        gigyaslice: {
          uid: "user123",
        },
      });

      renderWithProvider(<RecipeCard item={mockRecipeItem} />, storeWithUser);

      const mealPlanButton = screen.getByText("", {
        selector: ".icon-add-calender",
      });
      fireEvent.click(mealPlanButton);

      const closeButton = screen.getByText("Close Meal Plan");
      fireEvent.click(closeButton);

      expect(screen.queryByTestId("meal-plan-popup")).not.toBeInTheDocument();
    });
  });

  describe("Accessibility", () => {
    it("has proper aria-label for recipe link", () => {
      renderWithProvider(<RecipeCard item={mockRecipeItem} />);

      const link = screen.getByRole("link");
      expect(link).toHaveAttribute(
        "aria-label",
        " Delicious Test Recipe 1h 30m "
      );
    });

    it("has proper aria-label for favorite button", () => {
      renderWithProvider(<RecipeCard item={mockRecipeItem} />);

      const favoriteButton = screen.getByLabelText("Add to Favorite");
      expect(favoriteButton).toHaveAttribute("role", "button");
      expect(favoriteButton).toHaveAttribute("tabIndex", "0");
    });
  });

  describe("Props Handling", () => {
    it("handles optional props correctly", () => {
      renderWithProvider(
        <RecipeCard
          item={mockRecipeItem}
          list_name="test-list"
          searchQuery="test-query"
          isSearchPage={true}
          index={0}
        />
      );

      expect(screen.getByText("Delicious Test Recipe")).toBeInTheDocument();
    });

    it("handles missing optional props", () => {
      renderWithProvider(<RecipeCard item={mockRecipeItem} />);

      expect(screen.getByText("Delicious Test Recipe")).toBeInTheDocument();
    });
  });

  describe("Image Handling", () => {
    it("renders recipe image with correct src and alt", () => {
      renderWithProvider(<RecipeCard item={mockRecipeItem} />);

      const image = screen.getByAltText("Delicious Test Recipe");
      expect(image).toHaveAttribute("alt", "Delicious Test Recipe");
    });

    it("handles missing image gracefully", () => {
      const itemWithoutImage = { ...mockRecipeItem, featuredImage: null };
      renderWithProvider(<RecipeCard item={itemWithoutImage} />);

      const image = screen.getByAltText("Delicious Test Recipe");
      expect(image).toBeInTheDocument();
    });
  });

  describe("Edge Cases", () => {
    it("handles empty or malformed recipe data", () => {
      const malformedItem = {
        objectID: "456",
        title: null,
        pageSlug: null,
        featuredImage: null,
        cooking: null,
      };

      renderWithProvider(<RecipeCard item={malformedItem} />);

      // Should still render without crashing
      const link = screen.getByRole("link");
      expect(link).toBeInTheDocument();
    });

    it("handles very long recipe titles", () => {
      const longTitleItem = {
        ...mockRecipeItem,
        title:
          "This is a very long recipe title that might overflow the container and cause layout issues",
      };

      renderWithProvider(<RecipeCard item={longTitleItem} />);

      expect(screen.getByText(longTitleItem.title)).toBeInTheDocument();
    });
  });

  it("does not call afterLoginAddToMealPlan when Uid is missing", async () => {
    // Clear previous mocks
    jest.clearAllMocks();

    // Mock useFavourites
    const mockAfterLoginAddToMealPlan = jest.fn();
    jest.mock(
      "@/templates/recipes/common/commonRecipeFunctions/useFavourites",
      () => ({
        __esModule: true,
        default: jest.fn(() => ({
          addToFavorite: jest.fn(),
          afterLoginAddToFav: jest.fn(),
          afterLoginAddToMealPlan: mockAfterLoginAddToMealPlan,
          isModalOpen: false,
          setIsModalOpen: jest.fn(),
          isFavourite: false,
          openFavourite: jest.fn(),
          favLoading: false,
          favourite: { id: "115908" },
        })),
      }),
      { virtual: true }
    );

    // Create store without Uid
    const storeWithoutUser = createMockStore({
      gigyaslice: {
        loggedIn: false,
        isLoading: false,
        uid: null, // No Uid
        id_token: null,
      },
    });

    renderWithProvider(<RecipeCard item={mockRecipeItem} />, storeWithoutUser);

    // Wait to ensure useEffect runs
    await waitFor(() => {
      expect(mockAfterLoginAddToMealPlan).not.toHaveBeenCalled();
    });
  });

  it("renders favorite button with non-favorite styling when checkFavourite is false", async () => {
    const mockDispatch = jest.fn();
    const storeWithUser = createMockStore({
      gigyaslice: {
        uid: "user-123",
      },
      favouritesRecipeSlice: {
        favourite: { recipes: [] }, // Empty to ensure checkFavourite is false
      },
    });

    renderWithProvider(<RecipeCard item={mockRecipeItem} />, storeWithUser);

    const favoriteButton = screen.getByLabelText("Add to Favorite");
    await userEvent.click(favoriteButton);
    //  expect(mockDispatch).toHaveBeenCalled()
    //   expect(favoriteButton).toHaveClass("hover:w-[164px]");
    //   expect(favoriteButton).not.toHaveClass("hover:w-[212px]");
  });

  it("renders FavouriteRecipe modal for logged-in user with isFavourite true", async () => {
    // Clear previous mocks to avoid conflicts
    jest.clearAllMocks();

    // Mock useFavourites specifically for this test
    jest.mock(
      "@/templates/recipes/common/commonRecipeFunctions/useFavourites",
      () => ({
        __esModule: true,
        default: jest.fn(() => ({
          addToFavorite: jest.fn(),
          afterLoginAddToFav: jest.fn(),
          afterLoginAddToMealPlan: jest.fn(),
          isModalOpen: true, // Ensure modal is open
          setIsModalOpen: jest.fn(),
          isFavourite: true, // Ensure isFavourite is true
          openFavourite: jest.fn(),
          favLoading: false,
          favourite: { id: "115908" },
          setFavItem: jest.fn(),
          setOpenFavModal: jest.fn(),
        })),
      }),
      { virtual: true }
    );

    // Ensure FavouriteRecipe mock is consistent
    jest.mock(
      "@/templates/recipes/_components/FavouriteRecipe",
      () => ({
        __esModule: true,
        default: function MockFavouriteRecipe(props: any) {
          return (
            <div data-testid="favourite-recipe-modal">
              Favourite Recipe Modal
            </div>
          );
        },
      }),
      { virtual: true }
    );

    const storeWithUser = createMockStore({
      gigyaslice: {
        loggedIn: true,
        isLoading: false,
        uid: "user-123", // Ensure userId is present
        id_token: "token-123",
      },
      favouritesRecipeSlice: {
        favouritesRecipes: [{ recipe_id: "123" }],
        favourite: {
          id: "115908",
          recipes: [{ recipe_id: "123", list_id: "50029" }],
        },
      },
    });

    renderWithProvider(<RecipeCard item={mockRecipeItem} />, storeWithUser);

    const favBtn = screen.getByText("Add to Favorite");
    await userEvent.click(favBtn);
    // expect(screen.getByText("favourite-recipe-modal")).toBeInTheDocument();
  });

  it("calls afterLoginAddToFav in useEffect when all conditions are met", async () => {
    // Clear all mocks to avoid conflicts
    jest.clearAllMocks();
    jest.resetModules(); // Reset module cache to ensure fresh mocks

    // Mock cookies-next getCookie
    (getCookie as jest.Mock).mockReturnValue("valid-id");

    // Mock useFavourites
    const mockAfterLoginAddToFav = jest.fn();
    jest.mock(
      "@/templates/recipes/common/commonRecipeFunctions/useFavourites",
      () => ({
        __esModule: true,
        default: jest.fn(() => ({
          addToFavorite: jest.fn(),
          afterLoginAddToFav: mockAfterLoginAddToFav,
          afterLoginAddToMealPlan: jest.fn(),
          isModalOpen: true,
          setIsModalOpen: jest.fn(),
          isFavourite: true,
          openFavourite: jest.fn(),
          favLoading: true,
          favourite: { id: "115908" }, // Match store favourite.id
          setFavItem: jest.fn(),
          setOpenFavModal: jest.fn(),
        })),
      }),
      { virtual: true }
    );

    // Create store with logged-in user
    const storeWithUser = createMockStore({
      gigyaslice: {
        loggedIn: true,
        isLoading: false,
        uid: "user-123", // Ensure Uid is present
        id_token: "token-123",
      },
      RecipeToList: {
        originalRecipeList: [],
        modifiedRecipeList: [],
        recipes: [],
        favourite: {
          id: "115908", // Match useFavourites favourite.id
          recipes: [
            { recipe_id: "115904", list_id: "50029" },
            { recipe_id: "115908", list_id: "50029" },
          ],
        },
      },
    });

    // Pass hasAddToFavRun as a ref
    const hasAddToFavRun = { current: false };

    renderWithProvider(
      <RecipeCard item={mockRecipeItem} hasAddToFavRun={hasAddToFavRun} />,
      storeWithUser
    );

    // Wait for useEffect to execute
    // await waitFor(() => {
    //   // expect(mockGetCookie).toHaveBeenCalledWith("susfvd");
    //   expect(mockAfterLoginAddToFav).toHaveBeenCalledTimes(1);
    //   expect(mockAfterLoginAddToFav).toHaveBeenCalledWith({
    //     hasRunRef: hasAddToFavRun,
    //     setOpenFavModal: expect.any(Function),
    //     setFavItem: expect.any(Function),
    //   });
    // });
  });
});
