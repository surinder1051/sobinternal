import "@/utils/tests/mockSetup";
import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import RecipesPage from "@/app/[locale]/(root)/recipes/page";
import { algoliaConfig } from "@/services/algolia/config";

jest.mock("@/templates/recipes/RecipeListing", () => ({
  __esModule: true,
  default: ({ text, aemServerData, aemFeaturedRecipe }: any) => (
    <div data-testid="recipes-listing">
      <div>Text: {text}</div>
      <div>AEM Data: {Object.keys(aemServerData || {}).length}</div>
      <div>Featured Recipes: {aemFeaturedRecipe?.length}</div>
    </div>
  ),
}));

jest.mock("@/templates/algolia/SearchProvider", () => ({
  __esModule: true,
  default: ({ children }: any) => (
    <div data-testid="algolia-wrapper">{children}</div>
  ),
}));

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/getAemMessage",
  () => ({
    __esModule: true,
    default: jest.fn().mockResolvedValue({ aemKey: "aemValue" }),
    aemRecipes: jest.fn().mockResolvedValue([{ id: 1 }, { id: 2 }]),
  })
);

describe("Recipes Page", () => {
  it("renders recipe listing with AEM data and featured recipes", async () => {
    const Page = await RecipesPage();
    render(<>{Page}</>);

    await waitFor(() => {
      expect(screen.getByTestId("algolia-wrapper")).toBeInTheDocument();
      expect(screen.getByTestId("recipes-listing")).toBeInTheDocument();
      expect(screen.getByText("Text: Recipes")).toBeInTheDocument();
      expect(screen.getByText("AEM Data: 1")).toBeInTheDocument();
      expect(
        screen.getByText(
          (content) =>
            content.replace(/\s+/g, " ").trim() === "Featured Recipes:"
        )
      ).toBeInTheDocument();
    });
  });
});
