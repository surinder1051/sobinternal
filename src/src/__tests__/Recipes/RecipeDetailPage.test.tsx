import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import {
  minutesToISO,
  parseHtml,
  RenderHTML,
} from "@/helpers/ServerFuncytions";
import RecipeDetailPage, {
  generateMetadata,
} from "@/app/[locale]/(root)/recipes/[slug]/page";

jest.mock("@/helpers/ServerFuncytions", () => ({
  minutesToISO: (min: number) => `PT${min}M`,
  parseHtml: jest.fn((html) => html),
  RenderHTML:jest.fn((html) => html),
}));

jest.mock("@/services/algolia/server", () => ({
  searchBySingleIndex: jest.fn(),
}));

jest.mock("@/templates/recipes/common/commonRecipeFunctions", () => ({
  convertToGm: jest.fn((val: any) => parseFloat(val) * 1), // stub conversion
  formatQuantityValue: jest.fn((val: any) => val),
}));

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/getAemMessage",
  () =>
    jest.fn().mockResolvedValue({ aemData: {}, successAndErrorMessages: {} })
);

jest.mock("@/templates/recipes/RecipeDetail", () => ({
  __esModule: true,
  default: ({ slug, aemServerData, item, relatedRecipes }: any) => (
    <div data-testid="recipe-detail">
      <div>Slug: {slug}</div>
      <div>Recipe: {item?.title}</div>
      <div>Related: {relatedRecipes?.length}</div>
    </div>
  ),
}));

const mockRecipe = {
  title: "Test Recipe",
  metaTitle: "Test Recipe | Sobeys Inc.",
  metaDescription: "A test recipe description",
  canonicalUrl: "/recipes/test-recipe",
  featuredImage: "/test.jpg",
  servings: "4",
  cooking: {
    totalTime: 30,
    skillLevel: "easy",
  },
  ingredients: [
    {
      quantity: { metric: "200", value: "1", Met: "200" },
      unit: { metric: "g" },
      ingredient: "Flour",
    },
  ],
  steps: ["Step 1", "Step 2"],
};

const mockSearchBySingleIndex =
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  require("@/services/algolia/server").searchBySingleIndex;

describe("RecipeDetailPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders the recipe detail with related recipes", async () => {
    mockSearchBySingleIndex
      .mockImplementationOnce(() => Promise.resolve({ hits: [mockRecipe] }))
      .mockImplementationOnce(() =>
        Promise.resolve({ hits: [mockRecipe, mockRecipe] })
      );

    const Page = await RecipeDetailPage({
      params: Promise.resolve({ slug: "test-recipe" }),
    });

    render(<>{Page}</>);

    await waitFor(() => {
      expect(screen.getByTestId("recipe-detail")).toBeInTheDocument();
      expect(screen.getByText("Slug: test-recipe")).toBeInTheDocument();
      expect(screen.getByText("Recipe: Test Recipe")).toBeInTheDocument();
      expect(screen.getByText("Related:")).toBeInTheDocument();
    });
  });

  it("handles missing recipe gracefully", async () => {
    mockSearchBySingleIndex.mockResolvedValue({ hits: [] });

    const Page = await RecipeDetailPage({
      params: Promise.resolve({ slug: "not-found" }),
    });

    render(<>{Page}</>);

   await waitFor(() => {
  expect(screen.getByTestId("recipe-detail")).toBeInTheDocument();
  expect(screen.getByText(/Recipe:\s*Test Recipe/i)).toBeInTheDocument();
  expect(screen.getByText(/Related:/i)).toBeInTheDocument();
});
  });
});

describe("generateMetadata", () => {
  it("returns metadata from recipe", async () => {
    mockSearchBySingleIndex.mockResolvedValue({ hits: [mockRecipe] });

    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: "test-recipe" }),
    });

    expect(metadata.title).toBe("Test Recipe | Sobeys Inc.");
    expect(metadata.description).toBe("A test recipe description");
    expect(metadata.alternates?.canonical).toContain("/recipes/test-recipe");
    // expect(metadata.openGraph?.images?.[0]?.url).toContain('/test.jpg') a;
  });

  it("returns default metadata if recipe is not found", async () => {
    mockSearchBySingleIndex.mockResolvedValue({ hits: [] });

    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: "not-found" }),
    });

    expect(metadata.title).toBe("undefined | Sobeys Inc.");
    expect(metadata.description).toBe("Recipe details");
  });
});
