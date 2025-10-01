import "@/utils/tests/mockSetup"; // Must be on top
import { screen, waitFor, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import { renderWithStore } from "@/utils/tests/test-utils";
import { deleteRecipeAction } from "@/utils/redux/recipes/addtolistSlice/actions";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import DeleteRecipeList from "@/templates/recipes/_components/DeleteRecipeList";
import { MockSelectDeleteList } from "@/utils/tests/aemConstantData";
import { useAppDispatch } from "@/utils/hooks/reactUseCustomHooks";
import { useGigyaToken } from "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken";

import {
  gigyaMockData,
  MockAemFetchedData,
  mockAlgoliaClient,
  MockFavouritesRecipeSlice,
  MockMealMessages,
  mockMealPlan,
  MockMessagesSlice,
  recipeToList,
  recipeToListTwo,
  userId,
} from "@/utils/tests/ConstantRecipe";
import { deleteRecipe, getRecipeList } from "@/services/recipes";
import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount } from "@dxp-feed/gigya";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import DeleteRecipe from "@/templates/recipes/_components/DeleteRecipe";
import {
  setFavourites,
  setModifiedRecipeList,
} from "@/utils/redux/recipes/addtolistSlice";
import { getfetchFavouritesRecipes } from "@/utils/redux/recipes/recipeSlice/actions";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
jest.spyOn(console, "warn").mockImplementation(() => {});
jest.spyOn(console, "error").mockImplementation(() => {});
jest.spyOn(console, "log").mockImplementation(() => {});
// Mocks
jest.mock("@/utils/hooks/reactUseCustomHooks", () => {
  const actual = jest.requireActual("@/utils/hooks/reactUseCustomHooks");
  return {
    __esModule: true,
    ...actual,
    useAppSelector: jest.fn(),
    useAppDispatch: jest.fn(() => jest.fn()),
    useNetwork: jest.fn(() => true),
  };
});

jest.mock("@/utils/redux/recipes/recipeSlice/actions", () => ({
  ...jest.requireActual("@/utils/redux/recipes/recipeSlice/actions"),
  getfetchFavouritesRecipes: Object.assign(jest.fn(), {
    typePrefix: "/favourites",
    pending: { type: "/favourites/pending" },
    fulfilled: { type: "/favourites/fulfilled" },
    rejected: { type: "/favourites/rejected" },
  }),
}));

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken",
  () => ({
    useGigyaToken: jest.fn(),
  })
);

jest.mock("@/utils/redux/recipes/addtolistSlice/actions", () => {
  const actual = jest.requireActual(
    "@/utils/redux/recipes/addtolistSlice/actions"
  );
  return {
    ...actual,
    deleteRecipeAction: Object.assign(jest.fn(), {
      typePrefix: "recipes/deleteRecipes",
      pending: { type: "recipes/deleteRecipes/pending" },
      fulfilled: { type: "recipes/deleteRecipes/fulfilled" },
      rejected: { type: "recipes/deleteRecipes/rejected" },
    }),
  };
});
const mockResetLoginParams = jest.fn();
const MockLists = `/* {"response":{"data":[{"id":"10217","list_name":"saasd (2)","recipes":[]},{"id":"10219","list_name":"list2","recipes":[{"recipe_id":"56869"}]}]}} */`;
jest.mock("@/utils/redux/recipes/addtolistSlice", () => ({
  ...jest.requireActual("@/utils/redux/recipes/addtolistSlice"),
  setModifiedRecipeList: jest.fn(),
}));
beforeEach(() => {
  (getRecipeList as jest.Mock).mockReturnValue(MockLists);
  (deleteRecipe as jest.Mock).mockReturnValue({
    message: "Deleted 1 recipe(s) successfully.",
    deletedCount: 1,
    recipeList: "70022",
    recipeIds: ["115821"],
    status: 200,
  });
  (algoliaClient as jest.Mock).mockReturnValue(mockAlgoliaClient);
  (useGigya as jest.Mock).mockReturnValue(gigyaMockData);
  (useGigyaAccount as jest.Mock).mockReturnValue({
    loadSSO: jest.fn(),
    isAuthorized: jest.fn().mockReturnValue({ userLoggedIn: true, U: userId }),
  });
  (useGigyaToken as jest.Mock).mockReturnValue({
    idToken: "mock-token",
    resetLoginParams: mockResetLoginParams,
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
      addRecipeToList: {
        modifiedRecipeList: [
          { id: "list1", name: "List One", recipes: [] },
          { id: "list2", name: "List Two", recipes: [] },
        ],
      },
    })
  );
});

afterEach(() => {
  jest.clearAllMocks();
});

// Render helper
const renderComponent = (overrideProps = {}) =>
  renderWithStore(
    <DeleteRecipe
      updaterecipeByListId={() => jest.fn()}
      selectedList={[
        {
          title: "Sweet ‘n Salty Holiday Ornaments",
          recipe_id: "115821",
          list_id: "70022",
        },
      ]}
      resetTheSelectedRecipe={() => jest.fn()}
      selectedRecipeList={{
        id: "70022",
        list_name: "saasd",
        recipes: [
          {
            recipe_id: "115821",
          },
          {
            recipe_id: "115908",
          },
        ],
        index: 0,
      }}
    />
  );

// Test suite
describe("Delete Recipe", () => {
  it("render Delete button", async () => {
    renderComponent();
    const button = screen.getByLabelText(
      "Delete your 1 selected recipes from the saasd list"
    );
    expect(button).toBeInTheDocument();
  });

  it("opens the modal when Delete button is clicked", async () => {
    renderComponent();

    // Find and click the Delete button
    const deleteButton = screen.getByLabelText(
      "Delete your 1 selected recipes from the saasd list"
    );
    await userEvent.click(deleteButton);

    // Expect the modal (dialog) to appear
    const modal = await screen.findByRole("dialog");
    expect(modal).toBeInTheDocument();

    // Optionally, check if modal text is present
    expect(
      within(modal).getByText(/Are you sure to delete/i)
    ).toBeInTheDocument();
  });

  it("opens the modal and clicks Cancel", async () => {
    renderComponent();

    // Click Delete button
    const deleteButton = screen.getByLabelText(
      "Delete your 1 selected recipes from the saasd list"
    );
    await userEvent.click(deleteButton);

    // Check modal opens with confirmation text
    const modalText = await screen.findByText(
      /Are you sure to delete this recipes from the list\?/i
    );
    expect(modalText).toBeInTheDocument();

    // Check recipe name is shown
    expect(
      screen.getByText("Sweet ‘n Salty Holiday Ornaments")
    ).toBeInTheDocument();

    // Click Cancel button
    const cancelButton = screen.getByText(/^Cancel$/);
    expect(cancelButton).toBeInTheDocument();
    await userEvent.click(cancelButton);

    // Optional: confirm modal closes
    await waitFor(() => {
      expect(
        screen.queryByText(
          /Are you sure to delete this recipes from the list\?/i
        )
      ).not.toBeInTheDocument();
    });
  });

  it("opens the modal and clicks Yes, I'm sure", async () => {
    (useNetwork as jest.Mock).mockReturnValue(true);
    renderComponent();

    // Click Delete button
    const deleteButton = screen.getByLabelText(
      "Delete your 1 selected recipes from the saasd list"
    );
    await userEvent.click(deleteButton);

    // Check modal opens
    const modalText = await screen.findByText(
      /Are you sure to delete this recipes from the list\?/i
    );
    expect(modalText).toBeInTheDocument();

    // Click Confirm button
    const confirmButton = screen.getByText(/Yes, I'm sure/i);
    expect(confirmButton).toBeInTheDocument();
    await userEvent.click(confirmButton);
  });

  it("opens the modal and clicks Yes, I'm sure but offline", async () => {
    (useNetwork as jest.Mock).mockReturnValue(false);
    renderComponent();

    // Click Delete button
    const deleteButton = screen.getByLabelText(
      "Delete your 1 selected recipes from the saasd list"
    );
    await userEvent.click(deleteButton);

    // Check modal opens
    const modalText = await screen.findByText(
      /Are you sure to delete this recipes from the list\?/i
    );
    expect(modalText).toBeInTheDocument();

    // Click Confirm button
    const confirmButton = screen.getByText(/Yes, I'm sure/i);
    expect(confirmButton).toBeInTheDocument();
    await userEvent.click(confirmButton);
  });

  it("calls delete button is clicked and confirms deletion", async () => {
    // Mock is online
    (useNetwork as jest.Mock).mockReturnValue(true);

    // Mock thunk resolution
    (deleteRecipeAction as unknown as jest.Mock).mockImplementation(() =>
      Promise.resolve({
        type: "recipes/deleteRecipes/fulfilled",
        payload: { status: 200 },
      })
    );

    // Mock dispatch that supports async thunk
    const mockDispatch: any = jest.fn((action: any) => {
      if (typeof action === "function") {
        return action(mockDispatch);
      }
      return action;
    });
    (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    // Mock selector values
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selectorFn: any) =>
      selectorFn({
        gigyaslice: gigyaMockData,
        AemModalSlice: MockAemFetchedData,
        MealPlan: mockMealPlan,
        mealPlanMessageSlice: MockMealMessages,
        messageSlice: MockMessagesSlice,
        RecipeToList: recipeToList,
        favouritesRecipeSlice: MockFavouritesRecipeSlice,
        addRecipeToList: {
          modifiedRecipeList: [
            { id: "123", list_name: "saasd", recipes: [{ id: "r1" }] },
          ],
        },
      })
    );

    renderComponent();

    const deleteButton = screen.getByLabelText(
      "Delete your 1 selected recipes from the saasd list"
    );
    await userEvent.click(deleteButton);

    const modalText = await screen.findByText(
      /Are you sure to delete this recipes from the list\?/i
    );
    expect(modalText).toBeInTheDocument();

    expect(
      screen.getByText("Sweet ‘n Salty Holiday Ornaments")
    ).toBeInTheDocument();

    const confirmButton = screen.getByText(/Yes, I'm sure/i);
    expect(confirmButton).toBeInTheDocument();
    await userEvent.click(confirmButton);

    await waitFor(() => {
      expect(deleteRecipeAction).toHaveBeenCalled();
    });
  });

  it("calls setFavourites for FAVOURITES list", async () => {
    (useNetwork as jest.Mock).mockReturnValue(true);
    (deleteRecipeAction as unknown as jest.Mock).mockImplementation(() =>
      Promise.resolve({
        type: "recipes/deleteRecipes/fulfilled",
        payload: { status: 200 },
      })
    );

    renderWithStore(
      <DeleteRecipe
        updaterecipeByListId={() => jest.fn()}
        selectedList={[
          { title: "Recipe A", recipe_id: "115821", list_id: "FAVOURITES" },
        ]}
        resetTheSelectedRecipe={() => jest.fn()}
        selectedRecipeList={{
          id: "FAVOURITES",
          list_name: "FAVOURITES",
          recipes: [{ recipe_id: "115821" }, { recipe_id: "222222" }],
          index: 0,
        }}
      />
    );

    await userEvent.click(screen.getByLabelText(/Delete your/i));
    await userEvent.click(await screen.findByText(/Yes, I'm sure/i));

    await waitFor(() => {
      expect(deleteRecipeAction).toHaveBeenCalledWith(
        expect.objectContaining({
          recipeIds: ["115821"],
          recipeList: "FAVOURITES",
          token: "mock-token",
        })
      );
    });
    expect(setModifiedRecipeList).toHaveBeenCalled();
  });
  it("calls delete button is clicked and got 500 status", async () => {
    (useNetwork as jest.Mock).mockReturnValue(true);
    (deleteRecipeAction as unknown as jest.Mock).mockImplementation(() =>
      Promise.resolve({
        type: "recipes/deleteRecipes/fulfilled",
        payload: { status: 500 },
      })
    );

    renderWithStore(
      <DeleteRecipe
        updaterecipeByListId={() => jest.fn()}
        selectedList={[
          { title: "Recipe A", recipe_id: "115821", list_id: "FAVOURITES" },
        ]}
        resetTheSelectedRecipe={() => jest.fn()}
        selectedRecipeList={{
          id: "FAVOURITES",
          list_name: "FAVOURITES",
          recipes: [{ recipe_id: "115821" }, { recipe_id: "222222" }],
          index: 0,
        }}
      />
    );

    await userEvent.click(screen.getByLabelText(/Delete your/i));
    await userEvent.click(await screen.findByText(/Yes, I'm sure/i));
  });

  it("handles 401 status from getfetchFavouritesRecipes for FAVOURITES list", async () => {
    // Mock is online
    (useNetwork as jest.Mock).mockReturnValue(true);

    // Mock deleteRecipeAction success
    (deleteRecipeAction as unknown as jest.Mock).mockImplementation(() =>
      Promise.resolve({
        type: "recipes/deleteRecipes/fulfilled",
        payload: { status: 200 },
      })
    );

    // Mock getfetchFavouritesRecipes returning 401
    (getfetchFavouritesRecipes as unknown as jest.Mock).mockImplementation(() =>
      Promise.resolve({
        type: "/favourites/fulfilled",
        payload: { status: 401 },
      })
    );

    // Mock dispatch
    const mockDispatch: any = jest.fn((action: any) => {
      if (typeof action === "function") {
        return action(mockDispatch);
      }
      return action;
    });
    (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    // Mock resetTheSelectedRecipe
    const mockResetTheSelectedRecipe = jest.fn();

    renderWithStore(
      <DeleteRecipe
        updaterecipeByListId={() => jest.fn()}
        selectedList={[
          { title: "Recipe A", recipe_id: "115821", list_id: "FAVOURITES" },
        ]}
        resetTheSelectedRecipe={mockResetTheSelectedRecipe}
        selectedRecipeList={{
          id: "FAVOURITES",
          list_name: "FAVOURITES",
          recipes: [{ recipe_id: "115821" }, { recipe_id: "222222" }],
          index: 0,
        }}
      />
    );

    // Click Delete button
    await userEvent.click(screen.getByLabelText(/Delete your/i));

    // Click Confirm button
    await userEvent.click(await screen.findByText(/Yes, I'm sure/i));

    await waitFor(() => {
      expect(getfetchFavouritesRecipes).toHaveBeenCalled();
      expect(mockResetLoginParams).toHaveBeenCalled();
      // expect(mockResetTheSelectedRecipe).toHaveBeenCalled();
      // expect(setToastMessage).not.toHaveBeenCalled();
    });
  });

  it("calls delete button is clicked for branch coverage", async () => {
    // Mock is online
    (useNetwork as jest.Mock).mockReturnValue(true);

    // Mock thunk resolution
    (deleteRecipeAction as unknown as jest.Mock).mockImplementation(() =>
      Promise.resolve({
        type: "recipes/deleteRecipes/fulfilled",
        payload: { status: 200 },
      })
    );

    // Mock dispatch that supports async thunk
    const mockDispatch: any = jest.fn((action: any) => {
      if (typeof action === "function") {
        return action(mockDispatch);
      }
      return action;
    });
    (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    // Mock selector values
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selectorFn: any) =>
      selectorFn({
        gigyaslice: gigyaMockData,
        AemModalSlice: {
          deleteRecipe:null
        },
        MealPlan: mockMealPlan,
        mealPlanMessageSlice: MockMealMessages,
        messageSlice: MockMessagesSlice,
        RecipeToList: recipeToListTwo,
        favouritesRecipeSlice: MockFavouritesRecipeSlice,
        addRecipeToList: {
          modifiedRecipeList: [
            { id: "123", list_name: "saasd", recipes: [{ id: "r1" }] },
          ],
        },
      })
    );
    const renderComponents = (overrideProps = {}) =>
  renderWithStore(
    <DeleteRecipe
      updaterecipeByListId={() => jest.fn()}
      selectedList={[
       
      ]}
      resetTheSelectedRecipe={() => jest.fn()}
      selectedRecipeList={{
        id: "70022",
        list_name: "saasd",
        recipes: [
          {
            recipe_id: "115821",
          },
          {
            recipe_id: "115908",
          },
        ],
        index: 0,
      }}
    />
  );

renderComponents()

    const deleteButton = screen.getByText(
      "Delete Recipe"
    );
    await userEvent.click(deleteButton);
    // expect(modalText).toBeInTheDocument();

    // expect(
    //   screen.getByText("Sweet ‘n Salty Holiday Ornaments")
    // ).toBeInTheDocument();

    // const confirmButton = screen.getByText(/Yes, I'm sure/i);
    // expect(confirmButton).toBeInTheDocument();
    // await userEvent.click(confirmButton);

    // await waitFor(() => {
    //   expect(deleteRecipeAction).toHaveBeenCalled();
    // });
  });
});
