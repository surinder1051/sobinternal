import "@/utils/tests/mockSetup";
import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import RecipeTagPage, {
  generateMetadata,
} from "@/app/[locale]/(root)/recipe-tag/[slug]/page";

jest.mock("@/templates/recipes/RecipeCategorieList", () => ({
  __esModule: true,
  default: ({ text, slug, aemServerData }: any) => (
    <div data-testid="recipe-category-list">
      <div>{text}</div>
      <div>Slug: {slug}</div>
      <div>
        Messages:{" "}
        {aemServerData?.successAndErrorMessages ? "Available" : "Not Available"}
      </div>
    </div>
  ),
}));

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/getAemMessage",
  () =>
    jest.fn().mockResolvedValue({
      aemData: {},
      successAndErrorMessages: { success: "Success!" },
    })
);


describe("generateMetadata", () => {
  it("returns proper metadata for a given slug", async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: "easy-dinner" }),
    });

    expect(metadata.title).toBe("Easy Dinner | Recipe Tag | Sobeys Inc.");
  });
});
