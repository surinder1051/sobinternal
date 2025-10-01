import React from "react";
import { render, screen } from "@testing-library/react";

// Mock the useAppSelector hook
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
}));

import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import LoginBanner from "@/templates/recipes/common/_components/loginBanner";
import { AemRecipeModelData } from "@/utils/types/aem";

// Mock AEM data for testing
const mockAemModalData: AemRecipeModelData = {
  chooseRecipeList: "",
  chooseNewList: "",
  favoriteToolTip: "",
  cancel: "",
  save: "",
  default: "",
  recipeEmptyListMessage: "",
  myRecipeList: "",
  addToShoppingList: "",
  delete: "",
  saveRecipeList: "",
  searchRecipes: "",
  browseRecipes: "",
  deleteTitle: "",
  sureMessage: "",
  mergeTitle: "",
  closeTitle: "",
  closeMessage: "",
  closeAnyway: "",
  recipeDeleteTitle: "",
  viewFavouriteListTitle: "",
  viewListTitle: "",
  nameRecipeListTitle: "",
  addRecipeTitle: "",
  createNewRecipeListTitle: "",
  placeholderText: "",
  searchRecipesTitle: "",
  addRecipesToList: "",
  loginButton: "",
  myRecipeListTitle: "",
  deleteRecipe: "",
  addToFavourite: "",
  removeFromFavourite: "",
  login: "",
  favourites: "",
  merge: "",
  addIngredientsToList: "",
  loginHeaderTitle: "",
  loginPoints: [],
  loginBodyTitle: "",
  viewMealPlan: "",
  addToMealPlan: "",
  savingText: "",
  noSearchResult: "",
  loginBannerText: {
    html: "<p>Test login banner text</p>",
  },
};

describe("LoginBanner", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders login message when userId is not present", () => {
    (useAppSelector as jest.Mock).mockReturnValue({ uid: null });

    render(<LoginBanner aemModalData={mockAemModalData} />);

    expect(screen.getByText(/Test login banner text/i)).toBeInTheDocument();
  });

  it("does NOT render login message when userId is present", () => {
    (useAppSelector as jest.Mock).mockReturnValue({ uid: "some-user-id" });

    render(<LoginBanner aemModalData={mockAemModalData} />);

    // The message should NOT appear
    expect(
      screen.queryByText(
        /Log in to save recipes to your personal Recipe Lists/i
      )
    ).not.toBeInTheDocument();
  });
});
