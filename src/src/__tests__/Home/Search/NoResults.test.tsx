import React from "react";
import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import "@testing-library/jest-dom";
import { GLOBAL_SEARCH_RESULTS_SECTIONS } from "@/utils/constant";
import NoResults from "@/templates/home/_components/Search/NoResults";

let mockTrendingItems: any = {
  products: { nbHits: 10 },
  recipes: { nbHits: 5 },
  articles: { nbHits: 8 },
};

jest.mock("@/utils/hooks/useTrendingItems", () => ({
  useTrendingItems: () => ({ data: mockTrendingItems }),
}));
// Mock the external dependencies
jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, className }: any) => (
    <div data-testid="box" className={className}>
      {children}
    </div>
  ),
}));

jest.mock("@dxp-feed/ui/Columns", () => ({
  Columns: ({ children, className }: any) => (
    <div data-testid="columns" className={className}>
      {children}
    </div>
  ),
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, className, as = "div" }: any) => {
    const Component = as;
    return (
      <Component data-testid="text" className={className}>
        {children}
      </Component>
    );
  },
}));

jest.mock("@/templates/home/_components/Search/PopularSliderSection", () => {
  return function PopularSliderSection(props: any) {
    return (
      <div
        data-testid="popular-slider-section"
        data-type={props.type}
        data-title={props.title}
        data-title-cta={props.titleCTA}
        data-is-global-search={props.isGlobalSearch}
        data-slide-count={props.slideCount}
        data-show-controls={props.showControls}
      >
        {props.title}
      </div>
    );
  };
});

jest.mock("@dxp-feed/algolia/dist/services/profanity", () => ({
  hasProfanity: jest.fn(),
}));

jest.mock("@/helpers/global", () => ({
  replaceAEMStaticText: jest.fn((text, replacements) => {
    if (!text) return "";
    let result = text;
    Object.keys(replacements).forEach((key) => {
      result = result.replace(new RegExp(`{${key}}`, "g"), replacements[key]);
    });
    return result;
  }),
}));

jest.mock("@/components/Loader", () => {
  return function Loader() {
    return <div data-testid="loader">Loading...</div>;
  };
});

// Create a mock store
const createMockStore = (popularItems = {}) => {
  return configureStore({
    reducer: {
      algoliaSlice: () => ({
        popularItems,
      }),
    },
  });
};

// Mock data
const mockStaticContent = {
  noProductResultsMsg: 'No product matches for "{searchQuery}"',
  noProductResultsMsgForProfanity: "No product matches",
  noProductResultsSubMsg: "Try different keywords for products",
  noRecipeResultsMsg: 'No recipe matches for "{searchQuery}"',
  noRecipeResultsMsgForProfanity: "No recipe matches",
  noRecipeResultsSubMsg: "Try different keywords for recipes",
  noArticleResultsMsg: 'No article matches for "{searchQuery}"',
  noArticleResultsMsgForProfanity: "No article matches",
  noArticleResultsSubMsg: "Try different keywords for articles",
  noResultsMsg: 'No search results for "{searchQuery}"',
  noResultsSubMsg: "Try different keywords",
  noResultsProfanityMsg: "No search results",
  productsCarouselTitle: "Popular Products",
  productsCarouselCTA: "View All Products",
  articlesCarouselTitle: "Popular Articles",
  articlesCarouselCTA: "View All Articles",
  recipesCarouselTitle: "Popular Recipes",
  recipesCarouselCTA: "View All Recipes",
};

const defaultProps = {
  searchQuery: "test search",
  currentTab: GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT,
  totalCount: 0,
  staticContent: mockStaticContent,
  data: true,
};

const renderWithProvider = (
  component: React.ReactElement,
  store = createMockStore()
) => {
  return render(<Provider store={store}>{component}</Provider>);
};

describe("NoResults Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockTrendingItems = {
      products: { nbHits: 10 },
      recipes: { nbHits: 5 },
      articles: { nbHits: 8 },
    };
  });

  describe("Basic Rendering", () => {
    it("renders without crashing", () => {
      const store = createMockStore(mockTrendingItems);
      renderWithProvider(<NoResults {...defaultProps} />, store);

      expect(screen.getByTestId("columns")).toBeInTheDocument();
      expect(screen.getByTestId("box")).toBeInTheDocument();
    });

    it("renders loader when staticContent is null", () => {
      const store = createMockStore(mockTrendingItems);
      renderWithProvider(
        <NoResults {...defaultProps} staticContent={null} />,
        store
      );

      expect(screen.getByTestId("loader")).toBeInTheDocument();
    });
    it("renders Loader when staticContent is undefined", () => {
      const store = createMockStore(mockTrendingItems);
      renderWithProvider(
        <NoResults {...defaultProps} staticContent={undefined as any} />,
        store
      );
      expect(screen.getByTestId("loader")).toBeInTheDocument();
    });

    it("handles replaceAEMStaticText returning empty string", () => {
      const { replaceAEMStaticText } = jest.requireMock("@/helpers/global");
      replaceAEMStaticText.mockReturnValueOnce(""); // Simulate blank return

      const store = createMockStore(mockTrendingItems);
      renderWithProvider(<NoResults {...defaultProps} />, store);

      // Should still render without crashing
      expect(screen.getByTestId("columns")).toBeInTheDocument();
    });

    it("applies custom className", () => {
      const store = createMockStore(mockTrendingItems);
      renderWithProvider(
        <NoResults {...defaultProps} className="custom-class" />,
        store
      );

      const columns = screen.getByTestId("columns");
      expect(columns).toHaveClass("col-12 custom-class");
    });
  });

  describe("Search Query Display", () => {
    it("displays no results message with search query", () => {
      const { replaceAEMStaticText } = jest.requireMock("@/helpers/global");
      const store = createMockStore(mockTrendingItems);

      renderWithProvider(<NoResults {...defaultProps} />, store);

      expect(replaceAEMStaticText).toHaveBeenCalledWith(
        mockStaticContent.noResultsMsg,
        {
          searchQuery: "test search",
          resultsCount: 0,
        }
      );
    });

    it("displays profanity message when search contains profanity", () => {
      const { hasProfanity } = jest.requireMock(
        "@dxp-feed/algolia/dist/services/profanity"
      );
      const { replaceAEMStaticText } = jest.requireMock("@/helpers/global");

      hasProfanity.mockReturnValue(true);
      const store = createMockStore(mockTrendingItems);

      renderWithProvider(
        <NoResults {...defaultProps} searchQuery="bad word" />,
        store
      );

      expect(replaceAEMStaticText).toHaveBeenCalledWith(
        mockStaticContent.noResultsProfanityMsg,
        {
          searchQuery: "bad word",
          resultsCount: 0,
        }
      );
    });
  });

  describe("Tab-specific Messages", () => {
    it("displays product-specific message for product tab when single tab is visible", () => {
      const { hasProfanity } = jest.requireMock(
        "@dxp-feed/algolia/dist/services/profanity"
      );
      hasProfanity.mockReturnValue(false);

      const store = createMockStore({
        products: { nbHits: 10 },
        recipes: { nbHits: 0 },
        articles: { nbHits: 0 },
      });

      renderWithProvider(
        <NoResults
          {...defaultProps}
          currentTab={GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT}
          totalCount={5}
          isGlobalSearch={false}
        />,
        store
      );

      const heading = screen.getByRole("heading", { level: 2 });
      expect(heading).toHaveTextContent(
        /No product matches for "test search"/i
      );
    });

    it("displays recipe-specific message for recipe tab when single tab is visible", () => {
      const store = createMockStore({
        products: { nbHits: 0 },
        recipes: { nbHits: 10 },
        articles: { nbHits: 0 },
      });

      renderWithProvider(
        <NoResults
          {...defaultProps}
          currentTab={GLOBAL_SEARCH_RESULTS_SECTIONS.RECIPE}
          totalCount={5}
          isGlobalSearch={false}
        />,
        store
      );

      const heading = screen.getByRole("heading", { level: 2 });
      expect(heading).toHaveTextContent(/No recipe matches for "test search"/i);
    });

    it("displays article-specific message for article tab when single tab is visible", () => {
      const store = createMockStore({
        products: { nbHits: 0 },
        recipes: { nbHits: 0 },
        articles: { nbHits: 10 },
      });

      renderWithProvider(
        <NoResults
          {...defaultProps}
          currentTab={GLOBAL_SEARCH_RESULTS_SECTIONS.ARTICLE}
          totalCount={5}
          isGlobalSearch={false}
        />,
        store
      );

      const heading = screen.getByRole("heading", { level: 2 });
      expect(heading).toHaveTextContent(
        /No article matches for "test search"/i
      );
    });
  });

  describe("Global Search vs Tab Search", () => {
    it("uses global message for global search", () => {
      const store = createMockStore(mockTrendingItems);

      renderWithProvider(
        <NoResults {...defaultProps} isGlobalSearch={true} totalCount={0} />,
        store
      );

      const heading = screen.getByRole("heading", { level: 1 });
      expect(heading).toHaveTextContent(/No search results for "test search"/i);
    });
  });

  describe("Popular Slider Sections", () => {
    it("renders PopularSliderSection for each visible slide with data", () => {
      const store = createMockStore(mockTrendingItems);
      renderWithProvider(<NoResults {...defaultProps} totalCount={0} />, store);

      const sliders = screen.getAllByTestId("popular-slider-section");
      expect(sliders).toHaveLength(3); // products, recipes, articles
    });

    it("does not render PopularSliderSection when no data available", () => {
      mockTrendingItems = {}; // This simulates NO nbHits for any section

      const store = createMockStore(mockTrendingItems);

      renderWithProvider(<NoResults {...defaultProps} totalCount={0} />, store);

      const sliders = screen.queryAllByTestId("popular-slider-section");
      expect(sliders).toHaveLength(0);
    });

    it("passes correct props to PopularSliderSection", () => {
      const store = createMockStore(mockTrendingItems);
      const mockSetDropDown = jest.fn();
      const mockSlidesPerView = { base: 1, sm: 2, md: 3, lg: 4, xl: 5, xxl: 6 };

      renderWithProvider(
        <NoResults
          {...defaultProps}
          totalCount={0}
          setDropDown={mockSetDropDown}
          slidesPerView={mockSlidesPerView}
          showControls={false}
          isGlobalSearch={true}
        />,
        store
      );

      const sliders = screen.getAllByTestId("popular-slider-section");
      expect(sliders).toHaveLength(3);

      // Check the first slider (products)
      const productSlider = sliders.find(
        (slider) =>
          slider.getAttribute("data-type") ===
          GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT
      );
      expect(productSlider).toHaveAttribute("data-title", "Popular Products");
      expect(productSlider).toHaveAttribute(
        "data-title-cta",
        "View All Products"
      );
      expect(productSlider).toHaveAttribute("data-is-global-search", "true");
      // Fixed: slideCount should be string representation
      expect(productSlider).toHaveAttribute("data-slide-count", "5"); // isGlobalSearch ? 5 : 18
      expect(productSlider).toHaveAttribute("data-show-controls", "false");
    });
  });

  describe("Slide Visibility Logic", () => {
    it("shows all slides when totalCount is 0", () => {
      const store = createMockStore(mockTrendingItems);

      renderWithProvider(<NoResults {...defaultProps} totalCount={0} />, store);

      const sliders = screen.getAllByTestId("popular-slider-section");
      expect(sliders).toHaveLength(3);
    });

    it("shows only current tab slide when totalCount > 0", () => {
      const store = createMockStore(mockTrendingItems);

      renderWithProvider(
        <NoResults
          {...defaultProps}
          totalCount={5}
          currentTab={GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT}
        />,
        store
      );

      const sliders = screen.getAllByTestId("popular-slider-section");
      expect(sliders).toHaveLength(1);
      expect(sliders[0]).toHaveAttribute(
        "data-type",
        GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT
      );
    });
  });

  describe("Profanity Handling", () => {
    it("displays profanity message for tab-specific search with profanity", () => {
      const { hasProfanity } = jest.requireMock(
        "@dxp-feed/algolia/dist/services/profanity"
      );
      const { replaceAEMStaticText } = jest.requireMock("@/helpers/global");

      hasProfanity.mockReturnValue(true);
      const store = createMockStore({
        products: { nbHits: 10 }, // Only products has data
        recipes: { nbHits: 0 },
        articles: { nbHits: 0 },
      });

      renderWithProvider(
        <NoResults
          {...defaultProps}
          searchQuery="bad word"
          currentTab={GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT}
          totalCount={3} // totalCount > 0 to show only current tab
          isGlobalSearch={false}
        />,
        store
      );

      expect(replaceAEMStaticText).toHaveBeenCalledWith(
        mockStaticContent.noProductResultsMsgForProfanity,
        {
          searchQuery: "bad word",
          resultsCount: 3,
        }
      );
    });
  });

  describe("Conditional Styling", () => {
    it("applies correct styling for search results with multiple tabs", () => {
      const store = createMockStore(mockTrendingItems);

      renderWithProvider(<NoResults {...defaultProps} totalCount={0} />, store);

      const box = screen.getByTestId("box");
      expect(box).toHaveClass("my-0 xs:my-[24px] 2md:my-[32px] py-[24px]");
    });

    it("applies correct styling for single tab results", () => {
      const store = createMockStore({
        products: { nbHits: 10 },
        recipes: { nbHits: 0 },
        articles: { nbHits: 0 },
      });

      renderWithProvider(
        <NoResults
          {...defaultProps}
          totalCount={5}
          currentTab={GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT}
        />,
        store
      );

      const box = screen.getByTestId("box");
      expect(box).toHaveClass("!mb-0 mt-[24px] lg:mt-0");
    });
  });

  describe("Default Props", () => {
    it("uses default props when not provided", () => {
      const store = createMockStore(mockTrendingItems);

      renderWithProvider(
        <NoResults
          searchQuery="test"
          currentTab={GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT}
          totalCount={0}
          staticContent={mockStaticContent}
        />,
        store
      );

      const columns = screen.getByTestId("columns");
      expect(columns).toHaveClass("col-12"); // default className
    });
  });

  describe("Edge Cases", () => {
    it("handles empty search query", () => {
      const store = createMockStore(mockTrendingItems);

      renderWithProvider(<NoResults {...defaultProps} searchQuery="" />, store);

      expect(screen.getByTestId("columns")).toBeInTheDocument();
    });

    it("handles missing static content properties", () => {
      const store = createMockStore(mockTrendingItems);
      const partialStaticContent = {
        noResultsMsg: "No results",
        noResultsSubMsg: "Try again",
        noResultsProfanityMsg: "Refine search",
      };

      renderWithProvider(
        <NoResults {...defaultProps} staticContent={partialStaticContent} />,
        store
      );

      expect(screen.getByTestId("columns")).toBeInTheDocument();
    });

    it("handles undefined popularItems in store", () => {
      mockTrendingItems = undefined; // explicitly set to undefined

      const store = createMockStore();

      renderWithProvider(<NoResults {...defaultProps} />, store);

      const sliders = screen.queryAllByTestId("popular-slider-section");
      expect(sliders).toHaveLength(0);
    });
  });
});
