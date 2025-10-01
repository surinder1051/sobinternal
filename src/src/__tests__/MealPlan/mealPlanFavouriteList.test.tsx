// Mock problematic ES module dependencies first
jest.mock("@dxp-feed/algolia", () => ({}));
jest.mock("@/services/algolia/index.ts", () => ({}));
jest.mock("instantsearch.js", () => ({}));

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import MealPlanFavouriteList from "@/templates/mealPlan/_components/mealPlanFavouriteList";
import { FAVOURITES } from "@/utils/constant";

// Mock the UI components
jest.mock("@dxp-feed/ui", () => ({
  Badge: ({ children, variant, className }: any) => (
    <span data-testid="badge" className={className} data-variant={variant}>
      {children}
    </span>
  ),
  Box: ({ children, className }: any) => (
    <div data-testid="box" className={className}>
      {children}
    </div>
  ),
  Separator: ({ className }: any) => (
    <div data-testid="separator" className={className} />
  ),
  Text: ({ children, as, className, onClick, onKeyDown, tabIndex }: any) => {
    const Component = as || "span";
    return (
      <Component
        data-testid="text"
        className={className}
        onClick={onClick}
        onKeyDown={onKeyDown}
        tabIndex={tabIndex}
      >
        {children}
      </Component>
    );
  },
}));

// Mock constants
jest.mock("@/utils/constant", () => ({
  FAVOURITES: "My Favourites",
}));

// Mock custom hooks
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
}));

const mockUseAppSelector =
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require("@/utils/hooks/reactUseCustomHooks").useAppSelector;

// Create a mock store
const createMockStore = (initialState: any) => {
  return configureStore({
    reducer: {
      AemModalSlice: (state = initialState.AemModalSlice) => state,
      gigyaslice: (state = initialState.gigyaslice) => state,
    },
  });
};

describe("MealPlanFavouriteList", () => {
  const mockHandleLabelClick = jest.fn();
  const mockFavourite = {
    list_name: "My Custom List",
    recipes: [{ id: 1 }, { id: 2 }, { id: 3 }],
  };
  const mockRecipeList: any[] = [];

  const defaultProps = {
    favourite: mockFavourite,
    handleLabelClick: mockHandleLabelClick,
    recipeList: mockRecipeList,
  };

  beforeEach(() => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});
    jest.clearAllMocks();
    mockUseAppSelector.mockImplementation((selector: any) => {
      if (selector.toString().includes("AemModalSlice")) {
        return { aemRecipeModelData: { default: "Default Badge" } };
      }
      if (selector.toString().includes("gigyaslice")) {
        return { uid: "test-uid" };
      }
      return {};
    });
  });

  it("should render favourite list name and recipe count", () => {
    render(<MealPlanFavouriteList {...defaultProps} />);

    expect(screen.getByText(/My Custom List \(3\)/)).toBeInTheDocument();
  });

  it("should use FAVOURITES constant when list_name is not provided", () => {
    const propsWithoutListName = {
      ...defaultProps,
      favourite: { recipes: [{ id: 1 }, { id: 2 }] },
    };

    render(<MealPlanFavouriteList {...propsWithoutListName} />);

    expect(screen.getByText(/My Favourites \(2\)/)).toBeInTheDocument();
  });

  it("should show 0 count when recipes array is null or undefined", () => {
    const propsWithoutRecipes = {
      ...defaultProps,
      favourite: { list_name: "Empty List" },
    };

    render(<MealPlanFavouriteList {...propsWithoutRecipes} />);

    expect(screen.getByText(/Empty List \(0\)/)).toBeInTheDocument();
  });

  it("should render badge when aemModalData.default exists", () => {
    render(<MealPlanFavouriteList {...defaultProps} />);

    const badge = screen.getByTestId("badge");
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveTextContent("Default Badge");
    expect(badge).toHaveAttribute("data-variant", "secondary");
  });

  it("should not render badge when aemModalData.default does not exist", () => {
    mockUseAppSelector.mockImplementation((selector: any) => {
      if (selector.toString().includes("AemModalSlice")) {
        return { aemRecipeModelData: {} };
      }
      if (selector.toString().includes("gigyaslice")) {
        return { uid: "test-uid" };
      }
      return {};
    });

    render(<MealPlanFavouriteList {...defaultProps} />);

    expect(screen.queryByTestId("badge")).not.toBeInTheDocument();
  });

  it("should call handleLabelClick when user is authenticated and arrow is clicked", () => {
    render(<MealPlanFavouriteList {...defaultProps} />);

    const arrowElement = screen.getByText("", { selector: ".icon-next-arrow" });
    fireEvent.click(arrowElement);

    expect(mockHandleLabelClick).toHaveBeenCalledWith(
      expect.any(Object),
      mockFavourite,
      1
    );
  });

  it("should call handleLabelClick when user is authenticated and Enter key is pressed", () => {
    render(<MealPlanFavouriteList {...defaultProps} />);

    const arrowElement = screen.getByText("", { selector: ".icon-next-arrow" });
    fireEvent.keyDown(arrowElement, { key: "Enter" });

    expect(mockHandleLabelClick).toHaveBeenCalledWith(
      expect.any(Object),
      mockFavourite,
      1
    );
  });

  it("should not call handleLabelClick when user is not authenticated", () => {
    mockUseAppSelector.mockImplementation((selector: any) => {
      if (selector.toString().includes("AemModalSlice")) {
        return { aemRecipeModelData: { default: "Default Badge" } };
      }
      if (selector.toString().includes("gigyaslice")) {
        return { uid: null }; // User not authenticated
      }
      return {};
    });

    render(<MealPlanFavouriteList {...defaultProps} />);

    const arrowElement = screen.getByText("", { selector: ".icon-next-arrow" });
    fireEvent.click(arrowElement);

    expect(mockHandleLabelClick).not.toHaveBeenCalled();
  });

  it("should not call handleLabelClick when non-Enter key is pressed", () => {
    render(<MealPlanFavouriteList {...defaultProps} />);

    const arrowElement = screen.getByText("", { selector: ".icon-next-arrow" });
    fireEvent.keyDown(arrowElement, { key: "Tab" });

    expect(mockHandleLabelClick).not.toHaveBeenCalled();
  });

  // it("should have correct CSS classes applied", () => {
  //   render(<MealPlanFavouriteList {...defaultProps} />);

  //   const box = screen.getByTestId("box");
  //   expect(box).toHaveClass("flex", "justify-between", "pl-4");

  //   const arrowElement = screen.getByText("", { selector: ".icon-next-arrow" });
  //   expect(arrowElement).toHaveClass(
  //     "demo-icon",
  //     "icon-next-arrow",
  //     "w-12",
  //     "h-12",
  //     "text-[12px]",
  //     "flex",
  //     "items-center",
  //     "justify-center",
  //     "cursor-pointer"
  //   );
  // });

  it("should have correct accessibility attributes", () => {
    render(<MealPlanFavouriteList {...defaultProps} />);

    const arrowElement = screen.getByText("", { selector: ".icon-next-arrow" });
    expect(arrowElement).toHaveAttribute("tabIndex", "0");
  });
});
