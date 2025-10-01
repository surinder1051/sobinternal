import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import YouMayLike from "@/templates/recipes/_components/YouMayLike";
import { useAppSelector, useRef } from "@/utils/hooks/reactUseCustomHooks";

// 🔧 Mock custom hooks
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
  useRef: jest.fn(),
}));

// 🔧 Mock UI components
jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, ...props }: any) => <h2 {...props}>{children}</h2>,
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

// 🔧 Mock RecipeCard
jest.mock("@/templates/recipes/_components/RecipeCard", () => ({
  RecipeCard: ({ item }: any) => <div data-testid="recipe-card">{item.pageSlug}</div>,
}));

describe("<YouMayLike />", () => {
  const mockRef = { current: false };

  beforeEach(() => {
    (useRef as jest.Mock).mockReturnValue(mockRef);
    (useAppSelector as jest.Mock).mockReturnValue({
      youMayAlsoLike: "You May Also Like",
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const sampleItems = [
    { objectID: "id1", pageSlug: "recipe-1" },
    { objectID: "id2", pageSlug: "recipe-2" },
    { objectID: "id3", pageSlug: "recipe-3" },
    { objectID: "id4", pageSlug: "recipe-4" },
    { objectID: "id5", pageSlug: "recipe-5" },
  ];

  test("renders fewer than 4 cards if not enough items", () => {
    const fewItems = [
      { objectID: "id1", pageSlug: "recipe-1" },
      { objectID: "id2", pageSlug: "recipe-2" },
    ];

    render(<YouMayLike item={fewItems} objectId="id1" />);

    const recipeCards = screen.getAllByTestId("recipe-card");
    expect(recipeCards).toHaveLength(1);
    expect(recipeCards[0]).toHaveTextContent("recipe-2");
  });

  test("renders nothing if all items are filtered out", () => {
    render(<YouMayLike item={[{ objectID: "id1", pageSlug: "only-one" }]} objectId="id1" />);

    expect(screen.queryByTestId("recipe-card")).not.toBeInTheDocument();
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  });

  test("renders nothing if item is empty or undefined", () => {
    const { rerender } = render(<YouMayLike item={[]} objectId="id1" />);
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();

    rerender(<YouMayLike item={undefined} objectId="id1" />);
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  });
});
