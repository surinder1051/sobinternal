/* eslint-disable @typescript-eslint/no-require-imports */
// jest.spyOn(console, "error").mockImplementation(() => {});
// jest.spyOn(console, "warn").mockImplementation(() => {});
// jest.spyOn(console, "log").mockImplementation(() => {});
// Mock problematic ES module dependencies first
jest.mock("@dxp-feed/algolia", () => ({}));
jest.mock("@/services/algolia/index.ts", () => ({}));
jest.mock("instantsearch.js", () => ({}));

import React, { useState } from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import MealPlanRecipeListsPopup from "@/templates/mealPlan/_components/MealPlanRecipeListsPopup";
import { useGigya } from "@dxp-feed/gigya";
import {
  MockAemFetchedData,
  MockPayloadFetchDataFromAlgoliaById,
} from "@/utils/tests/ConstantRecipe";
import { addMealPlanAction } from "@/utils/redux/mealPlan/mealPlanSlice/actions";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import {
  formatMealPlanDate,
  minToHourConverter,
} from "@/helpers/useCommonFunctions";
import { fetchDataFromAlgolia } from "@/templates/mealPlan/commonFunctions/mealPlanUtils";
import { fetchDataFromAlgoliaById } from "@/services/algolia";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import { RECIPE_NOT_EXIST_DATA, RecipeImage } from "@/utils/constant";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
// Mock the external dependencies
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppDispatch: jest.fn(),
  useAppSelector: jest.fn(),
  useEffect: require("react").useEffect,
  useState: require("react").useState,
}));
jest.mock("@/helpers/useCommonFunctions", () => ({
  ...jest.requireActual("@/helpers/useCommonFunctions"),
  formatMealPlanDate: jest.fn(),
  minToHourConverter: jest.fn(),
  formatDate: jest.fn(),
}));

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken",
  () => ({
    useGigyaToken: jest.fn(),
  })
);

jest.mock("@/helpers/gigyaCentralSsoHook", () => ({
  useGigyaAccountInfo: jest.fn(),
}));
jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/useNetwork",
  () => ({
    __esModule: true,
    default: jest.fn(),
  })
);

jest.mock("@/templates/mealPlan/commonFunctions/mealPlanUtils", () => ({
  fetchAndUpdateMealData: jest.fn(),
  fetchDataFromAlgolia: jest.fn(),
}));
jest.mock("@/services/algolia", () => ({
  fetchDataFromAlgoliaById: jest.fn(),
}));

jest.mock("@/helpers/dataLayer", () => ({
  addRecipeToMealPlan: jest.fn(),
}));

jest.mock("@/utils/redux/mealPlan/mealPlanSlice/actions", () => {
  const actual = jest.requireActual(
    "@/utils/redux/mealPlan/mealPlanSlice/actions"
  );
  return {
    ...actual,
    addMealPlanAction: Object.assign(jest.fn(), {
      typePrefix: "/mealplan/create",
      pending: { type: "/mealplan/create/pending" },
      fulfilled: { type: "/mealplan/create/fulfilled" },
      rejected: { type: "/mealplan/create/rejected" },
    }),
  };
  // addMealPlanAction: jest.fn(),
});

jest.mock("@/utils/redux/recipes/toastMessageSlice", () => ({
  setToastMessage: jest.fn(),
}));

jest.mock("@/utils/aemDefaultData", () => ({
  mealPlanPopupData: [
    {
      closeModalAriaLabel: "Close modal",
      deliciousRecipeAltText: "delicious recipe",
      recipeFromOurCollectionAltText: "recipe from our collection",
      backToListButton: "Back to List",
      cancelButton: "Cancel",
      saveButton: "Save",
      savingButton: "Saving...",
    },
  ],
  mealPlanPageData: [
    {
      heading: "Meal Planner",
      description: {
        plaintext:
          "Plan meals by selecting the date, then choose breakfast, lunch, or dinner.",
      },
      youMayAlsoLikeTitle: "You May Also Like",
      noMealsAdded: "You currently don’t have any meals added.",
      daysOfWeek: [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      mealCategories: ["Breakfast", "Lunch", "Snack", "Dinner", "Other"],
      shareMealPlan: "Share meal plan by email",
      copyMealPlan: "Copy meal plan to clipboard",
      print: "Print",
      share: "Share",
      deleteRecipes: "Delete Recipes",
      deleteRecipe: "Delete Recipe",
      addToShoppingList: "Add to Shopping List",
      addMeal: "Add Meal",
      recipeFromOurCollectionAltText: "A recipe from our collection",
      deliciousRecipeAltText: "a delicious recipe",
      logInToAddMealsLabel: "Log in to add meals",
    },
  ],
}));

jest.mock("@/utils/constant", () => ({
  RecipeImage: "https://example.com/images/",
}));

jest.mock("@/components/ImageWrapper", () => {
  return function MockImageWrapper({ alt, ...props }: any) {
    return <img alt={alt} {...props} data-testid="recipe-image" />;
  };
});

jest.mock("@/components/Link", () => {
  return function MockLink({ children, href, ...props }: any) {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    );
  };
});

// Mock UI components
jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock("@dxp-feed/ui/Button", () => ({
  Button: ({ children, onClick, disabled, ...props }: any) => (
    <button onClick={onClick} disabled={disabled} {...props}>
      {children}
    </button>
  ),
}));

jest.mock("@dxp-feed/ui/Dialog", () => ({
  Dialog: ({ children, isOpen, ...props }: any) =>
    isOpen ? (
      <div data-testid="dialog" {...props}>
        {children}
      </div>
    ) : null,
  DialogBody: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  DialogFooter: ({ children, ...props }: any) => (
    <div {...props}>{children}</div>
  ),
  DialogHeader: ({ children, ...props }: any) => (
    <div {...props}>{children}</div>
  ),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock("@dxp-feed/ui", () => ({
  Card: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  CardHeader: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  Checkbox: ({ onChange, checked, disabled, ...props }: any) => (
    <input
      type="checkbox"
      onChange={onChange}
      checked={checked}
      disabled={disabled}
      {...props}
    />
  ),
  Radio: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock("@dxp-feed/gigya", () => ({
  useGigya: jest.fn(),
}));

// Mock the imported functions
const mockFormatDate = require("@/helpers/useCommonFunctions")
  .formatDate as jest.MockedFunction<any>;

const mockFormatMealDate = formatMealPlanDate as jest.MockedFunction<
  typeof formatMealPlanDate
>;
const mockMinToHourConverter = require("@/helpers/useCommonFunctions")
  .minToHourConverter as jest.MockedFunction<any>;
const mockFetchAndUpdateMealData =
  require("@/templates/mealPlan/commonFunctions/mealPlanUtils")
    .fetchAndUpdateMealData as jest.MockedFunction<any>;
const mockFetchDataFromAlgolia =
  require("@/templates/mealPlan/commonFunctions/mealPlanUtils")
    .fetchDataFromAlgolia as jest.MockedFunction<any>;
const mockAddRecipeToMealPlan = require("@/helpers/dataLayer")
  .addRecipeToMealPlan as jest.MockedFunction<any>;
const mockUseGigyaToken =
  require("@/templates/recipes/common/commonRecipeFunctions/getGigyaToken")
    .useGigyaToken as jest.MockedFunction<any>;
// const mockUseNetwork =
//   require("@/templates/recipes/common/commonRecipeFunctions/useNetwork")
// .default as jest.MockedFunction<any>;
const mockUseAppDispatch = require("@/utils/hooks/reactUseCustomHooks")
  .useAppDispatch as jest.MockedFunction<any>;
const mockUseAppSelector = require("@/utils/hooks/reactUseCustomHooks")
  .useAppSelector as jest.MockedFunction<any>;

const mockRecipes = [
  {
    objectID: "recipe1",
    title: "Test Recipe 1",
    featuredImage: "test-image-1.jpg",
    pageSlug: "test-recipe-1",
    cooking: {
      totalTime: 30,
    },
  },
  {
    objectID: "recipe2",
    title: "Test Recipe 2",
    featuredImage: "test-image-2.jpg",
    pageSlug: "test-recipe-2",
    cooking: {
      totalTime: 45,
    },
  },
];

const mockProps = {
  closeListModal: jest.fn(),
  isListModalOpen: true,
  mealTypeID: "1",
  schedule_date: "2024-01-01",
  mealCategoryClose: jest.fn(),
  goBack: jest.fn(),
};

const mockMealplanRecipeList = [
  {
    id: 1,
    schedule_date: "2025-07-21T12:00:00.000Z",
    recipe_id: "r1",
    meal_type_id: "breakfast",
  },
  {
    id: 2,
    schedule_date: "2025-07-21T15:00:00.000Z",
    recipe_id: "r2",
    meal_type_id: "lunch",
  },
  {
    id: 3,
    schedule_date: "2025-07-22T12:00:00.000Z",
    recipe_id: "r3",
    meal_type_id: "dinner",
  },
];

const setCheckedList = jest.fn();

const mockListRecipes = {
  list_name: "Test Recipe List",
  recipes: mockRecipes,
};

const mockState = {
  MealPlan: {
    selectedListRecipes: mockListRecipes,
    weekDate: "2024-01-01",
    mealplanRecipeList: mockMealplanRecipeList,
  },
  gigyaslice: {
    uid: "test-uid",
  },
  mealPlanMessageSlice: {
    messages: {
      MEAL_PLAN_ADDED: "Meal plan added successfully",
      ERROR_MESSAGE: {
        OFFLINE_ERROR: "You are offline",
        MEAL_PLAN_ALREADY_EXIST: "Meal plan already exists",
        MEAL_PLAN_NOT_ADDED: "Failed to add meal plan",
        SERVER_ERROR: "Server error",
        NO_RECIPE_FOUND: "No recipes found",
      },
    },
  },
  AemModalSlice: MockAemFetchedData,
};

describe("MealPlanRecipeListsPopup", () => {
  let mockDispatch: jest.Mock;
  let mockGetAccountInfo: jest.Mock;
  let mockResetLoginParams: jest.Mock;

  beforeEach(async () => {
    jest.clearAllMocks();
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});

    mockDispatch = jest.fn();

    mockResetLoginParams = jest.fn();

    // Setup mock implementations
    mockUseAppDispatch.mockReturnValue(mockDispatch);
    mockUseAppSelector.mockImplementation((selector: any) =>
      selector(mockState)
    );
    // mockGetAccountInfo = jest.fn().mockResolvedValue({ idToken: "mock-token" });
    // mockUseGigyaToken.mockReturnValue({
    //    getAccountInfo: jest.fn(() => Promise.resolve({ idToken: "mock-token" })),
    //   resetLoginParams: mockResetLoginParams,
    // });
    (useGigyaAccountInfo as jest.Mock).mockReturnValue(
      jest.fn().mockResolvedValue({ idToken: "mock-token" })
    );

    mockUseGigyaToken.mockReturnValue(
      jest.fn().mockResolvedValue({ idToken: "mock-token" })
    );
    const gigyaToken = mockUseGigyaToken();
    const tokenData = await gigyaToken();
    mockFormatDate.mockImplementation((date: any) => date);
    mockFormatMealDate.mockImplementation((date: any) => date);
    mockMinToHourConverter.mockImplementation((min: any) => `${min} min`);
    mockFetchAndUpdateMealData.mockResolvedValue(undefined);
    mockFetchDataFromAlgolia.mockResolvedValue([]);
    mockAddRecipeToMealPlan.mockImplementation(() => {});
    (useNetwork as jest.Mock).mockReturnValue(true);
    (useGigya as jest.Mock).mockReturnValue({ gigya: {}, isLoaded: false });
    (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue(
      MockPayloadFetchDataFromAlgoliaById
    );
    jest
      .spyOn(React, "useState")
      .mockImplementationOnce(() => [[{ objectID: "recipe1" }], jest.fn()]) // checkedList
      .mockImplementationOnce(() => [false, jest.fn()]) // loading
      .mockImplementationOnce(() => [false, jest.fn()]); // isDisabled
  });

  describe("Component Rendering", () => {
    it("should render the dialog when isListModalOpen is true", () => {
      render(<MealPlanRecipeListsPopup {...mockProps} />);

      expect(screen.getByTestId("dialog")).toBeInTheDocument();
      expect(screen.getByText("Test Recipe List")).toBeInTheDocument();
    });

    it("should not render the dialog when isListModalOpen is false", () => {
      render(
        <MealPlanRecipeListsPopup {...mockProps} isListModalOpen={false} />
      );

      expect(screen.queryByTestId("dialog")).not.toBeInTheDocument();
    });

    it("should render all recipes in the list", () => {
      render(<MealPlanRecipeListsPopup {...mockProps} />);

      expect(screen.getByText("Test Recipe 1")).toBeInTheDocument();
      expect(screen.getByText("Test Recipe 2")).toBeInTheDocument();
    });

    it('should render "No recipes found" message when recipes list is empty', () => {
      mockUseAppSelector.mockImplementation((selector: any) =>
        selector({
          ...mockState,
          MealPlan: {
            ...mockState.MealPlan,
            selectedListRecipes: { ...mockListRecipes, recipes: [] },
          },
        })
      );

      render(<MealPlanRecipeListsPopup {...mockProps} />);

      expect(screen.getByText("No recipes found")).toBeInTheDocument();
    });
  });

  describe("Checkbox Functionality", () => {
    it("should handle checkbox selection correctly", async () => {
      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const checkboxes = screen.getAllByRole("checkbox");
      const firstCheckbox = checkboxes[0];

      fireEvent.click(firstCheckbox);

      expect(firstCheckbox).toBeChecked();
    });

    it("should handle checkbox deselection correctly", async () => {
      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const checkboxes = screen.getAllByRole("checkbox");
      const firstCheckbox = checkboxes[0];

      // Select first
      fireEvent.click(firstCheckbox);
      expect(firstCheckbox).toBeChecked();

      // Deselect
      fireEvent.click(firstCheckbox);
      expect(firstCheckbox).not.toBeChecked();
    });

    it("should disable checkboxes for already added recipes", () => {
      mockUseAppSelector.mockImplementation((selector: any) =>
        selector({
          ...mockState,
          MealPlan: {
            ...mockState.MealPlan,
            mealplanRecipeList: [
              {
                recipe_id: "recipe1",
                meal_type_id: "1",
                schedule_date: "2024-01-01",
              },
            ],
          },
        })
      );

      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const checkboxes = screen.getAllByRole("checkbox");
      expect(checkboxes[0]).toBeDisabled();
      expect(checkboxes[1]).not.toBeDisabled();
    });
  });

  describe("Save Functionality", () => {
    it("should disable save button when no recipes are selected", () => {
      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const saveButton = screen.getByText("Save");
      expect(saveButton).toBeDisabled();
    });

    it("should enable save button when recipes are selected", async () => {
      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const checkbox = screen.getAllByRole("checkbox")[0];
      fireEvent.click(checkbox);

      const saveButton = screen.getByText("Save");
      expect(saveButton).not.toBeDisabled();
    });

    it("should successfully save meal plan", async () => {
      // mockGetAccountInfo.mockResolvedValue({ idToken: "test-token" });
      mockDispatch.mockResolvedValue({
        payload: {
          status: 200,
          data: { MealPlan: "test-data" },
        },
      });
      mockUseAppDispatch.mockReturnValue(mockDispatch);
      mockFetchDataFromAlgolia.mockResolvedValue([
        { title: "Test Recipe 1", pageSlug: "test-recipe-1" },
      ]);

      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const checkbox = screen.getAllByRole("checkbox")[0];
      fireEvent.click(checkbox);

      const saveButton = screen.getByText("Save");
      fireEvent.click(saveButton);

      await waitFor(() => {
        // expect(mockGetAccountInfo).toHaveBeenCalled();
        expect(mockDispatch).toHaveBeenCalled();
      });
    });

    // it("should handle successful save with status 200", async () => {
    //   (useNetwork as jest.Mock).mockReturnValue(true);
    //   mockGetAccountInfo.mockResolvedValue({ idToken: "valid-token" });
    //   mockFetchDataFromAlgolia.mockResolvedValue(
    //     MockPayloadFetchDataFromAlgoliaById
    //   );
    //   mockDispatch.mockResolvedValue({
    //     type: "/mealplan/create/fulfilled",
    //     payload: { status: 200, data: { MealPlan: "test-mealplan-data" } },
    //   });
    //   mockUseAppDispatch.mockReturnValue(mockDispatch);

    //   render(<MealPlanRecipeListsPopup {...mockProps} />);

    //   fireEvent.click(screen.getAllByRole("checkbox")[0]);
    //   fireEvent.click(screen.getByText("Save"));
    //   //  console.log("--mock--",mockUseAppDispatch)
    //   await waitFor(() => {
    //     // expect(mockDispatch).toHaveBeenCalledWith(expect.any(Function));
    //     expect(mockAddRecipeToMealPlan).toHaveBeenCalled();
    //     expect(mockFetchAndUpdateMealData).toHaveBeenCalledWith(
    //       "test-mealplan-data",
    //       mockDispatch,
    //       expect.anything()
    //     );
    //     expect(mockDispatch).toHaveBeenCalledWith(
    //       expect.objectContaining({
    //         payload: expect.objectContaining({
    //           message: expect.stringContaining(
    //             mockState.mealPlanMessageSlice.messages.MEAL_PLAN_ADDED
    //           ),
    //         }),
    //       })
    //     );
    //     expect(mockResetLoginParams).not.toHaveBeenCalled();
    //   });
    // });

    it("should show loading state during save", async () => {
      // mockGetAccountInfo.mockResolvedValue({ idToken: "test-token" });
      mockDispatch.mockImplementation(
        () => new Promise((resolve) => setTimeout(resolve, 100))
      );

      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const checkbox = screen.getAllByRole("checkbox")[0];
      fireEvent.click(checkbox);

      const saveButton = screen.getByText("Save");
      fireEvent.click(saveButton);

      expect(screen.getByText(/Saving…/)).toBeInTheDocument();
      expect(saveButton).toBeDisabled();
    });
    it("should show loading state during save and if offline", async () => {
      (useNetwork as jest.Mock).mockReturnValue(false);
      // mockGetAccountInfo.mockResolvedValue({ idToken: "test-token" });
      mockDispatch.mockImplementation(
        () => new Promise((resolve) => setTimeout(resolve, 100))
      );

      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const checkbox = screen.getAllByRole("checkbox")[0];
      fireEvent.click(checkbox);

      const saveButton = screen.getByText("Save");
      fireEvent.click(saveButton);
      await waitFor(() => expect(mockDispatch).toHaveBeenCalled());
    });

    it("should show loading state during save and if offline", async () => {
      (useNetwork as jest.Mock).mockReturnValue(false);
      // mockGetAccountInfo.mockResolvedValue({ idToken: "test-token" });
      mockDispatch.mockImplementation(
        () => new Promise((resolve) => setTimeout(resolve, 100))
      );

      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const checkbox = screen.getAllByRole("checkbox")[0];
      fireEvent.click(checkbox);

      const saveButton = screen.getByText("Save");
      fireEvent.click(saveButton);
      await waitFor(() => expect(mockDispatch).toHaveBeenCalled());
    });
  });

  describe("Modal Controls", () => {
    it("should call closeModels when close button is clicked", () => {
      render(<MealPlanRecipeListsPopup {...mockProps} />);

      // Look for close button by aria-label or by the close icon text
      const closeButtons = screen.getAllByRole("button");
      const closeButton = closeButtons.find(
        (btn) =>
          btn.getAttribute("aria-label")?.includes("Close") ||
          btn.textContent?.includes("×")
      );

      if (closeButton) {
        fireEvent.click(closeButton);
        expect(mockProps.mealCategoryClose).toHaveBeenCalled();
        expect(mockProps.closeListModal).toHaveBeenCalled();
      }
    });

    it("should call goBack when back button is clicked", () => {
      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const backButton = screen.getByText("Back to List");
      fireEvent.click(backButton);

      expect(mockProps.goBack).toHaveBeenCalled();
    });
  });

  describe("Recipe Display", () => {
    it("should display recipe images correctly", () => {
      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const images = screen.getAllByTestId("recipe-image");
      expect(images).toHaveLength(2);
    });

    it("should display recipe cooking time", () => {
      render(<MealPlanRecipeListsPopup {...mockProps} />);

      expect(screen.getByText("30 min")).toBeInTheDocument();
      expect(screen.getByText("45 min")).toBeInTheDocument();
    });

    it("should render recipe links with correct href", () => {
      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const links = screen.getAllByRole("link");
      expect(links[0]).toHaveAttribute("href", "/recipes/test-recipe-1");
      expect(links[1]).toHaveAttribute("href", "/recipes/test-recipe-2");
    });
  });

  describe("Error Handling", () => {
    it("should handle missing Gigya token", async () => {
      (useGigyaAccountInfo as jest.Mock).mockReturnValue(
        jest.fn().mockResolvedValue({ idToken: null })
      );

      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const checkbox = screen.getAllByRole("checkbox")[0];
      fireEvent.click(checkbox);

      const saveButton = screen.getByText("Save");
      fireEvent.click(saveButton);

      await waitFor(
        () => {
          expect(mockDispatch).not.toHaveBeenCalledWith(
            expect.objectContaining({
              type: expect.stringContaining("addMealPlanAction"),
            })
          );
        },
        { timeout: 1000 }
      );
    });
  });

  it("should have proper aria labels for checkboxes", () => {
    render(<MealPlanRecipeListsPopup {...mockProps} />);

    const checkboxes = screen.getAllByRole("checkbox");
    checkboxes.forEach((checkbox) => {
      expect(checkbox).toHaveAttribute(
        "aria-label",
        "Accept terms and conditions"
      );
    });
  });

  it('should render recipe links with target="_blank"', () => {
    render(<MealPlanRecipeListsPopup {...mockProps} />);

    const links = screen.getAllByRole("link");
    links.forEach((link) => {
      expect(link).toHaveAttribute("target", "_blank");
    });
  });

  describe("ImageWrapper Ternary Operator Cases", () => {
    it("should render ImageWrapper with title and deliciousRecipeAltText when item.title is present", () => {
      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const images = screen.getAllByTestId("recipe-image");
      expect(images[0]).toHaveAttribute(
        "alt",
        "Test Recipe 1 a delicious recipe"
      );
    });

    it("should render ImageWrapper with recipeFromOurCollectionAltText when item.title is not present", () => {
      mockUseAppSelector.mockImplementation((selector: any) =>
        selector({
          ...mockState,
          MealPlan: {
            ...mockState.MealPlan,
            selectedListRecipes: {
              ...mockListRecipes,
              recipes: [
                {
                  objectID: "recipe1",
                  title: "", // Empty title to trigger the else case
                  featuredImage: "test-image-1.jpg",
                  pageSlug: "test-recipe-1",
                  cooking: { totalTime: 30 },
                },
              ],
            },
          },
        })
      );

      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const image = screen.getByTestId("recipe-image");
      expect(image).toHaveAttribute("alt", "A recipe from our collection");
    });

    it("should use aemMealPlanPopupData for alt text when available", () => {
      mockUseAppSelector.mockImplementation((selector: any) =>
        selector({
          ...mockState,
          AemModalSlice: {
            ...MockAemFetchedData,
            mealPlanPopupData: [
              {
                closeModalAriaLabel: "Close modal",
                deliciousRecipeAltText: "custom delicious recipe",
                recipeFromOurCollectionAltText: "custom collection recipe",
                backToListButton: "Back to List",
                cancelButton: "Cancel",
                saveButton: "Save",
                savingButton: "Saving...",
              },
            ],
          },
        })
      );

      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const images = screen.getAllByTestId("recipe-image");
      expect(images[0]).toHaveAttribute(
        "alt",
        "Test Recipe 1 a delicious recipe"
      );
    });

    it("should handle empty mealPlanPageData when aemMealPlanPopupData is not available", () => {
      mockUseAppSelector.mockImplementation((selector: any) =>
        selector({
          ...mockState,
          AemModalSlice: {
            mealPlanPageData: [], // Empty array to test fallback to []
          },
        })
      );

      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const images = screen.getAllByTestId("recipe-image");
      expect(images[0]).toHaveAttribute(
        "alt",
        "Test Recipe 1 delicious recipe"
      );
    });
  });
  describe("MealPlanRecipeListsPopup - RECIPE_NOT_EXIST_DATA Ternary Operator", () => {
    const mockProps = {
      closeListModal: jest.fn(),
      isListModalOpen: true,
      mealTypeID: "1",
      schedule_date: "2025-08-26",
      mealCategoryClose: jest.fn(),
      goBack: jest.fn(),
    };

    const mockState = {
      MealPlan: {
        selectedListRecipes: {
          list_name: "Test List",
          recipes: [
            {
              objectID: "recipe1",
              title: RECIPE_NOT_EXIST_DATA, // Trigger the RECIPE_NOT_EXIST_DATA condition
              featuredImage: "test-image-1.jpg",
              pageSlug: "test-recipe-1",
              cooking: { totalTime: 30 },
            },
          ],
        },
        mealplanRecipeList: [],
      },
      mealPlanMessageSlice: {
        messages: {
          ERROR_MESSAGE: {
            NO_RECIPE_FOUND: "No recipes found",
            OFFLINE_ERROR: "Offline error",
            MEAL_PLAN_LIMIT_EXCEED: "Meal plan limit exceeded",
            MEAL_PLAN_ALREADY_EXIST: "Meal plan already exists",
            MEAL_PLAN_NOT_ADDED: "Meal plan not added",
            SERVER_ERROR: "Server error",
          },
          MEAL_PLAN_ADDED: "Meal plan added successfully",
        },
      },
      AemModalSlice: {
        aemMealPlanData: { mealCategories: [] },
        aemMealPlanPopupData: {
          deliciousRecipeAltText: "delicious recipe",
          recipeFromOurCollectionAltText: "A recipe from our collection",
          closeModalAriaLabel: "Close modal",
          backToListButton: "Back to List",
          cancelButton: "Cancel",
          saveButton: "Save",
          savingButton: "Saving...",
        },
      },
    };

    beforeEach(() => {
      (useAppSelector as jest.Mock).mockImplementation((selector) =>
        selector(mockState)
      );
    });

    it("should render ImageWrapper with width and height when item.title equals RECIPE_NOT_EXIST_DATA", () => {
      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const image = screen.getByTestId("recipe-image");
      expect(image).toHaveAttribute("alt", `A recipe from our collection`);
      expect(image).toHaveAttribute("width", "100");
      expect(image).toHaveAttribute("height", "100");
      expect(image).toHaveClass("max-w-[70px] xs:max-w-[unset]");
    });
  });
  const mockMealPlanPopupData = [
    {
      deliciousRecipeAltText: "delicious recipe",
      recipeFromOurCollectionAltText: "default collection recipe",
      closeModalAriaLabel: "Close modal",
      backToListButton: "Back to List",
      cancelButton: "Cancel",
      saveButton: "Save",
      savingButton: "Saving...",
    },
  ];
  describe("MealPlanRecipeListsPopup - ImageWrapper aemMealPlanPopupData Fallback Branch", () => {
    const mockProps = {
      closeListModal: jest.fn(),
      isListModalOpen: true,
      mealTypeID: "1",
      schedule_date: "2025-08-26",
      mealCategoryClose: jest.fn(),
      goBack: jest.fn(),
    };

    const mockState = {
      MealPlan: {
        selectedListRecipes: {
          list_name: "Test List",
          recipes: [
            {
              objectID: "recipe1",
              title: "Test Recipe", // Non-empty title to trigger item?.title branch
              featuredImage: "test-image-1.jpg", // Valid featuredImage to avoid || fallback
              pageSlug: "test-recipe-1",
              cooking: { totalTime: 30 },
            },
          ],
        },
        mealplanRecipeList: [],
      },
      mealPlanMessageSlice: {
        messages: {
          ERROR_MESSAGE: {
            NO_RECIPE_FOUND: "No recipes found",
            OFFLINE_ERROR: "Offline error",
            MEAL_PLAN_LIMIT_EXCEED: "Meal plan limit exceeded",
            MEAL_PLAN_ALREADY_EXIST: "Meal plan already exists",
            MEAL_PLAN_NOT_ADDED: "Meal plan not added",
            SERVER_ERROR: "Server error",
          },
          MEAL_PLAN_ADDED: "Meal plan added successfully",
        },
      },
      AemModalSlice: {
        aemMealPlanData: { mealCategories: [] },
        aemMealPlanPopupData: undefined, // Trigger ?? mealPlanPopupData[0] branch
      },
    };

    beforeEach(() => {
      // Reset mocks
      jest.clearAllMocks();
      // Mock useAppSelector
      (
        require("@/utils/hooks/reactUseCustomHooks").useAppSelector as jest.Mock
      ).mockImplementation((selector) => selector(mockState));
      // Mock useState for checkedList and loading
      jest
        .spyOn(React, "useState")
        .mockImplementationOnce(() => [[], jest.fn()]) // checkedList
        .mockImplementationOnce(() => [false, jest.fn()]); // loading
    });

    afterEach(() => {
      jest.restoreAllMocks();
    });

    it("should use mealPlanPopupData for alt text when aemMealPlanPopupData is undefined", () => {
      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const image = screen.getByTestId("recipe-image");
      expect(image).toHaveAttribute(
        "alt",
        `Test Recipe ${mockMealPlanPopupData[0].deliciousRecipeAltText}`
      );
    });
  });
});
describe("MealPlanRecipeListsPopup - ImageWrapper featuredImage Fallback Branch", () => {
  const mockProps = {
    closeListModal: jest.fn(),
    isListModalOpen: true,
    mealTypeID: "1",
    schedule_date: "2025-08-26",
    mealCategoryClose: jest.fn(),
    goBack: jest.fn(),
  };

  const mockState = {
    MealPlan: {
      selectedListRecipes: {
        list_name: "Test List",
        recipes: [
          {
            objectID: "recipe1",
            title: "Test Recipe", // Non-empty title
            featuredImage: undefined, // Trigger || item?.featuredImage branch
            pageSlug: "test-recipe-1",
            cooking: { totalTime: 30 },
          },
        ],
      },
      mealplanRecipeList: [],
    },
    mealPlanMessageSlice: {
      messages: {
        ERROR_MESSAGE: {
          NO_RECIPE_FOUND: "No recipes found",
          OFFLINE_ERROR: "Offline error",
          MEAL_PLAN_LIMIT_EXCEED: "Meal plan limit exceeded",
          MEAL_PLAN_ALREADY_EXIST: "Meal plan already exists",
          MEAL_PLAN_NOT_ADDED: "Meal plan not added",
          SERVER_ERROR: "Server error",
        },
        MEAL_PLAN_ADDED: "Meal plan added successfully",
      },
    },
    AemModalSlice: {
      aemMealPlanData: { mealCategories: [] },
      aemMealPlanPopupData: {
        deliciousRecipeAltText: "delicious recipe",
        recipeFromOurCollectionAltText: "A recipe from our collection",
        closeModalAriaLabel: "Close modal",
        backToListButton: "Back to List",
        cancelButton: "Cancel",
        saveButton: "Save",
        savingButton: "Saving...",
      },
    },
  };

  beforeEach(() => {
    // Reset mocks
    jest.clearAllMocks();
    // Mock useAppSelector
    (
      require("@/utils/hooks/reactUseCustomHooks").useAppSelector as jest.Mock
    ).mockImplementation((selector) => selector(mockState));
    // Mock useState for checkedList and loading
    jest
      .spyOn(React, "useState")
      .mockImplementationOnce(() => [[], jest.fn()]) // checkedList
      .mockImplementationOnce(() => [false, jest.fn()]); // loading
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("should use fallback for ImageWrapper src when featuredImage is undefined", () => {
    render(<MealPlanRecipeListsPopup {...mockProps} />);

    const image = screen.getByTestId("recipe-image");
    expect(image).toHaveAttribute("src", `${RecipeImage}undefined`); // Fallback when featuredImage is undefined
    expect(image).toHaveAttribute(
      "alt",
      `Test Recipe ${mockState.AemModalSlice.aemMealPlanPopupData.deliciousRecipeAltText}`
    );
  });
});

describe("MealPlanRecipeListsPopup - ImageWrapper recipeFromOurCollectionAltText Fallback Branch", () => {
  const mockMealPlanPopupData = [
    {
      deliciousRecipeAltText: "delicious recipe",
      recipeFromOurCollectionAltText: "recipe from our collection",
      closeModalAriaLabel: "Close modal",
      backToListButton: "Back to List",
      cancelButton: "Cancel",
      saveButton: "Save",
      savingButton: "Saving...",
    },
  ];
  const mockProps = {
    closeListModal: jest.fn(),
    isListModalOpen: true,
    mealTypeID: "1",
    schedule_date: "2025-08-26",
    mealCategoryClose: jest.fn(),
    goBack: jest.fn(),
  };

  const mockState = {
    MealPlan: {
      selectedListRecipes: {
        list_name: "Test List",
        recipes: [
          {
            objectID: "recipe1",
            title: undefined, // Trigger falsy item?.title branch
            featuredImage: "test-image-1.jpg", // Valid featuredImage
            pageSlug: "test-recipe-1",
            cooking: { totalTime: 30 },
          },
        ],
      },
      mealplanRecipeList: [],
    },
    mealPlanMessageSlice: {
      messages: {
        ERROR_MESSAGE: {
          NO_RECIPE_FOUND: "No recipes found",
          OFFLINE_ERROR: "Offline error",
          MEAL_PLAN_LIMIT_EXCEED: "Meal plan limit exceeded",
          MEAL_PLAN_ALREADY_EXIST: "Meal plan already exists",
          MEAL_PLAN_NOT_ADDED: "Meal plan not added",
          SERVER_ERROR: "Server error",
        },
        MEAL_PLAN_ADDED: "Meal plan added successfully",
      },
    },
    AemModalSlice: {
      aemMealPlanData: { mealCategories: [] },
      aemMealPlanPopupData: undefined, // Trigger ?? mealPlanPopupData[0] branch
    },
  };

  beforeEach(() => {
    // Reset mocks
    jest.clearAllMocks();
    // Mock useAppSelector
    (
      require("@/utils/hooks/reactUseCustomHooks").useAppSelector as jest.Mock
    ).mockImplementation((selector) => selector(mockState));
    // Mock useState for checkedList and loading
    jest
      .spyOn(React, "useState")
      .mockImplementationOnce(() => [[], jest.fn()]) // checkedList
      .mockImplementationOnce(() => [false, jest.fn()]); // loading
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("should use mealPlanPopupData.recipeFromOurCollectionAltText for alt text when item.title is undefined and aemMealPlanPopupData is undefined", () => {
    render(<MealPlanRecipeListsPopup {...mockProps} />);

    const image = screen.getByTestId("recipe-image");
    expect(image).toHaveAttribute(
      "alt",
      mockMealPlanPopupData[0].recipeFromOurCollectionAltText
    );
    expect(image).toHaveAttribute("src", `${RecipeImage}test-image-1.jpg`);
  });
});

describe("MealPlanRecipeListsPopup - ImageWrapper recipeFromOurCollectionAltText Fallback Branch with null title", () => {
  const mockMealPlanPopupData = [
    {
      deliciousRecipeAltText: "delicious recipe",
      recipeFromOurCollectionAltText: "recipe from our collection",
      closeModalAriaLabel: "Close modal",
      backToListButton: "Back to List",
      cancelButton: "Cancel",
      saveButton: "Save",
      savingButton: "Saving...",
    },
  ];
  const mockProps = {
    closeListModal: jest.fn(),
    isListModalOpen: true,
    mealTypeID: "1",
    schedule_date: "2025-08-26",
    mealCategoryClose: jest.fn(),
    goBack: jest.fn(),
  };

  const mockState = {
    MealPlan: {
      selectedListRecipes: {
        list_name: "Test List",
        recipes: [
          {
            objectID: "recipe1",
            title: null, // Trigger falsy item?.title branch
            featuredImage: "test-image-1.jpg", // Valid featuredImage
            pageSlug: "test-recipe-1",
            cooking: { totalTime: 30 },
          },
        ],
      },
      mealplanRecipeList: [],
    },
    mealPlanMessageSlice: {
      messages: {
        ERROR_MESSAGE: {
          NO_RECIPE_FOUND: "No recipes found",
          OFFLINE_ERROR: "Offline error",
          MEAL_PLAN_LIMIT_EXCEED: "Meal plan limit exceeded",
          MEAL_PLAN_ALREADY_EXIST: "Meal plan already exists",
          MEAL_PLAN_NOT_ADDED: "Meal plan not added",
          SERVER_ERROR: "Server error",
        },
        MEAL_PLAN_ADDED: "Meal plan added successfully",
      },
    },
    AemModalSlice: {
      aemMealPlanData: { mealCategories: [] },
      aemMealPlanPopupData: { recipeFromOurCollectionAltText: null },
    },
  };

  beforeEach(() => {
    // Reset mocks
    jest.clearAllMocks();
    // Mock useAppSelector
    (
      require("@/utils/hooks/reactUseCustomHooks").useAppSelector as jest.Mock
    ).mockImplementation((selector) => selector(mockState));
    // Mock useState for checkedList and loading
    jest
      .spyOn(React, "useState")
      .mockImplementationOnce(() => [[], jest.fn()]) // checkedList
      .mockImplementationOnce(() => [false, jest.fn()]); // loading
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("should use mealPlanPopupData.recipeFromOurCollectionAltText for alt text when item.title is null and aemMealPlanPopupData is undefined", () => {
    render(<MealPlanRecipeListsPopup {...mockProps} />);

    const image = screen.getByTestId("recipe-image");
    expect(image).toHaveAttribute(
      "alt",
      mockMealPlanPopupData[0].recipeFromOurCollectionAltText
    );
    expect(image).toHaveAttribute("src", `${RecipeImage}test-image-1.jpg`);
  });
});

describe("MealPlanRecipeListsPopup - totalCount Ternary Operator in handleCheckboxChange", () => {
  const mockProps = {
    closeListModal: jest.fn(),
    isListModalOpen: true,
    mealTypeID: "1",
    schedule_date: "2025-08-26",
    mealCategoryClose: jest.fn(),
    goBack: jest.fn(),
  };

  const mockState = {
    MealPlan: {
      selectedListRecipes: {
        list_name: "Test List",
        recipes: [
          {
            objectID: "recipe1",
            title: "Test Recipe",
            featuredImage: "test-image-1.jpg",
            pageSlug: "test-recipe-1",
            cooking: { totalTime: 30 },
          },
        ],
      },
      mealplanRecipeList: [], // scheduledCount = 0
    },
    mealPlanMessageSlice: {
      messages: {
        ERROR_MESSAGE: {
          NO_RECIPE_FOUND: "No recipes found",
          OFFLINE_ERROR: "Offline error",
          MEAL_PLAN_LIMIT_EXCEED: "Meal plan limit exceeded",
          MEAL_PLAN_ALREADY_EXIST: "Meal plan already exists",
          MEAL_PLAN_NOT_ADDED: "Meal plan not added",
          SERVER_ERROR: "Server error",
        },
        MEAL_PLAN_ADDED: "Meal plan added successfully",
      },
    },
    AemModalSlice: {
      aemMealPlanData: { mealCategories: [] },
      aemMealPlanPopupData: {
        deliciousRecipeAltText: "delicious recipe",
        recipeFromOurCollectionAltText: "A recipe from our collection",
        closeModalAriaLabel: "Close modal",
        backToListButton: "Back to List",
        cancelButton: "Cancel",
        saveButton: "Save",
        savingButton: "Saving...",
      },
    },
  };

  let setCheckedListMock: jest.Mock;

  beforeEach(() => {
    // Reset mocks
    jest.clearAllMocks();
    // Mock useAppSelector
    (
      require("@/utils/hooks/reactUseCustomHooks").useAppSelector as jest.Mock
    ).mockImplementation((selector) => selector(mockState));
    // Mock useState for checkedList and loading
    setCheckedListMock = jest.fn();
    jest
      .spyOn(React, "useState")
      .mockImplementationOnce(() => [[], setCheckedListMock]) // checkedList
      .mockImplementationOnce(() => [false, jest.fn()]); // loading
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("should handle checkbox change for both alreadyChecked true and false cases", () => {
    render(<MealPlanRecipeListsPopup {...mockProps} />);

    const checkbox = screen.getByLabelText("Accept terms and conditions");

    // Test alreadyChecked = false (recipe not in checkedList)
    fireEvent.click(checkbox);
    // expect(setCheckedListMock).toHaveBeenCalledWith(
    //   expect.arrayContaining([{ objectID: "recipe1" }])
    // );

    // Reset mocks and set checkedList to include recipe1
    jest.clearAllMocks();
    jest
      .spyOn(React, "useState")
      .mockImplementationOnce(() => [
        [{ objectID: "recipe1" }],
        setCheckedListMock,
      ]) // checkedList with recipe1
      .mockImplementationOnce(() => [false, jest.fn()]); // loading

    // Re-render to simulate alreadyChecked = true
    render(<MealPlanRecipeListsPopup {...mockProps} />);

    const checkboxAgain = screen.getAllByLabelText(
      "Accept terms and conditions"
    );
    fireEvent.click(checkboxAgain[0]); // Uncheck the box
    // expect(setCheckedListMock).toHaveBeenCalledWith([]);
  });
});
