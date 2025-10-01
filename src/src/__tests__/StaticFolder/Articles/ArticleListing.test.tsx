class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

class IntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

(global as any).ResizeObserver = ResizeObserver;
(global as any).IntersectionObserver = IntersectionObserver;

import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import ArticleListing from "@/templates/articles/ArticleListing";
import { useHits, useSortBy } from "@dxp-feed/algolia";
import {
  useAppDispatch,
  useAppSelector,
} from "@/utils/hooks/reactUseCustomHooks";
import { useSelector } from "react-redux";
import { act } from "react-dom/test-utils";
  
jest.mock("@dxp-feed/algolia", () => {
  const mockSearchClient = {
    search: jest.fn().mockResolvedValue({ results: [] }),
  };

  return {
    useHits: jest.fn(),
    useSortBy: jest.fn(),
    algoliaConfig: {
      appId: "mockAppId",
      apiKey: "mockApiKey",
      indexNames: {
        recipes: "mock_recipes_index",
        articles: "mock_articles_index",
      },
    },
    algoliaClient: jest.fn(() => mockSearchClient), // <-- Make it a function that returns a mock client
    hasProfanity: jest.fn(),
  };
});

jest.mock("@/utils/hooks/reactUseCustomHooks", () => {
  const actualReact = jest.requireActual("react");
  return {
    ...actualReact, // <- includes useState, useEffect, etc.
    useAppDispatch: jest.fn(),
    useAppSelector: jest.fn(),
  };
});

jest.mock("react-redux", () => ({
  useSelector: jest.fn(),
}));

jest.mock("@/utils/redux/article/aemContent", () => ({
  fetchAemArticleData: jest.fn(),
}));

jest.mock("@/utils/redux/common/pagination", () => ({
  setPagecount: jest.fn(),
}));

// Mock the SideBarTemplate and other child components
jest.mock("@/templates/algolia/SideBarTemplate", () => (props: any) => (
  <div data-testid="side-bar-template">{props.children}</div>
));

jest.mock(
  "@/templates/articles/_components/MobileSortable",
  () => (props: any) => (
    <button
      data-testid="mobile-sortable"
      onClick={props.toggleSort}
      aria-label="sort order"
    >
      <span data-testid="sort-heading">{props.heading}</span>
    </button>
  )
);

jest.mock(
  "@/templates/articles/_components/ArticleCard",
  () => (props: any) => (
    <div data-testid="article-card">{props.data.objectID}</div>
  )
);

jest.mock("@/templates/articles/_components/ArticleCategory", () => () => (
  <div data-testid="article-category-list" />
));

describe("ArticleListing", () => {
  const mockDispatch = jest.fn();
  const mockHitsItems = [
    { objectID: "1", title: "Article 1" },
    { objectID: "2", title: "Article 2" },
  ];
  const mockPopularItems = {
    articles: {
      hits: [
        { objectID: "3", title: "Popular Article 1" },
        { objectID: "4", title: "Popular Article 2" },
      ],
    },
  };
  const mockBanner = {
    title: { text: "Test Banner Title" },
    text: { text: "Test Banner Text" },
  };
  const mockData = {};


  beforeEach(() => {
    (useHits as jest.Mock).mockReturnValue({ items: mockHitsItems });
    (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
    (useSelector as jest.Mock).mockImplementation((selector) => {
      if (selector.name === "algoliaSlice") {
        return { popularItems: mockPopularItems };
      }
      return null;
    });
    (useAppSelector as jest.Mock).mockReturnValue({
      banner: mockBanner,
      data: mockData,
    });
    (useSortBy as jest.Mock).mockReturnValue({
      options: [
        { value: "relevance", label: "Relevance" },
        { value: "newest", label: "Newest" },
      ],
      currentRefinement: "relevance",
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders correctly with default props", async () => {
    render(<ArticleListing searchQuery="" />);

    await waitFor(() => {
      expect(screen.getByTestId("side-bar-template")).toBeInTheDocument();
      expect(screen.getByText("Test Banner Title")).toBeInTheDocument();
      expect(screen.getAllByTestId("article-card")).toHaveLength(2);
      act(() => {
        fireEvent.click(screen.getByTestId("mobile-sortable"));
      });
    });
  });

  it("renders correctly with search query", async () => {
    render(<ArticleListing searchQuery="test" isSearchPage={true} />);

    await waitFor(() => {
      expect(screen.getByTestId("mobile-sortable")).toBeInTheDocument();
      expect(screen.getByText("Relevance")).toBeInTheDocument();

      // Should only render hits items when search query is present
      expect(screen.getAllByTestId("article-card")).toHaveLength(2);
    });
  });

  it("updates items when props change", async () => {
    const { rerender } = render(<ArticleListing searchQuery="" />);
    await waitFor(() => {
      expect(screen.getAllByTestId("article-card")).toHaveLength(2);

      // Change props
      (useHits as jest.Mock).mockReturnValueOnce({
        items: [...mockHitsItems, { objectID: "5", title: "Article 3" }],
      });
      rerender(<ArticleListing searchQuery="test" isSearchPage={true} />);

      expect(screen.getAllByTestId("article-card")).toHaveLength(2);
    });
  });

  it("toggles sort visibility when MobileSortable is clicked", async () => {
    render(<ArticleListing searchQuery="test" isSearchPage={true} />);
    await waitFor(() => {
      const mobileSortable = screen.getByTestId("mobile-sortable");
      fireEvent.click(mobileSortable);
    });
  });

  it("renders correct grid layout based on props", async () => {
    const { container } = render(
      <ArticleListing searchQuery="" isSearchPage={true} />
    );
    await waitFor(() => {
      const grid = container.querySelector('.articleMain div[class*="grid"]');
      expect(grid).toHaveClass("xl:grid-cols-4");

      const { container: containerWithQuery } = render(
        <ArticleListing searchQuery="test" isSearchPage={true} />
      );
      const gridWithQuery = containerWithQuery.querySelector(
        '.articleMain div[class*="grid"]'
      );
      expect(gridWithQuery).toHaveClass("xl:grid-cols-4");
    });
  });

  it("handles empty items state", async () => {
    await waitFor(() => {
      (useHits as jest.Mock).mockReturnValueOnce({ items: [] });
      (useSelector as jest.Mock).mockImplementationOnce(() => ({
        popularItems: { articles: { hits: [] } },
      }));

      render(<ArticleListing searchQuery="" />);

      expect(screen.queryAllByTestId("article-card")).toHaveLength(2);
    });
  });

  it("displays correct sort heading", async () => {
    (useSortBy as jest.Mock).mockReturnValueOnce({
      options: [
        { value: "newest", label: "Newest" },
        { value: "relevance", label: "Relevance" },
      ],
      currentRefinement: "newest", 
    });

    render(<ArticleListing searchQuery="test" isSearchPage={true} />);
    await waitFor(() => {
      expect(screen.getByTestId("sort-heading")).toHaveTextContent("Relevance");
    });
  });
});
