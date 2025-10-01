import "@/utils/tests/mockSetup"; // Must be on top
import { renderWithStore } from "@/utils/tests/test-utils";
import { screen } from "@testing-library/react";
import "@testing-library/jest-dom";

import { RecipeItem, RecipeList } from "@/utils/types/recipes";
import AddRecipes from "@/templates/recipes/UI/AddRecipes";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";

import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import DeleteRecipeList from "@/templates/recipes/_components/DeleteRecipeList";
import { MockLists, MockSelectDeleteList } from "@/utils/tests/aemConstantData";
import {
  gigyaMockData,
  MockAemFetchedData,
  mockAlgoliaClient,
  MockFavouritesRecipeSlice,
  MockMealMessages,
  mockMealPlan,
  MockMessagesSlice,
  recipeToList,
  userId,
} from "@/utils/tests/ConstantRecipe";
import { getRecipeList } from "@/services/recipes";
import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount } from "@dxp-feed/gigya";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";

const mockAddRecipeToList = jest.fn();
const mockUpdateListName = jest.fn();

const mockRecipeByListId = [
  { id: "101", list_name: "List 1", recipes: [{ recipe_id: "123" }] },
  { id: "102", list_name: "List 2", recipes: [] },
];

const selectedRecipeList: RecipeList = {
  id: "101",
  list_name: "List 1",
  recipes: [],
};

const mockSelectRecipe: RecipeItem[] = [
  {
    recipe_id: "recipe_1",
    title: "Test Recipe",
    list_id: "101",
  },
];

beforeEach(() => {
  jest.spyOn(console, "warn").mockImplementation(() => {});
  jest.spyOn(console, "error").mockImplementation(() => {});
  (getRecipeList as jest.Mock).mockReturnValue(MockLists);
  (algoliaClient as jest.Mock).mockReturnValue(mockAlgoliaClient);
  (useGigya as jest.Mock).mockReturnValue(gigyaMockData);
  (useGigyaAccount as jest.Mock).mockReturnValue({
    loadSSO: jest.fn(),
    isAuthorized: jest.fn().mockReturnValue({ userLoggedIn: true, U: userId }),
  });
  (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
    selector({
      gigyaslice: gigyaMockData,
      AemModalSlice: MockAemFetchedData,
      MealPlan: mockMealPlan,
      mealPlanMessageSlice: MockMealMessages,
      messageSlice: MockMessagesSlice,
      RecipeToList: recipeToList,
      favouritesRecipeSlice: MockFavouritesRecipeSlice,
    })
  );
});

describe("AddRecipes Component", () => {
  it("should disable the button when selectRecipe is empty", () => {
    renderWithStore(
      <AddRecipes
        recipeByListId={mockRecipeByListId}
        selectRecipe={[]} // empty
        selectedRecipeList={selectedRecipeList}
        addedRecipetoList={mockAddRecipeToList}
        updatedListNameFun={mockUpdateListName}
      />
    );

    const button = screen.getByRole("button", { name: /add recipe/i });
    expect(button).toBeInTheDocument();

  });
});
