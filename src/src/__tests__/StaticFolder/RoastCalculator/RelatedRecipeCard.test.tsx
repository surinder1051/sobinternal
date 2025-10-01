import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import RenderedRelatedRecipe from "@/templates/roastCalculator/_components/RelatedRecipeCard";
import { searchBySingleIndex } from "@/services/algolia";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";

// Mock useAppSelector once
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  ...jest.requireActual("@/utils/hooks/reactUseCustomHooks"),
  useAppSelector: jest.fn(),
  useState: jest.requireActual("@/utils/hooks/reactUseCustomHooks").useState,
  useEffect: jest.requireActual("@/utils/hooks/reactUseCustomHooks").useEffect,
}));

// Mock EmblaSlider to avoid rendering carousel logic
jest.mock("@/components/EmblaSlider", () => ({
  __esModule: true,
  default: ({ children }: any) => <div data-testid="embla-slider">{children}</div>,
}));

// Mock Algolia service
jest.mock("@/services/algolia", () => ({
  searchBySingleIndex: jest.fn(),
}));

// Mock Box and Text to avoid UI dependencies
jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
}));
jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, ...rest }: any) => <h3 {...rest}>{children}</h3>,
}));

// Mock RecipeCard
jest.mock("@/templates/recipes/_components/RecipeCard", () => ({
  RecipeCard: ({ item }: any) => <div data-testid="recipe-card">{item.title}</div>,
}));

const mockUseAppSelector = Hooks.useAppSelector as jest.Mock;

describe("RenderedRelatedRecipe", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders correctly when data exists", async () => {
    mockUseAppSelector.mockImplementation((selector: any) =>
      selector({
        getRostDataSlice: {
          selectedRoast: { relatedRecipes: ["123"] },
        },
        getRoastCalculatorLayoutSlice: {
          layout: { relatedresulttitle: "You May Also Like" },
        },
      })
    );

    (searchBySingleIndex as jest.Mock).mockResolvedValue({
      hits: [{ objectID: "123", title: "Recipe A" }],
    });

    render(<RenderedRelatedRecipe />);

    await waitFor(() => {
      expect(screen.getByText("You May Also Like")).toBeInTheDocument();
    });

    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
    expect(screen.getByText("Recipe A")).toBeInTheDocument();
  });

  it("returns null if no selectedRoast is provided", () => {
    mockUseAppSelector.mockImplementation((selector: any) =>
      selector({
        getRostDataSlice: {},
        getRoastCalculatorLayoutSlice: {},
      })
    );

    render(<RenderedRelatedRecipe />);
    expect(screen.queryByText("You May Also Like")).not.toBeInTheDocument();
  });

  it("returns null if algoliadata is empty", async () => {
    mockUseAppSelector.mockImplementation((selector: any) =>
      selector({
        getRostDataSlice: {
          selectedRoast: { relatedRecipes: ["123"] },
        },
        getRoastCalculatorLayoutSlice: {
          layout: { relatedresulttitle: "You May Also Like" },
        },
      })
    );

    (searchBySingleIndex as jest.Mock).mockResolvedValue({ hits: [] });

    render(<RenderedRelatedRecipe />);

    await waitFor(() => {
      expect(screen.queryByText("You May Also Like")).not.toBeInTheDocument();
    });
  });

  it("handles missing relatedRecipes gracefully", () => {
    mockUseAppSelector.mockImplementation((selector: any) =>
      selector({
        getRostDataSlice: { selectedRoast: {} },
        getRoastCalculatorLayoutSlice: {
          layout: { relatedresulttitle: "Related Recipes" },
        },
      })
    );

    render(<RenderedRelatedRecipe />);
    expect(screen.queryByText("Related Recipes")).not.toBeInTheDocument();
  });

  it("calls Algolia with correct filters when relatedRecipes exist", async () => {
  mockUseAppSelector.mockImplementation((selector: any) =>
    selector({
      getRostDataSlice: {
        selectedRoast: { relatedRecipes: ["123", "456"] },
      },
      getRoastCalculatorLayoutSlice: {
        layout: { relatedresulttitle: "You May Also Like" },
      },
    })
  );

  (searchBySingleIndex as jest.Mock).mockResolvedValue({
    hits: [{ objectID: "123", title: "Recipe A" }],
  });

  render(<RenderedRelatedRecipe />);

  await waitFor(() => {
    expect(searchBySingleIndex).toHaveBeenCalledWith({
      indexName: expect.any(String),
      searchParams: {
        filters: expect.stringContaining("objectID:123 OR objectID:456"),
      },
    });
  });
});


it("calls Algolia with null filter when relatedRecipes is empty", async () => {
  mockUseAppSelector.mockImplementation((selector: any) =>
    selector({
      getRostDataSlice: {
        selectedRoast: { relatedRecipes: [] },
      },
      getRoastCalculatorLayoutSlice: {
        layout: { relatedresulttitle: "You May Also Like" },
      },
    })
  );

  (searchBySingleIndex as jest.Mock).mockResolvedValue({ hits: [] });

  render(<RenderedRelatedRecipe />);

  await waitFor(() => {
    expect(searchBySingleIndex).toHaveBeenCalledWith({
      indexName: expect.any(String),
      searchParams: {
        filters: expect.stringContaining("null AND"),
      },
    });
  });
});

});

