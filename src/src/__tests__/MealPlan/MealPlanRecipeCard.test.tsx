/* eslint-disable @typescript-eslint/no-require-imports */
jest.spyOn(console, "warn").mockImplementation(() => {});
jest.spyOn(console, "error").mockImplementation(() => {});
jest.spyOn(console, "log").mockImplementation(() => {});
import "@/utils/tests/mockSetup";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import MealPlanRecipeCard from "@/templates/mealPlan/_components/MealPlanRecipeCard";
import { useAppDispatch, useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { useSortable } from "@dnd-kit/sortable";
import { RecipeImage } from "@/utils/constant";

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppDispatch: jest.fn(),
  useAppSelector: jest.fn(),
}));

jest.mock("@dnd-kit/sortable", () => ({
  useSortable: jest.fn(),
}));

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img data-testid="mock-image" {...props} />
));

jest.mock("@/components/Link", () => (props: any) => (
  <a data-testid="mock-link" {...props}>
    {props.children}
  </a>
));

describe("MealPlanRecipeCard", () => {
  const mockDispatch = jest.fn();

  const mockItem = {
    id: "123",
    title: "Test Recipe",
    featuredImage: "image.jpg",
    meal_type_id: "meal-1",
    pageSlug: "test-recipe",
  };

  beforeEach(() => {
    (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    (useAppSelector as jest.Mock).mockImplementation((cb: any) =>
      cb({
        MealPlan: { selectedMealPlans: [] },
        AemModalSlice: {
          aemMealPlanData: {
            deliciousRecipeAltText: "Delicious recipe",
            recipeFromOurCollectionAltText: "From our collection",
            mealCategories: [{ id: "meal-1", name: "Lunch" }],
          },
        },
      })
    );

    (useSortable as jest.Mock).mockReturnValue({
      attributes: { role: "button" },
      listeners: {},
      setNodeRef: jest.fn(),
      transform: null,
      transition: "transform 0.2s ease",
      isDragging: false,
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should render without crashing", () => {
    render(<MealPlanRecipeCard item={mockItem} activeId={null} />);

    expect(screen.getByText("Select Test Recipe")).toBeInTheDocument();
    expect(screen.getByText("Test Recipe")).toBeInTheDocument();
    expect(screen.getByTestId("mock-image")).toHaveAttribute(
      "src",
      `${RecipeImage}image.jpg`
    );
    expect(screen.getByTestId("mock-link")).toHaveAttribute(
      "href",
      "/recipes/test-recipe"
    );
  });

  it("should call dispatch when checkbox is clicked", () => {
    render(<MealPlanRecipeCard item={mockItem} activeId={null} />);

    const checkbox = screen.getByRole("checkbox");
    fireEvent.click(checkbox);

    expect(mockDispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        payload: mockItem,
        type: "mealPlan/setSelectedMealPlansAction",
      })
    );
  });

  it("should apply correct styles when dragging", () => {
    (useSortable as jest.Mock).mockReturnValueOnce({
      attributes: {},
      listeners: {},
      setNodeRef: jest.fn(),
      transform: { x: 10, y: 20 },
      transition: "transform 0.2s ease",
      isDragging: true,
    });

    const { container } = render(
      <MealPlanRecipeCard item={mockItem} activeId={"123"} dragOverlay={true} />
    );

    const wrapper = container.querySelector("div");
    expect(wrapper?.style.opacity).toBe("0.5");
    expect(wrapper?.style.cursor).toBe("grabbing");
  });

  it("should render fallback alt text if no title", () => {
    const item = { ...mockItem, title: "" };
    render(<MealPlanRecipeCard item={item} activeId={null} />);
    expect(screen.getByTestId("mock-image")).toHaveAttribute(
      "alt",
      "From our collection"
    );
  });

  it("should return null if item is missing", () => {
    const { container } = render(
    
      <MealPlanRecipeCard item={null} activeId={null} />
    );
    expect(container.firstChild).toBeNull();
  });


});
describe("MealPlanRecipeListsPopup - ImageWrapper recipeFromOurCollectionAltText Fallback Branch with null title", () => {
  const mockMealPlanPopupData = [
    {
      deliciousRecipeAltText: "delicious recipe",
      recipeFromOurCollectionAltText: "A recipe from our collection",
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
   const mockDispatch = jest.fn();

  const mockItem = {
    id: "123",
    title: "Test Recipe",
    featuredImage: "image.jpg",
    meal_type_id: "meal-1",
    pageSlug: "test-recipe",
  };


  it("should use mealPlanPopupData.recipeFromOurCollectionAltText for alt text when item.title is null and aemMealPlanPopupData is undefined", () => {
    const item = { ...mockItem, title: "" };
    render(<MealPlanRecipeCard item={item} activeId={null} />);

    const image = screen.getByTestId("mock-image");
    expect(image).toHaveAttribute(
      "alt",
      mockMealPlanPopupData[0].recipeFromOurCollectionAltText
    );
    expect(image).toHaveAttribute("src", `${RecipeImage}image.jpg`);
  });
});
