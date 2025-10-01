import React from "react";
import { render, screen } from "@testing-library/react";
import ResultsByPreferenceCarousel from "@/components/ResultsByPreferenceCarousel";
import { ArticleType } from "@/utils/types/article";
import { RecipeType } from "@/utils/types/recipes";
import { Product } from "@/utils/types/product";

// Mock subcomponents
jest.mock("@/templates/articles/_components/ArticleCard", () => ({
  __esModule: true,
  default: ({ data }: any) => (
    <div data-testid="article-card">{data?.objectID}</div>
  ),
}));
jest.mock("@/templates/recipes/_components/RecipeCard", () => ({
  __esModule: true,
  RecipeCard: ({ item }: any) => (
    <div data-testid="recipe-card">{item?.objectID}</div>
  ),
}));
jest.mock("@/components/OfferCard", () => ({
  __esModule: true,
  default: ({ item }: any) => (
    <div data-testid="offer-card">{item?.objectID}</div>
  ),
}));
jest.mock("@/components/EmblaSlider", () => ({
  __esModule: true,
  default: ({ children, slidesPerView, slidesToScroll, className }: any) => (
    <div
      data-testid="embla-slider"
      data-slides={JSON.stringify(slidesPerView)}
      className={className}
    >
      {children}
    </div>
  ),
}));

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

const createMockRecipe = (id: number, title: string): RecipeType => ({
  objectID: id,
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

describe("ResultsByPreferenceCarousel", () => {
  const products = [
    createMockProduct("prod1", "Product 1"),
    createMockProduct("prod2", "Product 2"),
    createMockProduct("prod3", "Product 3"),
    createMockProduct("prod4", "Product 4"),
    createMockProduct("prod5", "Product 5"),
    createMockProduct("prod6", "Product 6"),
  ];
  const recipes = [
    createMockRecipe(1, "Recipe 1"),
    createMockRecipe(2, "Recipe 2"),
    createMockRecipe(3, "Recipe 3"),
    createMockRecipe(4, "Recipe 4"),
    createMockRecipe(5, "Recipe 5"),
    createMockRecipe(6, "Recipe 6"),
  ];
  const articles = [
    createMockArticle("art1", "Article 1"),
    createMockArticle("art2", "Article 2"),
    createMockArticle("art3", "Article 3"),
    createMockArticle("art4", "Article 4"),
    createMockArticle("art5", "Article 5"),
    createMockArticle("art6", "Article 6"),
  ];

  it("renders the correct title and class", () => {
    render(
      <ResultsByPreferenceCarousel
        title="Dietary Picks"
        type="products"
        items={products}
        slideCount={4}
      />
    );
    expect(screen.getByText("Dietary Picks")).toBeInTheDocument();
    expect(screen.getByText("Dietary Picks").tagName).toMatch(/H2/i);
    expect(screen.getByTestId("embla-slider").className).toContain(
      "products-slider"
    );
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
  });

  it("renders OfferCard for products", () => {
    render(
      <ResultsByPreferenceCarousel
        title="Product Deals"
        type="products"
        items={products}
        slideCount={4}
      />
    );
    const cards = screen.getAllByTestId("offer-card");
    expect(cards.length).toBe(4);
    expect(cards[0]).toHaveTextContent("prod1");
    expect(cards[3]).toHaveTextContent("prod4");
  });

  it("renders RecipeCard for recipes", () => {
    render(
      <ResultsByPreferenceCarousel
        title="Recipe Favs"
        type="recipes"
        items={recipes}
        slideCount={3}
      />
    );
    const cards = screen.getAllByTestId("recipe-card");
    expect(cards.length).toBe(3);
    expect(cards[0]).toHaveTextContent("1");
    expect(cards[2]).toHaveTextContent("3");
  });

  it("renders ArticleCard for articles", () => {
    render(
      <ResultsByPreferenceCarousel
        title="Article Digest"
        type="articles"
        items={articles}
        slideCount={2}
      />
    );
    const cards = screen.getAllByTestId("article-card");
    expect(cards.length).toBe(2);
    expect(cards[0]).toHaveTextContent("art1");
    expect(cards[1]).toHaveTextContent("art2");
  });

  it("passes correct slidesPerView for products", () => {
    render(
      <ResultsByPreferenceCarousel
        title="Some Title"
        type="products"
        items={products}
        slideCount={2}
      />
    );
    const embla = screen.getByTestId("embla-slider");
    const slidesPerView = JSON.parse(embla.getAttribute("data-slides")!);
    expect(slidesPerView).toEqual({
      base: 1,
      sm: 2,
      md: 3,
      lg: 4,
      xl: 4,
      xxl: 5,
    });
  });

  it("passes correct slidesPerView for recipes", () => {
    render(
      <ResultsByPreferenceCarousel
        title="Some Title"
        type="recipes"
        items={recipes}
        slideCount={2}
      />
    );
    const embla = screen.getByTestId("embla-slider");
    const slidesPerView = JSON.parse(embla.getAttribute("data-slides")!);
    expect(slidesPerView).toEqual({
      base: 1,
      sm: 2,
      md: 2,
      lg: 4,
      xl: 4,
      xxl: 4,
    });
  });

  it("limits to slideCount", () => {
    render(
      <ResultsByPreferenceCarousel
        title="Test SlideCount"
        type="products"
        items={products}
        slideCount={3}
      />
    );
    expect(screen.getAllByTestId("offer-card").length).toBe(3);
  });

  it("renders nothing if items array is empty", () => {
    render(
      <ResultsByPreferenceCarousel
        title="Empty Carousel"
        type="products"
        items={[]}
        slideCount={5}
      />
    );
    // No OfferCard rendered
    expect(screen.queryByTestId("offer-card")).not.toBeInTheDocument();
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument(); // Embla still renders, but empty
  });

  it("renders nothing for unknown/invalid type", () => {
    render(
      <ResultsByPreferenceCarousel
        title="Unknown Carousel"
        type={"unknown" as any}
        items={[]}
        slideCount={5}
      />
    );
    // No cards for invalid type
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
    // Should not render any cards
    expect(screen.queryByTestId("offer-card")).not.toBeInTheDocument();
    expect(screen.queryByTestId("article-card")).not.toBeInTheDocument();
    expect(screen.queryByTestId("recipe-card")).not.toBeInTheDocument();
  });

  it("handles undefined items gracefully", () => {
    render(
      <ResultsByPreferenceCarousel
        title="Products Carousel"
        type="products"
        items={undefined as any}
        slideCount={3}
      />
    );
    // Should still render EmblaSlider with no cards
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
    expect(screen.queryByTestId("offer-card")).not.toBeInTheDocument();
  });

  it("renders all items when slideCount is undefined", () => {
    render(
      <ResultsByPreferenceCarousel
        title="All Products"
        type="products"
        items={products}
        slideCount={undefined as any}
      />
    );
    // Should render all products
    expect(screen.getAllByTestId("offer-card").length).toBe(5);
  });

  it("renders nothing when slideCount is 0", () => {
    render(
      <ResultsByPreferenceCarousel
        title="No Products"
        type="products"
        items={[]}
        slideCount={0}
      />
    );
    // Should not render any cards
    expect(screen.queryAllByTestId("offer-card")).toHaveLength(0);
  });

  it("renders nothing for type=undefined", () => {
    render(
      <ResultsByPreferenceCarousel
        title="No Type"
        type={undefined as any}
        items={products}
        slideCount={2}
      />
    );
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
    expect(screen.queryByTestId("offer-card")).not.toBeInTheDocument();
    expect(screen.queryByTestId("article-card")).not.toBeInTheDocument();
    expect(screen.queryByTestId("recipe-card")).not.toBeInTheDocument();
  });
});
