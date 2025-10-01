import React from "react";
import { render, screen } from "@testing-library/react";
import DietaryPreferenceCarousel from "@/templates/home/_components/DietaryPreferencesCarousel";
import { ArticleType } from "@/utils/types/article";
import { Product } from "@/utils/types/product";

// Mock ResultsByPreferenceCarousel
jest.mock("@/components/ResultsByPreferenceCarousel", () => ({
  __esModule: true,
  default: jest.fn(({ title, type, items, slideCount }) => (
    <div data-testid="results-carousel">
      <span data-testid="carousel-title">{title}</span>
      <span data-testid="carousel-type">{type}</span>
      <span data-testid="carousel-slidecount">{slideCount}</span>
      <span data-testid="carousel-items-count">{items.length}</span>
    </div>
  )),
}));

// Mock useAppSelector
const mockUseAppSelector = jest.fn();
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: (fn: any) =>
    mockUseAppSelector(fn({ aemStaticSearchData: { resultsPage: {} } })),
}));

describe("DietaryPreferenceCarousel", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders carousel when preferredResults is non-empty (products)", () => {
    mockUseAppSelector.mockReturnValue({
      resultsPage: {
        preferenceBasedCarouselTitle: "Custom Title",
      },
    });

    const preferredResults = Array(2).fill({ id: 1 });

    render(
      <DietaryPreferenceCarousel
        type="products"
        preferredResults={preferredResults}
      />
    );

    expect(screen.getByTestId("results-carousel")).toBeInTheDocument();
    expect(screen.getByTestId("carousel-title")).toHaveTextContent(
      "Custom Title"
    );
    expect(screen.getByTestId("carousel-type")).toHaveTextContent("products");
    expect(screen.getByTestId("carousel-slidecount")).toHaveTextContent("15");
    expect(screen.getByTestId("carousel-items-count")).toHaveTextContent("2");
  });

  it("renders carousel with fallback title if Redux has no title", () => {
    mockUseAppSelector.mockReturnValue({
      resultsPage: {},
    });

    const preferredResults = [{ id: 1 }];

    render(
      <DietaryPreferenceCarousel
        type="recipes"
        preferredResults={[{} as Product]}
      />
    );

    expect(screen.getByTestId("results-carousel")).toBeInTheDocument();
    expect(screen.getByTestId("carousel-title")).toHaveTextContent(
      "Based on Your Dietary Preferences"
    );
    expect(screen.getByTestId("carousel-type")).toHaveTextContent("recipes");
    expect(screen.getByTestId("carousel-slidecount")).toHaveTextContent("12");
    expect(screen.getByTestId("carousel-items-count")).toHaveTextContent("1");
  });

  it("renders nothing if preferredResults is empty", () => {
    mockUseAppSelector.mockReturnValue({
      resultsPage: {
        preferenceBasedCarouselTitle: "Custom Title",
      },
    });

    render(<DietaryPreferenceCarousel type="products" preferredResults={[]} />);
    expect(screen.queryByTestId("results-carousel")).not.toBeInTheDocument();
  });

  it("renders nothing if preferredResults is undefined", () => {
    mockUseAppSelector.mockReturnValue({
      resultsPage: {
        preferenceBasedCarouselTitle: "Custom Title",
      },
    });

    render(
      <DietaryPreferenceCarousel
        type="products"
        preferredResults={undefined as any}
      />
    );
    expect(screen.queryByTestId("results-carousel")).not.toBeInTheDocument();
  });

  it("uses slideCount 12 for articles", () => {
    mockUseAppSelector.mockReturnValue({ resultsPage: {} });
    render(
      <DietaryPreferenceCarousel
        type="articles"
        preferredResults={[{} as ArticleType, {} as ArticleType]}
      />
    );
    expect(screen.getByTestId("carousel-slidecount")).toHaveTextContent("12");
  });

  it("uses slideCount 15 for products", () => {
    mockUseAppSelector.mockReturnValue({ resultsPage: {} });
    render(
      <DietaryPreferenceCarousel
        type="products"
        preferredResults={[{} as Product, {} as Product]}
      />
    );
    expect(screen.getByTestId("carousel-slidecount")).toHaveTextContent("15");
  });
});
