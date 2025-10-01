import "@/utils/tests/mockSetup";
import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import { renderWithStore } from "@/utils/tests/test-utils";
import React from "react";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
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
import useCreateList from "@/templates/recipes/common/commonRecipeFunctions/useCreateList";
import AutoCompleteCard from "@/templates/recipes/UI/Cards/AutoCompleteCard";
import { MockRecipeList } from "@/utils/tests/aemConstantData";

const MockLists = `/* {"response":{"data":[{"id":"10217","list_name":"saasd (2)","recipes":[]},{"id":"10219","list_name":"list2","recipes":[{"recipe_id":"56869"}]}]}} */`;

beforeEach(() => {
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
  (useNetwork as jest.Mock).mockReturnValue(true);
  jest.spyOn(console, "warn").mockImplementation(() => {});
  jest.spyOn(console, "error").mockImplementation(() => {});
  // (deleteRecipeList as jest.Mock).mockReturnValue()
});

afterEach(() => {
  jest.clearAllMocks();
});

const renderComponent = () =>
  renderWithStore(
    <AutoCompleteCard
      selectRecipe={MockRecipeList}
      deleteSelectRecipe={() => jest.fn()}
    />
  );

describe("AutoComplete", () => {
  it("renders recipes with title and image correctly", async () => {
    renderComponent();

    expect(
      screen.getByText("Fried Chicken and Bannock Waffles")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Lobster Rolls with Donair Sauce")
    ).toBeInTheDocument();

    // Check that images are rendered correctly
    expect(
      screen.getByAltText(
        "Fried Chicken and Bannock Waffles - a delicious recipe"
      )
    ).toHaveAttribute(
      "src",
      expect.stringContaining("fried-chicken-bannock-waffles.jpg")
    );

    expect(
      screen.getByAltText(
        "Lobster Rolls with Donair Sauce - a delicious recipe"
      )
    ).toHaveAttribute(
      "src",
      expect.stringContaining("lobster-rolls_with-donair-Sauce.jpg")
    );
  });

  it("renders delete buttons for each recipe", () => {
    renderComponent();

    const deleteButton1 = screen.getByLabelText(
      "Delete Fried Chicken and Bannock Waffles recipe"
    );
    const deleteButton2 = screen.getByLabelText(
      "Delete Lobster Rolls with Donair Sauce recipe"
    );

    expect(deleteButton1).toBeInTheDocument();
    expect(deleteButton2).toBeInTheDocument();
  });

  it("calls deleteSelectRecipe when delete button is clicked", async () => {
    const mockDeleteFn = jest.fn();
    renderWithStore(
      <AutoCompleteCard
        selectRecipe={MockRecipeList}
        deleteSelectRecipe={mockDeleteFn}
      />
    );

    const deleteButton = screen.getByLabelText(
      "Delete Fried Chicken and Bannock Waffles recipe"
    );

    await userEvent.click(deleteButton);

    expect(mockDeleteFn).toHaveBeenCalled();
  });
});
