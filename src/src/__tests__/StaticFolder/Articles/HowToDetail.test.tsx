import React from "react";
import { render, screen } from "@testing-library/react";
import HowToDetail from "@/templates/articles/ArticleSingle/HowToDetail";



// Mock dependent components and utilities
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => <div data-testid="site-container">{children}</div>,
}));
jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));
jest.mock("@/templates/articles/ArticleSingle/_component/HeroTiles", () => ({
  __esModule: true,
  default: ({ tiles }: any) => <div data-testid="hero-tiles">{tiles?.length} tiles</div>,
}));
jest.mock("@/templates/articles/ArticleSingle/_component/ArticleFaq", () => ({
  __esModule: true,
  default: () => <div data-testid="article-faq" />,
}));
jest.mock("@/utils/cleanHTML", () => ({
  removeEmptyElements: jest.fn((html) => html),
}));
jest.mock("../../../templates/articles/CommonFunctions", () => ({
  AddFULLAEMURL: jest.fn((html) => html),
}));

describe("HowToDetail", () => {
  const baseData = {
    initialText: "<p>Intro paragraph</p>",
    heroTiles: [{ title: "Tile 1" }, { title: "Tile 2" }],
    heroTilesArticle: [{ id: 1 }],
    bottomDescription: "",
    description: "",
    articleInitialText: "",
  };

  it("renders HTML content from cleaned initialText", () => {
    render(<HowToDetail data={baseData} />);
    expect(screen.getByText("Intro paragraph")).toBeInTheDocument();
  });

  it("renders HeroTiles if heroTiles and heroTilesArticle are present", () => {
    render(<HowToDetail data={baseData} />);
    expect(screen.getByTestId("hero-tiles")).toBeInTheDocument();
    expect(screen.getByTestId("hero-tiles").textContent).toContain("2 tiles");
  });

  it("renders ArticleFaq component", () => {
    render(<HowToDetail data={baseData} />);
    expect(screen.getByTestId("article-faq")).toBeInTheDocument();
  });

  it("does not render HeroTiles if heroTilesArticle is missing or empty", () => {
    const modifiedData = { ...baseData, heroTilesArticle: [] };
    render(<HowToDetail data={modifiedData} />);
    expect(screen.queryByTestId("hero-tiles")).not.toBeInTheDocument();
  });

  it("handles empty initialText gracefully", () => {
    const modifiedData = { ...baseData, initialText: "" };
    render(<HowToDetail data={modifiedData} />);
    expect(screen.queryByText("Intro paragraph")).not.toBeInTheDocument();
  });
});
