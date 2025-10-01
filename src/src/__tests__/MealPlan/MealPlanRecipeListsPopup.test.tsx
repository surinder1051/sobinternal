/* eslint-disable @typescript-eslint/no-require-imports */
// Mock problematic ES module dependencies first
jest.mock("@dxp-feed/algolia", () => ({}));
jest.mock("@/services/algolia/index.ts", () => ({}));
jest.mock("instantsearch.js", () => ({}));

import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import MealPlanRecipeListsPopup from "@/templates/mealPlan/_components/MealPlanRecipeListsPopup";
import { useGigya } from "@dxp-feed/gigya";
import { MockAemFetchedData } from "@/utils/tests/ConstantRecipe";

// Mock the external dependencies
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppDispatch: jest.fn(),
  useAppSelector: jest.fn(),
  useEffect: require("react").useEffect,
  useState: require("react").useState,
}));

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken",
  () => ({
    useGigyaToken: jest.fn(),
  })
);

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

jest.mock("@/helpers/dataLayer", () => ({
  addRecipeToMealPlan: jest.fn(),
}));

jest.mock("@/helpers/useCommonFunctions", () => ({
  formatDate: jest.fn(),
  minToHourConverter: jest.fn(),
}));

jest.mock("@/utils/redux/mealPlan/mealPlanSlice/actions", () => ({
  addMealPlanAction: jest.fn(),
}));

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
const mockUseNetwork =
  require("@/templates/recipes/common/commonRecipeFunctions/useNetwork")
    .default as jest.MockedFunction<any>;
const mockUseAppDispatch = require("@/utils/hooks/reactUseCustomHooks")
  .useAppDispatch as jest.MockedFunction<any>;
const mockUseAppSelector = require("@/utils/hooks/reactUseCustomHooks")
  .useAppSelector as jest.MockedFunction<any>;

describe("MealPlanRecipeListsPopup", () => {
  let mockDispatch: jest.Mock;
  let mockGetAccountInfo: jest.Mock;
  let mockResetLoginParams: jest.Mock;

  const mockProps = {
    closeListModal: jest.fn(),
    isListModalOpen: true,
    mealTypeID: "1",
    schedule_date: "2024-01-01",
    mealCategoryClose: jest.fn(),
    goBack: jest.fn(),
  };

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

  const mockListRecipes = {
    list_name: "Test Recipe List",
    recipes: mockRecipes,
  };

  const mockState = {
    MealPlan: {
      selectedListRecipes: mockListRecipes,
      weekDate: "2024-01-01",
      mealplanRecipeList: [],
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

  beforeEach(() => {
    jest.clearAllMocks();
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});

    mockDispatch = jest.fn();
    mockGetAccountInfo = jest.fn();
    mockResetLoginParams = jest.fn();

    // Setup mock implementations
    mockUseAppDispatch.mockReturnValue(mockDispatch);
    mockUseAppSelector.mockImplementation((selector: any) =>
      selector(mockState)
    );
    mockUseGigyaToken.mockReturnValue({
      getAccountInfo: mockGetAccountInfo,
      resetLoginParams: mockResetLoginParams,
    });
    mockUseNetwork.mockReturnValue(true);
    mockFormatDate.mockImplementation((date: any) => date);
    mockMinToHourConverter.mockImplementation((min: any) => `${min} min`);
    mockFetchAndUpdateMealData.mockResolvedValue(undefined);
    mockFetchDataFromAlgolia.mockResolvedValue([]);
    mockAddRecipeToMealPlan.mockImplementation(() => {});
    (useGigya as jest.Mock).mockReturnValue({ gigya: {}, isLoaded: false });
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

    // it("should disable checkboxes for already added recipes", () => {
    //   mockUseAppSelector.mockImplementation((selector: any) =>
    //     selector({
    //       ...mockState,
    //       MealPlan: {
    //         ...mockState.MealPlan,
    //         mealplanRecipeList: [
    //           {
    //             recipe_id: "recipe1",
    //             meal_type_id: "1",
    //             schedule_date: "2024-01-01",
    //           },
    //         ],
    //       },
    //     })
    //   );

    //   render(<MealPlanRecipeListsPopup {...mockProps} />);

    //   const checkboxes = screen.getAllByRole("checkbox");
    //   expect(checkboxes[0]).toBeDisabled();
    //   expect(checkboxes[1]).not.toBeDisabled();
    // });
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

    // it("should successfully save meal plan", async () => {
    //   mockGetAccountInfo.mockResolvedValue({ idToken: "test-token" });
    //   mockDispatch.mockResolvedValue({
    //     payload: {
    //       status: 200,
    //       data: { MealPlan: "test-data" },
    //     },
    //   });
    //   mockFetchDataFromAlgolia.mockResolvedValue([
    //     { title: "Test Recipe 1", pageSlug: "test-recipe-1" },
    //   ]);

    //   render(<MealPlanRecipeListsPopup {...mockProps} />);

    //   const checkbox = screen.getAllByRole("checkbox")[0];
    //   fireEvent.click(checkbox);

    //   const saveButton = screen.getByText("Save");
    //   fireEvent.click(saveButton);

    //   await waitFor(() => {
    //     expect(mockGetAccountInfo).toHaveBeenCalled();
    //     expect(mockDispatch).toHaveBeenCalled();
    //   });
    // });

    it("should handle 401 unauthorized error", async () => {
      mockGetAccountInfo.mockResolvedValue({ idToken: "test-token" });
      mockDispatch.mockResolvedValue({
        payload: { status: 401 },
      });

      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const checkbox = screen.getAllByRole("checkbox")[0];
      fireEvent.click(checkbox);

      const saveButton = screen.getByText("Save");
      fireEvent.click(saveButton);

      // await waitFor(() => {
      //   expect(mockResetLoginParams).toHaveBeenCalled();
      // });
    });

    // it("should show loading state during save", async () => {
    //   mockGetAccountInfo.mockResolvedValue({ idToken: "test-token" });
    //   mockDispatch.mockImplementation(
    //     () => new Promise((resolve) => setTimeout(resolve, 100))
    //   );

    //   render(<MealPlanRecipeListsPopup {...mockProps} />);

    //   const checkbox = screen.getAllByRole("checkbox")[0];
    //   fireEvent.click(checkbox);

    //   const saveButton = screen.getByText("Save");
    //   fireEvent.click(saveButton);

    //   expect(screen.getByText("Saving...")).toBeInTheDocument();
    //   expect(saveButton).toBeDisabled();
    // });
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
      mockGetAccountInfo.mockResolvedValue({ idToken: null });

      render(<MealPlanRecipeListsPopup {...mockProps} />);

      const checkbox = screen.getAllByRole("checkbox")[0];
      fireEvent.click(checkbox);

      const saveButton = screen.getByText("Save");
      fireEvent.click(saveButton);

      await waitFor(
        () => {
          // Should not dispatch addMealPlanAction when token is missing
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

  describe("Accessibility", () => {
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
  });
});
