import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { useSelector } from "react-redux";
import { GLOBAL_SEARCH_RESULTS_SECTIONS } from "@/utils/constant";
import TabView from "@/templates/home/_components/Search/TabView";

let mockTrendingItems: any = {
  products: { nbHits: 10 },
  recipes: { nbHits: 5 },
  articles: { nbHits: 8 },
};

jest.mock("@/utils/hooks/useTrendingItems", () => ({
  useTrendingItems: () => ({ data: mockTrendingItems }),
}));

jest.mock("react-redux", () => ({
  useSelector: jest.fn(),
}));

jest.mock("@dxp-feed/algolia", () => ({
  useStats: jest.fn(() => ({
    nbHits: 10,
  })),
}));

describe("TabView Component", () => {
  const mockChangeCounterPerIndex = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    mockTrendingItems = {
      products: { nbHits: 10, hits: Array(5).fill({}) }, // add hits array!
      recipes: { nbHits: 5, hits: Array(3).fill({}) }, // add hits array!
      articles: { nbHits: 8, hits: Array(2).fill({}) }, // add hits array!
    };
  });

  it("should render children", () => {
    render(
      <TabView
        changeCounterPerIndex={mockChangeCounterPerIndex}
        title={GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT}
      >
        <div>Child Component</div>
      </TabView>
    );
    expect(screen.getByText("Child Component")).toBeInTheDocument();
  });

  it("should call changeCounterPerIndex with nbHits when searchQuery is provided", () => {
    render(
      <TabView
        changeCounterPerIndex={mockChangeCounterPerIndex}
        title={GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT}
        searchQuery="test"
      >
        <div>Child Component</div>
      </TabView>
    );
    expect(mockChangeCounterPerIndex).toHaveBeenCalledWith(
      GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT,
      10
    );
  });

  it("should call changeCounterPerIndex with popularItems count when searchQuery is not provided", () => {
    (useSelector as jest.Mock).mockReturnValue({
      [GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT]: { hits: Array(5).fill({}) },
    });

    render(
      <TabView
        changeCounterPerIndex={mockChangeCounterPerIndex}
        title={GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT}
      >
        <div>Child Component</div>
      </TabView>
    );
    expect(mockChangeCounterPerIndex).toHaveBeenCalledWith(
      GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT,
      5
    );
  });

  it("should handle empty popularItems gracefully", () => {
    mockTrendingItems = {
      products: { nbHits: 10, hits: Array(0).fill({}) }, // add hits array!
      recipes: { nbHits: 5, hits: Array(3).fill({}) }, // add hits array!
      articles: { nbHits: 8, hits: Array(2).fill({}) }, // add hits array!
    };
    (useSelector as jest.Mock).mockReturnValue({
      [GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT]: { hits: [] }, // hits is empty array, not undefined
    });

    render(
      <TabView
        changeCounterPerIndex={mockChangeCounterPerIndex}
        title={GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT}
      >
        <div>Child Component</div>
      </TabView>
    );
    expect(mockChangeCounterPerIndex).toHaveBeenCalledWith(
      GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT,
      0
    );
  });
});
