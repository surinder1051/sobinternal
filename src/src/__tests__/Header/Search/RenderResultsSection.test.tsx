// src/__tests__/Header/Search/RenderResultsSection.test.tsx
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import {
  analyticsClickEventAfterSearch,
  analyticsClickEventBeforeSearch,
} from "@/services/algolia/analytics";
import RenderResultsSection from "@/components/Header/Search/RenderResultsSection";
import { ArticleType } from "@/utils/types/article";
import { Product } from "@/utils/types/product";
import { RecipeType } from "@/utils/types/recipes";

// Mock components and modules
jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, ...props }: any) => <span {...props}>{children}</span>,
}));

jest.mock("@/components/Link", () => ({
  __esModule: true,
  default: ({ children, ...props }: any) => <a {...props}>{children}</a>,
}));

jest.mock("@/components/Header/Search/Tiles", () => ({
  __esModule: true,
  Tiles: ({ data, type, query, onClick }: any) => (
    <button data-testid="tile" onClick={onClick} type="button">
      {type} - {data.title} - {query}
    </button>
  ),
}));

jest.mock("@/components/OfferCard", () => ({
  __esModule: true,
  default: ({ item, query, setDropDown }: any) => (
    <button
      data-testid="offer-card"
      type="button"
      onClick={() => setDropDown && setDropDown(false)} // Add setDropDown call
    >
      {item.name} - {query}
    </button>
  ),
}));

jest.mock("@/services/algolia/analytics", () => ({
  analyticsClickEventAfterSearch: jest.fn(),
  analyticsClickEventBeforeSearch: jest.fn(),
}));

// Helper functions (unchanged)
const createMockProduct = (id: string, title: string): Product => ({
  objectID: id,
  name: title,
  description: "",
  price: 0,
  images: [],
  storeId: "",
  articleNumber: "0",
  upc: "",
  pageSlug: "",
  brand: "",
  weight: "",
  isMassOffers: false,
  uom: "",
  hierarchicalCategories: { lvl0: [], lvl1: [], lvl2: [] },
  categories: [],
  priceQuantity: "",
  allergens: {
    alcohol: false,
    eggFree: false,
    glutenFree: false,
    halal: false,
    kosher: false,
    lactoseFree: false,
    milkFree: false,
    mustardFree: false,
    nutFree: false,
    oatFree: false,
    organic: false,
    peanutFree: false,
    sesameFree: false,
    shellfishFree: false,
    soyaFree: false,
    sulphitesFree: false,
    tobacco: false,
    vegan: false,
    vegetarian: false,
    wheatFree: false,
  },
  storageInstructions: "",
  countryOfOrigin: "",
  itemPackCount: 0,
  keywords: [],
  nutritionalInformation: {
    ingredients: [],
    calciumRoundedOffValue: 0,
    calciumValuePercentage: 0,
    caloriesRoundedOffValue: 0,
    carbohydratesRoundedOffValue: 0,
    carbohydratesValuePercentage: 0,
    cholesterolRoundedOffValue: 0,
    cholesterolValuePercentage: 0,
    fatRoundedOffValue: 0,
    fatValuePercentage: 0,
    fibreValuePercentage: 0,
    fibreRoundedOffValue: 0,
    householdMeasureQuantity: 0,
    ironValuePercentage: 0,
    ironRoundedOffValue: 0,
    metricServingSizeRoundedOffValue: 0,
    omega3PublishNutritional: 0,
    omega6PublishNutritional: 0,
    polyunsaturatedPublishNutritional: 0,
    potassiumValuePercentage: 0,
    potassiumRoundedOffValue: 0,
    proteinRoundedOffValue: 0,
    proteinValuePercentage: 0,
    saturatedAndTransFatRoundedOffValue: 0,
    saturatedAndTransFatValuePercentage: 0,
    saturatedFatRoundedOffValue: 0,
    saturatedFatValuePercentage: 0,
    servingSize: "",
    sobeysMayContain: 0,
    sodiumRoundedOffValue: 0,
    sodiumValuePercentage: 0,
    sugarAlcoholRoundedOffValue: 0,
    sugarRoundedOffValue: 0,
    sugarValuePercentage: 0,
    transFatRoundedOffValue: 0,
    vitaminAValuePercentage: 0,
    vitaminCValuePercentage: 0,
  },
  isVisible: true,
  createdAt: 0,
  updatedAt: 0,
  _highlightResult: {
    name: {
      value: title,
      matchLevel: "none",
      matchedWords: [],
    },
  },
  activePromotion: false,
  channel: "",
  discount: 0,
  durableLifeCustomerShelfLife: 0,
  gtin: "",
  inStock: false,
  inventoryLevel: 0,
  linkeditem: false,
  milkFatContentPercentageConcat: "",
  milkFatContentRoundedOffPercentage: 0,
  moistureContentPercentageConcat: "",
  moistureContentRoundedOffPercentage: 0,
  monounsaturatedPublishNutritional: "",
  scaleLabelFixedWeight: 0,
  scaleLabelFixedWeightConcat: "",
  scaleLabelFixedWeightUOM: "",
  scenePlusPoints: 0,
  seasonedRequired: false,
});

const createMockRecipe = (id: string, title: string): RecipeType => ({
  objectID: parseInt(id),
  title,
  bannerCode: [],
  displayOnMobile: false,
  isFeatured: false,
  recipeCategory: [],
  description: "",
  servings: 0,
  cookingMethod: "",
  ingredients: [],
  steps: [],
  tips: [],
  tags: [],
  featuredImage: "",
  embeddedVideo: "",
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
  _highlightResult: {},
  createdAt: 0,
  updatedAt: 0,
});

const createMockArticle = (id: string, title: string): ArticleType => ({
  objectID: id,
  title,
  pageSlug: "",
  articleInitialText: "",
  bannerImage: "",
  bannerCode: [""],
  bannerText: "",
  postedBy: "",
  postedDate: 123456789,
  initialText: "",
  category: [],
  blockQuotationElement: "",
  howToImage: "",
  howToDescription: "",
  subheading: "",
  subHeadingDescription: "",
  heroTiles: [],
  faqTitle: "",
  faqs: [],
  relatedArticles: "",
  articleList: [],
  discoverMoreInspiration: "",
  discoverMoreInspirationurl: "",
  productList: [],
  bottomDescription: "",
  recipeList: [],
  orderNow: "",
  articleInitialImage: "",
  heading: "",
  headingType: "",
  description: "",
  heroBannerWithCta: [""],
  heroTilesArticle: [],
  articleType: "",
  createdAt: 123456789,
  updatedAt: 123456789,
  videoUrl: "",
  videoThumbnail: "",
  metaTitle: "",
  metaDescription: "",
  metaKeywords: "",
  additionalKeywords: "",
  canonicalUrl: "",
  _highlightResult: {},
});

describe("RenderResultsSection", () => {
  const mockSetDropDown = jest.fn();
  const mockAddRecentSearch = jest.fn();
  const defaultProps = {
    type: "products" as const,
    title: "Test Title",
    cta: "View All",
    query: "test query",
    queryIDs: "test-query-id",
    data: [],
    setDropDown: mockSetDropDown,
    className: "test-class",
    index: "test-index",
    userId: "test-user",
    addRecentSearch: mockAddRecentSearch,
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders with products type and empty data", () => {
    const { container } = render(<RenderResultsSection {...defaultProps} />);

    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.getByText("View All")).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/?query=test query&tab=products"
    );
    // Check the container structure
    expect(container.firstChild).toBeInTheDocument();
  });

  it("renders with products type and data", () => {
    const products = [
      createMockProduct("1", "Product 1"),
      createMockProduct("2", "Product 2"),
    ];

    render(<RenderResultsSection {...defaultProps} data={products} />);

    const offerCards = screen.getAllByTestId("offer-card");
    expect(offerCards).toHaveLength(2);
    expect(offerCards[0]).toHaveTextContent("Product 1 - test query");
    expect(offerCards[1]).toHaveTextContent("Product 2 - test query");
  });

  it("renders with recipes type and data", () => {
    const recipes = [
      createMockRecipe("1", "Recipe 1"),
      createMockRecipe("2", "Recipe 2"),
    ];

    render(
      <RenderResultsSection {...defaultProps} type="recipes" data={recipes} />
    );

    const tiles = screen.getAllByTestId("tile");
    expect(tiles).toHaveLength(2);
    expect(tiles[0]).toHaveTextContent("recipes - Recipe 1 - test query");
    expect(tiles[1]).toHaveTextContent("recipes - Recipe 2 - test query");
  });

  it("renders with articles type and data", () => {
    const articles = [
      createMockArticle("1", "Article 1"),
      createMockArticle("2", "Article 2"),
    ];

    render(
      <RenderResultsSection {...defaultProps} type="articles" data={articles} />
    );

    const tiles = screen.getAllByTestId("tile");
    expect(tiles).toHaveLength(2);
    expect(tiles[0]).toHaveTextContent("articles - Article 1 - test query");
    expect(tiles[1]).toHaveTextContent("articles - Article 2 - test query");
  });

  it("calls setDropDown when clicking on a product", () => {
    const products = [createMockProduct("1", "Product 1")];
    render(<RenderResultsSection {...defaultProps} data={products} />);
    fireEvent.click(screen.getByTestId("offer-card"));
    expect(mockSetDropDown).toHaveBeenCalledWith(false);
  });

  it("calls setDropDown and analytics when clicking on a recipe with query", () => {
    const recipes = [createMockRecipe("1", "Recipe 1")];
    render(
      <RenderResultsSection {...defaultProps} type="recipes" data={recipes} />
    );
    fireEvent.click(screen.getByTestId("tile"));
    expect(mockSetDropDown).toHaveBeenCalledWith(false);
    expect(analyticsClickEventAfterSearch).toHaveBeenCalledWith({
      kind: "recipes",
      index: "test-index",
      objectIDs: ["1"],
      userToken: "test-user",
      positions: [1],
      queryID: "test-query-id",
    });
  });

  it("calls setDropDown and analytics when clicking on an article without query", () => {
    const articles = [createMockArticle("1", "Article 1")];

    render(
      <RenderResultsSection
        {...defaultProps}
        type="articles"
        data={articles}
        query=""
      />
    );

    fireEvent.click(screen.getByTestId("tile"));
    expect(mockSetDropDown).toHaveBeenCalledWith(false);
    expect(analyticsClickEventBeforeSearch).toHaveBeenCalledWith({
      kind: "articles",
      index: "test-index",
      objectIDs: ["1"],
      userToken: "test-user",
    });
  });

  it("calls addRecentSearch when clicking on View All link", () => {
    render(<RenderResultsSection {...defaultProps} />);

    fireEvent.click(screen.getByText("View All"));
    expect(mockSetDropDown).toHaveBeenCalledWith(false);
    expect(mockAddRecentSearch).toHaveBeenCalledWith("test query");
  });

  it("does not call addRecentSearch when clicking on View All link with empty query", () => {
    render(<RenderResultsSection {...defaultProps} query="" />);

    fireEvent.click(screen.getByText("View All"));
    expect(mockSetDropDown).toHaveBeenCalledWith(false);
    expect(mockAddRecentSearch).not.toHaveBeenCalled();
  });

  it("generates correct viewAllCTATab for each type", () => {
    const { rerender } = render(
      <RenderResultsSection {...defaultProps} type="products" />
    );
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      expect.stringContaining("tab=products")
    );

    rerender(<RenderResultsSection {...defaultProps} type="recipes" />);
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      expect.stringContaining("tab=recipes")
    );

    rerender(<RenderResultsSection {...defaultProps} type="articles" />);
    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      expect.stringContaining("tab=articles")
    );
  });

  it("applies correct grid classes based on type", () => {
    const { container, rerender } = render(
      <RenderResultsSection {...defaultProps} type="products" />
    );
    // Check for the grid container
    const gridContainer = container.querySelector('[class*="grid"]');
    expect(gridContainer).toHaveClass("2xs:grid-cols-2");
    expect(gridContainer).toHaveClass("2xl:grid-cols-5");

    rerender(<RenderResultsSection {...defaultProps} type="recipes" />);
    const recipesGridContainer = container.querySelector('[class*="grid"]');
    expect(recipesGridContainer).toHaveClass("lgs:grid-cols-2");
  });
});
