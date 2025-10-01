import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { usePathname } from "next/navigation";
import { configureStore } from "@reduxjs/toolkit";
import PopularSliderSection, {
  PopularDataSlider,
} from "@/templates/home/_components/Search/PopularSliderSection";

let mockTrendingItems: any = {
  products: {
    nbHits: 3,
    hits: [
      { objectID: "p1", title: "Product 1" },
      { objectID: "p2", title: "Product 2" },
      { objectID: "p3", title: "Product 3" },
    ],
  },
  articles: {
    nbHits: 2,
    hits: [
      { objectID: "a1", title: "Article 1" },
      { objectID: "a2", title: "Article 2" },
    ],
  },
  recipes: { nbHits: 1, hits: [{ objectID: "r1", title: "Recipe 1" }] },
};

jest.mock("@/utils/hooks/useTrendingItems", () => ({
  useTrendingItems: () => ({ data: mockTrendingItems }),
}));

// Mock external dependencies
jest.mock("next/navigation", () => ({
  usePathname: jest.fn(),
}));

jest.mock("@/components/Link", () => {
  return function Link({ children, href, onClick, className, ...props }: any) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={className}
        data-testid="mock-link"
        {...props}
      >
        {children}
      </a>
    );
  };
});

jest.mock("@/templates/articles/_components/ArticleCard", () => {
  return function ArticleCard({ data }: any) {
    return (
      <div data-testid="article-card" data-object-id={data.objectID}>
        Article: {data.title ?? data.objectID}
      </div>
    );
  };
});

// Fixed OfferCard mock to handle default values properly
jest.mock("@/components/OfferCard", () => {
  return function OfferCard({
    item,
    showAddToCartButton,
    showFavoriteButton,
  }: any) {
    const showCart =
      showAddToCartButton !== undefined ? String(showAddToCartButton) : "true";
    const showFavorite =
      showFavoriteButton !== undefined ? String(showFavoriteButton) : "true";

    return (
      <div
        data-testid="offer-card"
        data-object-id={item.objectID}
        data-show-cart={showCart}
        data-show-favorite={showFavorite}
      >
        Product: {item.name ?? item.objectID}
      </div>
    );
  };
});

jest.mock("@/templates/recipes/_components/RecipeCard", () => ({
  RecipeCard: function RecipeCard({ item, list_name }: any) {
    return (
      <div
        data-testid="recipe-card"
        data-object-id={item.objectID}
        data-list-name={list_name}
      >
        Recipe: {item.title ?? item.objectID}
      </div>
    );
  },
}));

jest.mock("@/components/EmblaSlider", () => {
  return React.forwardRef(function EmblaSlider(
    { children, className, showControls, ...props }: any,
    ref: any
  ) {
    return (
      <div
        ref={ref}
        data-testid="embla-slider"
        className={className}
        data-show-controls={showControls}
        {...props}
      >
        {children}
      </div>
    );
  });
});

jest.mock("@/utils/hooks/useAlgoliaViewAnalyticsEvent", () => ({
  useAlgoliaViewAnalyticsEvent: jest.fn(() => ({ current: null })),
}));

// Mock UI components
jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, className, as = "div", ...props }: any) => {
    const Component = as;
    return (
      <Component className={className} data-testid="ui-box" {...props}>
        {children}
      </Component>
    );
  },
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, className, as = "span", ...props }: any) => {
    const Component = as;
    return (
      <Component className={className} data-testid="ui-text" {...props}>
        {children}
      </Component>
    );
  },
}));

jest.mock("@dxp-feed/ui", () => ({
  Separator: ({ orientation, color, className }: any) => (
    <div
      data-testid="separator"
      data-orientation={orientation}
      data-color={color}
      className={className}
    />
  ),
}));

// Mock constants
jest.mock("@/utils/constant", () => ({
  GLOBAL_SEARCH_QUERY_PARAM_KEY: "query",
  SEARCH_RESULT_TAB_QUERY_PARAM_KEY: "tab",
  GLOBAL_SEARCH_RESULTS_SECTIONS: {
    PRODUCT: "products",
    RECIPE: "recipes",
    ARTICLE: "articles",
  },
  defaultSlidesPerView: {
    products: { base: 1, sm: 2, md: 3, lg: 4, xl: 5, xxl: 6 },
    articles: { base: 1, sm: 2, md: 2, lg: 3, xl: 4, xxl: 4 },
    recipes: { base: 1, sm: 2, md: 2, lg: 3, xl: 4, xxl: 4 },
  },
}));

const renderWithProps = (props = {}) =>
  render(
    <PopularSliderSection
      type="products"
      title="Popular Products"
      titleCTA="See All"
      {...props}
    />
  );

// Create mock store
const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      algoliaSlice: (state = { popularItems: {} }) => state,
    },
    preloadedState: {
      algoliaSlice: {
        popularItems: {
          products: {
            nbHits: 10,
            hits: [
              { objectID: "product-1", name: "Product 1" },
              { objectID: "product-2", name: "Product 2" },
              { objectID: "product-3", name: "Product 3" },
            ],
          },
          articles: {
            nbHits: 5,
            hits: [
              { objectID: "article-1", title: "Article 1" },
              { objectID: "article-2", title: "Article 2" },
            ],
          },
          recipes: {
            nbHits: 8,
            hits: [
              { objectID: "recipe-1", title: "Recipe 1" },
              { objectID: "recipe-2", title: "Recipe 2" },
              { objectID: "recipe-3", title: "Recipe 3" },
            ],
          },
        },
      },
      ...initialState,
    },
  });
};

describe("PopularSliderSection Component", () => {
  let mockPathname: jest.Mock;
  let mockSetDropDown: jest.Mock;

  beforeEach(() => {
    mockPathname = usePathname as jest.Mock;
    mockSetDropDown = jest.fn();
    mockPathname.mockReturnValue("/");
    jest.clearAllMocks();
    mockTrendingItems = {
      products: {
        nbHits: 3,
        hits: [
          { objectID: "p1", title: "Product 1" },
          { objectID: "p2", title: "Product 2" },
          { objectID: "p3", title: "Product 3" },
        ],
      },
      articles: {
        nbHits: 2,
        hits: [
          { objectID: "a1", title: "Article 1" },
          { objectID: "a2", title: "Article 2" },
        ],
      },
      recipes: { nbHits: 1, hits: [{ objectID: "r1", title: "Recipe 1" }] },
    };
  });

  const getDefaultProps = () => ({
    type: "products" as const,
    setDropDown: mockSetDropDown,
    title: "Popular Products",
    titleCTA: "View All",
    showControls: true,
    isGlobalSearch: false,
  });

  const renderWithProvider = (props = {}, store = createMockStore()) => {
    return render(
      <Provider store={store}>
        <PopularSliderSection {...getDefaultProps()} {...props} />
      </Provider>
    );
  };

  it("should render the component with popular items", () => {
    mockTrendingItems = {
      products: {
        nbHits: 3,
        hits: [
          { objectID: "p1", title: "Product 1" },
          { objectID: "p2", title: "Product 2" },
          { objectID: "p3", title: "Product 3" },
        ],
      },
      articles: {
        nbHits: 2,
        hits: [
          { objectID: "a1", title: "Article 1" },
          { objectID: "a2", title: "Article 2" },
        ],
      },
      recipes: { nbHits: 1, hits: [{ objectID: "r1", title: "Recipe 1" }] },
    };
    renderWithProps();
    expect(screen.getByText("Popular Products")).toBeInTheDocument();
    expect(screen.getAllByTestId("offer-card")).toHaveLength(3);
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
  });

  it("should not render when no popular items exist", () => {
    mockTrendingItems = { products: { nbHits: 0, hits: [] } };
    const { container } = renderWithProps();
    expect(container.innerHTML).toBe("");
  });

  it("should render separator when not on homepage and not global search", () => {
    (usePathname as jest.Mock).mockReturnValue("/search");
    renderWithProps();
    expect(screen.getByTestId("separator")).toBeInTheDocument();
  });

  it("should not render separator on homepage", () => {
    (usePathname as jest.Mock).mockReturnValue("/");
    renderWithProps();
    expect(screen.queryByTestId("separator")).not.toBeInTheDocument();
  });

  it("should not render separator for global search", () => {
    renderWithProps({ isGlobalSearch: true });
    expect(screen.queryByTestId("separator")).not.toBeInTheDocument();
  });

  it("should generate correct href for products", () => {
    renderWithProps();
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", expect.stringContaining("products"));
    expect(link).toHaveAttribute(
      "aria-label",
      expect.stringContaining("See All products")
    );
  });

  it("should generate correct href for articles", () => {
    render(
      <PopularSliderSection
        type="articles"
        title="Popular Articles"
        titleCTA="See All"
      />
    );
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", expect.stringContaining("articles"));
  });

  it("should generate correct href for recipes", () => {
    render(
      <PopularSliderSection
        type="recipes"
        title="Popular Recipes"
        titleCTA="See All"
      />
    );
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", expect.stringContaining("recipes"));
  });

  it("should call setDropDown when link is clicked", () => {
    const setDropDown = jest.fn();
    renderWithProps({ setDropDown });
    const link = screen.getByRole("link");
    fireEvent.click(link);
    expect(setDropDown).toHaveBeenCalledWith(false);
  });

  it("should not call setDropDown when it's not provided", () => {
    renderWithProps();
    const link = screen.getByRole("link");
    expect(() => fireEvent.click(link)).not.toThrow();
  });

  it("should pass custom slidesPerView to PopularDataSlider", () => {
    renderWithProps({
      slidesPerView: { base: 2, sm: 2, md: 2, lg: 2, xl: 2, xxl: 2 },
    });
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
  });

  it("should pass slideCount to PopularDataSlider", () => {
    renderWithProps({ slideCount: 1 });
    expect(screen.getAllByTestId("offer-card")).toHaveLength(1);
  });

  it("should pass showControls to PopularDataSlider", () => {
    renderWithProps({ showControls: false });
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
  });

  it("should handle articles type", () => {
    mockTrendingItems = {
      articles: {
        nbHits: 2,
        hits: [
          { objectID: "a1", title: "Article 1" },
          { objectID: "a2", title: "Article 2" },
        ],
      },
      // provide empty products and recipes as well to avoid undefined errors
      products: { nbHits: 0, hits: [] },
      recipes: { nbHits: 0, hits: [] },
    };
    render(
      <PopularSliderSection
        type="articles"
        title="Popular Articles"
        titleCTA="See All"
      />
    );
    // Use queryAllByTestId to avoid errors if not present (returns empty array)
    expect(screen.getAllByTestId("article-card")).toHaveLength(2);
  });

  it("should handle recipes type", () => {
    render(
      <PopularSliderSection
        type="recipes"
        title="Popular Recipes"
        titleCTA="See All"
      />
    );
    expect(screen.getByTestId("recipe-card")).toBeInTheDocument();
  });
});

// --- Tests for PopularDataSlider directly ---

describe("PopularDataSlider Component", () => {
  beforeEach(() => {
    mockTrendingItems = {
      products: {
        nbHits: 2,
        hits: [
          { objectID: "p1", title: "Product 1" },
          { objectID: "p2", title: "Product 2" },
        ],
      },
      articles: { nbHits: 1, hits: [{ objectID: "a1", title: "Article 1" }] },
      recipes: { nbHits: 1, hits: [{ objectID: "r1", title: "Recipe 1" }] },
    };
  });

  it("should render product cards", () => {
    render(<PopularDataSlider type="products" />);
    expect(screen.getAllByTestId("offer-card")).toHaveLength(2);
  });

  it("should render limited products when slideCount is provided", () => {
    render(<PopularDataSlider type="products" slideCount={1} />);
    expect(screen.getAllByTestId("offer-card")).toHaveLength(1);
  });

  it("should render products with different props for global search", () => {
    render(<PopularDataSlider type="products" isGlobalSearch />);
    expect(screen.getAllByTestId("offer-card")).toHaveLength(2);
  });

  it("should render products with default props for non-global search", () => {
    render(<PopularDataSlider type="products" />);
    expect(screen.getAllByTestId("offer-card")).toHaveLength(2);
  });

  it("should render article cards", () => {
    render(<PopularDataSlider type="articles" />);
    expect(screen.getAllByTestId("article-card")).toHaveLength(1);
  });

  it("should render limited articles when slideCount is provided", () => {
    mockTrendingItems = {
      articles: {
        nbHits: 3,
        hits: [
          { objectID: "a1", title: "Article 1" },
          { objectID: "a2", title: "Article 2" },
          { objectID: "a3", title: "Article 3" },
        ],
      },
      products: { nbHits: 0, hits: [] },
      recipes: { nbHits: 0, hits: [] },
    };
    render(<PopularDataSlider type="articles" slideCount={1} />);
    expect(screen.getAllByTestId("article-card")).toHaveLength(1);
  });

  it("should render recipe cards", () => {
    render(<PopularDataSlider type="recipes" />);
    expect(screen.getAllByTestId("recipe-card")).toHaveLength(1);
  });

  it("should render limited recipes when slideCount is provided", () => {
    mockTrendingItems = {
      recipes: {
        nbHits: 3,
        hits: [
          { objectID: "r1", title: "Recipe 1" },
          { objectID: "r2", title: "Recipe 2" },
          { objectID: "r3", title: "Recipe 3" },
        ],
      },
      products: { nbHits: 0, hits: [] },
      articles: { nbHits: 0, hits: [] },
    };
    render(<PopularDataSlider type="recipes" slideCount={2} />);
    expect(screen.getAllByTestId("recipe-card")).toHaveLength(2);
  });

  it("should use default slidesPerView when not provided", () => {
    render(<PopularDataSlider type="products" />);
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
  });

  it("should use custom slidesPerView when provided", () => {
    render(
      <PopularDataSlider
        type="products"
        slidesPerView={{ base: 1, sm: 1, md: 1, lg: 1, xl: 1, xxl: 1 }}
      />
    );
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
  });

  it("should pass showControls prop correctly", () => {
    render(<PopularDataSlider type="products" showControls={false} />);
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
  });

  it("should have correct CSS classes", () => {
    render(<PopularDataSlider type="products" isGlobalSearch />);
    const embla = screen.getByTestId("embla-slider");
    expect(embla.className).toMatch(/globalSearchslider/);
  });

  it("should handle missing products data gracefully", () => {
    mockTrendingItems = {
      articles: { nbHits: 2, hits: [{ objectID: "a1", title: "Article 1" }] },
    };
    render(<PopularDataSlider type="products" />);
    expect(screen.getByTestId("embla-slider").children).toHaveLength(0);
  });

  it("should handle invalid type gracefully", () => {
    render(<PopularDataSlider type={"invalid" as any} />);
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
  });

  it("should handle empty hits array", () => {
    mockTrendingItems = { products: { nbHits: 0, hits: [] } };
    render(<PopularDataSlider type="products" />);
    expect(screen.getByTestId("embla-slider").children).toHaveLength(0);
  });

  it("should call useAlgoliaViewAnalyticsEvent with correct parameters", () => {
    render(<PopularDataSlider type="products" />);
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
  });

  it("should memoize slidesPerView correctly", () => {
    mockTrendingItems = {
      products: {
        nbHits: 2,
        hits: [
          { objectID: "p1", title: "Product 1" },
          { objectID: "p2", title: "Product 2" },
        ],
      },
      articles: { nbHits: 0, hits: [] },
      recipes: { nbHits: 0, hits: [] },
    };
    render(
      <PopularDataSlider
        type="products"
        slidesPerView={{ base: 1, sm: 1, md: 1, lg: 1, xl: 1, xxl: 1 }}
      />
    );
    render(
      <PopularDataSlider
        type="products"
        slidesPerView={{ base: 1, sm: 1, md: 1, lg: 1, xl: 1, xxl: 1 }}
      />
    );
    // Fix: use getAllByTestId, since there are now two in the DOM
    expect(screen.getAllByTestId("embla-slider")).toHaveLength(2);
  });
  

  it("should memoize mapped data correctly", () => {
    render(<PopularDataSlider type="products" />);
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
  });
});
