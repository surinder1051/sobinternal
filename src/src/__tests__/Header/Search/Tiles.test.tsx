import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import "@testing-library/jest-dom";
import { RecipeType } from "@/utils/types/recipes";
import { ArticleType } from "@/utils/types/article";
import { Tiles } from "@/components/Header/Search/Tiles";

// Mock the external dependencies
jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, className, as: Component = "div", ...props }: any) => (
    <Component className={className} {...props} data-testid="text-component">
      {children}
    </Component>
  ),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, className, as: Component = "div", ...props }: any) => (
    <Component className={className} {...props} data-testid="box-component">
      {children}
    </Component>
  ),
}));

jest.mock("@/components/Link", () => {
  return function MockLink({
    children,
    href,
    onClick,
    className,
    ...props
  }: any) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={className}
        data-testid="link-component"
        {...props}
      >
        {children}
      </a>
    );
  };
});

jest.mock("@/components/ImageWrapper", () => {
  return function MockImageWrapper({
    src,
    alt,
    className,
    width,
    height,
    fill,
  }: any) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        data-testid="image-wrapper"
        data-fill={fill ? "true" : "false"}
      />
    );
  };
});

jest.mock("@/components/Header/Search/HighlightText", () => ({
  HighlightText: ({ text, query, attribute }: any) => (
    <span
      data-testid="highlight-text"
      data-query={query}
      data-attribute={attribute}
    >
      {text}
    </span>
  ),
}));

jest.mock("@/utils/constant", () => ({
  RecipeImage: "https://example.com/images/",
}));

// Mock Redux hooks and slice
const mockDispatch = jest.fn();
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppDispatch: () => mockDispatch,
}));

jest.mock("@/utils/redux/dataLayerSlice", () => ({
  setDataLayerSlice: jest.fn((value) => ({
    type: "dataLayer/set",
    payload: value,
  })),
}));

// Mock store
const createMockStore = () => {
  return configureStore({
    reducer: {
      // Add minimal reducer for testing
      test: (state = {}, action) => state,
    },
  });
};

// Mock data
const mockRecipeData: RecipeType = {
  objectID: 1,
  title: "Delicious Pasta Recipe",
  featuredImage: "pasta.jpg",
  pageSlug: "delicious-pasta-recipe",
  bannerCode: [],
  displayOnMobile: false,
  isFeatured: false,
  recipeCategory: [],
  description: "",
  servings: 0,
  embeddedVideo: "",
  cookingMethod: "",
  ingredients: [],
  steps: [],
  tips: [],
  tags: [],
  rating: 0,
  ratingOutOf: 0,
  costPerPortion: "",
  relatedRecipes: [],
  attachments: [],
  metaTitle: "",
  metaDescription: "",
  metaKeywords: [],
  additionalKeywords: [],
  indexStatus: "",
  followStatus: "",
  __position: 0,
  __queryID: 0,
  createdAt: 0,
  updatedAt: 0,
  _highlightResult: {
    title: {
      value: "Test Recipe",
      matchLevel: "full",
      matchedWords: ["test"],
    },
  },
  recipeInstructions: "",
  videoUrl: "",
};

const mockArticleData: ArticleType = {
  objectID: "1",
  title: "Healthy Eating Tips",
  bannerImage: "healthy-eating.jpg",
  pageSlug: "healthy-eating-tips",
  description: "",
  relatedContent: {
    relatedArticles: [],
    relatedHowTos: [],
    relatedRecipes: [],
    relatedProducts: [],
    relatedVideos: [],
  },
  featuredImage: "",
  attachments: [],
  type: "",
  categories: [],
  articleBody: "",
  createdAt: "",
  updatedAt: "",
  bannerCode: [],
  excerpt: "",
  metaTitle: "",
  metaDescription: "",
  metaKeywords: [],
  additionalKeywords: [],
  indexStatus: "",
  followStatus: "",
  __position: 0,
  __queryID: 0,
  _highlightResult: {
    title: {
      value: "Test Article",
      matchLevel: "full",
      matchedWords: ["test"],
    },
  },
  postedDate: "",
};

describe("Tiles Component", () => {
  let store: any;

  beforeEach(() => {
    store = createMockStore();
    jest.clearAllMocks();
  });

  const renderWithProvider = (component: React.ReactElement) => {
    return render(<Provider store={store}>{component}</Provider>);
  };

  describe("Recipe tiles with tileDetails", () => {
    it("renders recipe tile with detailed layout when tileDetails is provided", () => {
      renderWithProvider(
        <Tiles
          type="recipes"
          data={mockRecipeData}
          tileDetails="detailed"
          query="pasta"
        />
      );

      expect(screen.getByText("$10.29")).toBeInTheDocument();
      expect(screen.getByText("608g($1.69 per 100g)")).toBeInTheDocument();
      expect(screen.getByText("Sobeys")).toBeInTheDocument();
      expect(screen.getByTestId("highlight-text")).toBeInTheDocument();
      expect(screen.getByTestId("image-wrapper")).toBeInTheDocument();
    });

    it("renders correct image source for recipe with tileDetails", () => {
      renderWithProvider(
        <Tiles type="recipes" data={mockRecipeData} tileDetails="detailed" />
      );

      const image = screen.getByTestId("image-wrapper");
      expect(image).toHaveAttribute(
        "src",
        "https://example.com/images/pasta.jpg"
      );
      expect(image).toHaveAttribute("alt", "Delicious Pasta Recipe");
    });

    it("renders correct link href for recipe with tileDetails", () => {
      renderWithProvider(
        <Tiles type="recipes" data={mockRecipeData} tileDetails="detailed" />
      );

      const link = screen.getByTestId("link-component");
      expect(link).toHaveAttribute("href", "/recipes/delicious-pasta-recipe");
      expect(link).toHaveAttribute("aria-label", "Delicious Pasta Recipe");
    });
  });

  describe("Article tiles with tileDetails", () => {
    it("renders article tile with detailed layout when tileDetails is provided", () => {
      renderWithProvider(
        <Tiles
          type="articles"
          data={mockArticleData}
          tileDetails="detailed"
          query="eating"
        />
      );

      expect(screen.getByTestId("highlight-text")).toBeInTheDocument();
      expect(screen.getByTestId("image-wrapper")).toBeInTheDocument();
    });

    it("renders correct image source for article with tileDetails", () => {
      renderWithProvider(
        <Tiles type="articles" data={mockArticleData} tileDetails="detailed" />
      );

      const image = screen.getByTestId("image-wrapper");
      expect(image).toHaveAttribute(
        "src",
        "https://example.com/images/healthy-eating.jpg"
      );
      expect(image).toHaveAttribute("alt", "Healthy Eating Tips");
    });
  });

  describe("Recipe tiles without tileDetails", () => {
    it("renders recipe tile with compact layout when tileDetails is not provided", () => {
      renderWithProvider(
        <Tiles type="recipes" data={mockRecipeData} query="pasta" />
      );

      expect(screen.getByTestId("highlight-text")).toBeInTheDocument();
      expect(screen.getByTestId("image-wrapper")).toBeInTheDocument();
      // Should not have detailed pricing info
      expect(screen.queryByText("$10.29")).not.toBeInTheDocument();
      expect(screen.queryByText("Sobeys")).not.toBeInTheDocument();
    });

    it("calls onClick and dataLayer dispatch when recipe link is clicked", () => {
      const mockOnClick = jest.fn();

      renderWithProvider(
        <Tiles type="recipes" data={mockRecipeData} onClick={mockOnClick} />
      );

      const link = screen.getByTestId("link-component");
      fireEvent.click(link);

      expect(mockOnClick).toHaveBeenCalledTimes(1);
      expect(mockDispatch).toHaveBeenCalledWith({
        type: "dataLayer/set",
        payload: "Search",
      });
    });

    it("does not dispatch dataLayer action for articles", () => {
      const mockOnClick = jest.fn();

      renderWithProvider(
        <Tiles type="articles" data={mockArticleData} onClick={mockOnClick} />
      );

      const link = screen.getByTestId("link-component");
      fireEvent.click(link);

      expect(mockOnClick).toHaveBeenCalledTimes(1);
      expect(mockDispatch).not.toHaveBeenCalled();
    });
  });

  describe("Image dimensions and styling", () => {
    it("applies custom icon dimensions when provided", () => {
      renderWithProvider(
        <Tiles
          type="recipes"
          data={mockRecipeData}
          iconWidth={200}
          iconHeight={100}
          tileDetails="detailed"
        />
      );

      const image = screen.getByTestId("image-wrapper");
      expect(image).toHaveAttribute("width", "200");
      expect(image).toHaveAttribute("height", "100");
    });

    it("uses default dimensions when not provided", () => {
      renderWithProvider(
        <Tiles type="recipes" data={mockRecipeData} tileDetails="detailed" />
      );

      const image = screen.getByTestId("image-wrapper");
      expect(image).toHaveAttribute("width", "130");
      expect(image).toHaveAttribute("height", "70");
    });

    it("uses fill prop for compact layout", () => {
      renderWithProvider(<Tiles type="recipes" data={mockRecipeData} />);

      const image = screen.getByTestId("image-wrapper");
      expect(image).toHaveAttribute("data-fill", "true");
    });
  });

  describe("HighlightText integration", () => {
    it("passes correct props to HighlightText component", () => {
      renderWithProvider(
        <Tiles type="recipes" data={mockRecipeData} query="pasta" />
      );

      const highlightText = screen.getByTestId("highlight-text");
      expect(highlightText).toHaveTextContent("Delicious Pasta Recipe");
      expect(highlightText).toHaveAttribute("data-query", "pasta");
      expect(highlightText).toHaveAttribute("data-attribute", "title");
    });
  });

  describe("Edge cases and error handling", () => {
    it("handles missing pageSlug gracefully", () => {
      const dataWithoutSlug = { ...mockRecipeData, pageSlug: undefined };

      renderWithProvider(<Tiles type="recipes" data={dataWithoutSlug} />);

      const link = screen.getByTestId("link-component");
      expect(link).toHaveAttribute("href", "#");
    });

    it("handles missing title gracefully", () => {
      const dataWithoutTitle = { ...mockRecipeData, title: undefined };

      renderWithProvider(<Tiles type="recipes" data={dataWithoutTitle} />);

      const image = screen.getByTestId("image-wrapper");
      expect(image).toHaveAttribute("alt", "");
    });

    it("applies custom className when provided", () => {
      renderWithProvider(
        <Tiles
          type="recipes"
          data={mockRecipeData}
          className="custom-test-class"
        />
      );

      const boxComponents = screen.getAllByTestId("box-component");
      const outerBox = boxComponents[0]; // The outermost Box component
      expect(outerBox).toHaveClass("custom-test-class");
    });

    it("uses default className when not provided", () => {
      renderWithProvider(<Tiles type="recipes" data={mockRecipeData} />);

      const boxComponents = screen.getAllByTestId("box-component");
      const outerBox = boxComponents[0]; // The outermost Box component
      expect(outerBox).toHaveClass("customClass");
    });
  });

  describe("Accessibility", () => {
    it("includes proper aria-label for links", () => {
      renderWithProvider(<Tiles type="recipes" data={mockRecipeData} />);

      const link = screen.getByTestId("link-component");
      expect(link).toHaveAttribute("aria-label", "Delicious Pasta Recipe");
    });

    it("includes tabIndex for keyboard navigation", () => {
      renderWithProvider(<Tiles type="recipes" data={mockRecipeData} />);

      const link = screen.getByTestId("link-component");
      expect(link).toHaveAttribute("tabIndex", "0");
    });
  });
});
