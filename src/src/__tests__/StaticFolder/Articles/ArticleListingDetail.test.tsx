import React from "react";
import { render, screen } from "@testing-library/react";
import ArticleDetail from "@/templates/articles/ArticleSingle/ArticleListingDetail";

// Fix mocks to match actual file structure under `src/`
jest.mock("@/templates/articles/ArticleSingle/_component/HeroTiles", () => ({
  __esModule: true,
  default: () => <div data-testid="hero-tiles">HeroTiles</div>,
}));

jest.mock("@/templates/articles/ArticleSingle/_component/ArticleFaq", () => ({
  __esModule: true,
  default: () => <div data-testid="article-faq">ArticleFaq</div>,
}));

jest.mock("@/templates/articles/ArticleSingle/ArticleTile", () => ({
  __esModule: true,
  default: () => <div data-testid="article-tile">ArticleTile</div>,
}));

const mockData = {
  heroTilesArticle: [{ id: 1 }],
  heroBannerWithCta: [{ id: 2 }],
  faqs: [{ question: "Q1", answer: "A1" }],
  faqTitle: "FAQ Title",
};

describe("ArticleDetail", () => {
  it("renders all subcomponents if data exists", () => {
    render(<ArticleDetail data={mockData} />);
    expect(screen.getByTestId("hero-tiles")).toBeInTheDocument();
    expect(screen.getByTestId("article-faq")).toBeInTheDocument();
    expect(screen.getByTestId("article-tile")).toBeInTheDocument();
  });

  it("does not render component if all data is missing", () => {
    const emptyData = {};
    const { container } = render(<ArticleDetail data={emptyData} />);
    expect(container).toBeEmptyDOMElement();
  });
});
