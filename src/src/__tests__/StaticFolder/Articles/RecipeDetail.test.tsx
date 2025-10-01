import React from "react";
import { render, screen } from "@testing-library/react";
import RecipeListingArticle from "@/templates/articles/ArticleSingle/RecipeDetail";

jest.mock("../../../components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock("@/templates/articles/_components/ArticleDetailCard", () => ({
  __esModule: true,
  default: ({ data }: any) => (
    <div data-testid="article-detail-card">
      {data?.map((item: any, index: number) => (
        <div key={index}>{item.title}</div>
      ))}
    </div>
  ),
}));

jest.mock("../../../templates/articles/CommonFunctions", () => ({
  AddFULLAEMURL: (html: string) => html,
}));

describe("RecipeListingArticle", () => {
  const baseData = {
    initialText: "<p>Intro content here</p>",
    recipeList: [{ title: "Recipe 1" }, { title: "Recipe 2" }],
  };

  it("renders initialText and recipe list", () => {
    render(<RecipeListingArticle data={baseData} />);

    expect(screen.getByTestId("site-container")).toBeInTheDocument();
    expect(screen.getByText("Intro content here")).toBeInTheDocument();
    expect(screen.getByTestId("article-detail-card")).toBeInTheDocument();
    expect(screen.getByText("Recipe 1")).toBeInTheDocument();
    expect(screen.getByText("Recipe 2")).toBeInTheDocument();
  });

  it("renders only recipe list when initialText is not provided", () => {
    render(
      <RecipeListingArticle data={{ recipeList: [{ title: "Only Recipe" }] }} />
    );

    expect(screen.queryByText("Intro content here")).not.toBeInTheDocument();
    expect(screen.getByText("Only Recipe")).toBeInTheDocument();
  });

  it("renders nothing when no data is provided", () => {
    const { container } = render(<RecipeListingArticle data={{}} />);
    expect(container).toBeEmptyDOMElement();
  });
});
