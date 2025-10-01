import "@/utils/tests/mockSetup";
import { screen, waitFor, within, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import { renderWithStore } from "@/utils/tests/test-utils";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import CreateRecipesList from "@/templates/recipes/_components/CreateRecipesList";
import { getRecipeList } from "@/services/recipes";
import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount } from "@dxp-feed/gigya";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import {
  MockFavRecipeList,
  MockRecipeData,
} from "@/utils/tests/aemConstantData";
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
jest.spyOn(console, "log").mockImplementation(() => {});
jest.spyOn(console, "warn").mockImplementation(() => {});
jest.spyOn(console, "error").mockImplementation(() => {});
jest.mock("@/services/recipes", () => ({
  getRecipeList: {
    recipeListData: [],
  },
}));

jest.mock("@dxp-feed/algolia", () => ({
  algoliaClient: jest.fn(),
}));

jest.mock("@dxp-feed/gigya", () => ({
  useGigya: jest.fn(),
  useGigyaAccount: jest.fn(),
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  ...jest.requireActual("@/utils/hooks/reactUseCustomHooks"),
  useAppSelector: jest.fn(),
  useAppDispatch: jest.fn(() => jest.fn()),
}));

jest.mock("@/templates/recipes/common/commonRecipeFunctions/useNetwork", () =>
  jest.fn()
);

const renderComponent = () =>
  renderWithStore(
    <CreateRecipesList
      recipeData={MockRecipeData}
      recipeList={MockFavRecipeList}
      closeAllModal={jest.fn()}
      hideAddToFavModal={jest.fn()}
    />
  );

beforeEach(() => {
  (window as any).SalesforceInteractions = {
    init: jest.fn(),
    ConsentStatus: {
      OptOut: "OptOut",
    },
  };
  (getRecipeList as jest.Mock).mockReturnValue(MockFavRecipeList);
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
      RecipeToList: {
        modifiedRecipeList: [{ id: "123", list_name: "List Name" }],
        originalRecipeList: [{ id: "123", list_name: "List Name" }],
        recipeList: [],
      },
      favouritesRecipeSlice: MockFavouritesRecipeSlice,
    })
  );
  (useNetwork as jest.Mock).mockReturnValue(true);
});

afterEach(() => {
  jest.clearAllMocks();
});

describe("CreateRecipesList", () => {
  it("renders and opens modal on button click", async () => {
    renderComponent();
    const button = screen.getByRole("button", { name: /Create New List/i });
    expect(button).toBeInTheDocument();
    await userEvent.click(button);
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
  });

  it("focuses input when modal opens", async () => {
    renderComponent();
    await userEvent.click(
      screen.getByRole("button", { name: /Create New List/i })
    );
    const input = await screen.findByPlaceholderText(
      MockAemFetchedData.aemRecipeModelData?.placeholderText
    );
    await waitFor(() => expect(input).toHaveFocus());
  });

  it("displays validation error on invalid input", async () => {
    renderComponent();
    await userEvent.click(
      screen.getByRole("button", { name: /Create New List/i })
    );
    const input = await screen.findByPlaceholderText(
      MockAemFetchedData.aemRecipeModelData?.placeholderText
    );
    await userEvent.type(input, "  ");
    const errorText = await screen.findByText((content) =>
      content.toLowerCase().includes("initial spaces")
    );
    expect(errorText).toBeInTheDocument();
  });

  it("enables Save button when valid input is entered", async () => {
    renderComponent();

    const openModalBtn = screen.getByRole("button", {
      name: /create new list/i,
    });
    await userEvent.click(openModalBtn);

    const input = await screen.findByPlaceholderText(
      MockAemFetchedData.aemRecipeModelData?.placeholderText
    );

    await userEvent.clear(input);
    await userEvent.type(input, "My Recipe List");

    const saveBtn = screen.getByRole("button", { name: "save" }); // uses aria-label
    expect(saveBtn).not.toBeDisabled();
  });

  it("toggles edit mode on edit icon click", async () => {
    (window as any).SalesforceInteractions = {
      init: jest.fn(),
      sendEvent: jest.fn(),
      ConsentStatus: {
        OptIn: "OptIn",
        OptOut: "OptOut",
      },
    };

    // Mock dispatch before render
    const mockDispatch = jest.fn().mockReturnValue({
      payload: { data: { id: "123", list_name: "List Name" } },
    });
    jest
      .spyOn(Hooks, "useAppDispatch")
      .mockReturnValue(
        mockDispatch as unknown as ReturnType<typeof Hooks.useAppDispatch>
      );

    renderComponent();

    // Open moda
    await userEvent.click(
      screen.getByRole("button", { name: /Create New List/i })
    );

    const input = await screen.findByPlaceholderText(
      MockAemFetchedData.aemRecipeModelData?.placeholderText
    );

    await userEvent.type(input, "List Name");

    // Use more specific match
    const saveButton = screen.getByRole("button", { name: /^save$/i });
    await userEvent.click(saveButton);

    const editIcon = await screen.findByLabelText(/edit/i);
    expect(editIcon).toBeInTheDocument();

    await userEvent.click(editIcon);

    const editInput = await screen.findByPlaceholderText(
      MockAemFetchedData.aemRecipeModelData?.placeholderText
    );
    expect(editInput).toBeInTheDocument();
  });

  it("checks recipe checkbox and deletes", async () => {
    renderComponent();
    await userEvent.click(
      screen.getByRole("button", { name: /create new list/i })
    );

    const checkbox = await screen.findByRole("checkbox");
    await userEvent.click(checkbox);

    const deleteBtn = await screen.findByRole("button", {
      name: /delete my recipe list/i,
    });
    await userEvent.click(deleteBtn);

    const emptyText = await screen.findByText(/this list has no recipes/i);
    expect(emptyText).toBeInTheDocument();
  });

  it("shows validation and disables save button when input invalid", async () => {
    renderComponent();
    await userEvent.click(
      screen.getByRole("button", { name: /create new list/i })
    );

    const input = await screen.findByPlaceholderText(
      MockAemFetchedData.aemRecipeModelData?.placeholderText
    );
    await userEvent.clear(input);
    await userEvent.type(input, "!@#invalid list");

    const saveButton = screen.getByRole("button", { name: /^save$/i });
    expect(saveButton).toBeDisabled();

    const validationMessage = await screen.findByText(
      /special characters are not allowed/i
    );
    expect(validationMessage).toBeInTheDocument();
  });

  it("opens modal even if user is not logged in", async () => {
    (useGigyaAccount as jest.Mock).mockReturnValueOnce({
      loadSSO: jest.fn(),
      isAuthorized: jest.fn().mockReturnValue({ userLoggedIn: false }),
    });

    renderComponent();
    const button = screen.getByRole("button", { name: /create new list/i });
    await userEvent.click(button);

    // Modal should open regardless of login
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
  });

  it("does not show delete button if no recipes selected", async () => {
    renderComponent();
    await userEvent.click(
      screen.getByRole("button", { name: /create new list/i })
    );

    const deleteButton = screen.queryByRole("button", {
      name: /delete my recipe list/i,
    });
    expect(deleteButton).not.toBeInTheDocument();
  });

  it("should open and close the modal", async () => {
    renderComponent();
    const openModalBtn = screen.getByRole("button", {
      name: /create new list/i,
    });
    await userEvent.click(openModalBtn);
    // Modal should now be open with a close button visible
    const closeButton = screen.getByRole("button", { name: /close modal/i });
    expect(closeButton).toBeInTheDocument();

    // Close modal
    await userEvent.click(closeButton);

    await waitFor(() => {
      expect(
        screen.queryByRole("button", { name: /close modal/i })
      ).not.toBeInTheDocument();
    });
  });

  it("should update recipeByListId when addedRecipetoList is called", async () => {
    renderComponent();

    // 1. Open the modal
    const openModalBtn = screen.getByRole("button", {
      name: /create new list/i,
    });
    await userEvent.click(openModalBtn);

    // 2. Enter list name
    const input = screen.getByPlaceholderText("Type here...");
    fireEvent.change(input, { target: { value: "My Custom List" } });
    expect(input).toHaveValue("My Custom List");

    const saveButton = screen.getByRole("button", { name: /^save$/i });
    await userEvent.click(saveButton);

    const recipes = await screen.findAllByRole("img", { name: /recipes/i });
    expect(recipes.length).toBeGreaterThan(0);

    expect(recipes.length).toBeGreaterThan(0);

    await userEvent.click(recipes[0]);

    const saveRecipeListBtn = screen.getByRole("button", {
      name: /save recipe list/i,
    });
    await userEvent.click(saveRecipeListBtn);
  });

  it("if recipedata coooking  deatils not present", async () => {
    renderWithStore(
      <CreateRecipesList
        recipeData={{
          ...MockRecipeData,
          cooking: {
            skillLevel: "very easy",
            prepTime: 25,
            marinateTime: null,
            inactiveTime: null,
            inactiveTimeLabel: "",
            inactiveTimeIconUrl: "cook-time-icon",
            inactiveTime2: null,
            inactiveTimeLabel2: "",
            inactiveTimeIcon2Url: "cook-time-icon",
            totalTime: null,
          },
        }}
        recipeList={[MockFavRecipeList]}
        closeAllModal={jest.fn()}
        hideAddToFavModal={jest.fn()}
      />
    );
    await userEvent.click(
      screen.getByRole("button", { name: /create new list/i })
    );

    // const deleteButton = screen.queryByRole("button", {
    //   name: /delete my recipe list/i,
    // });
    // expect(deleteButton).not.toBeInTheDocument();
  });

  it("if userId not present along with other data", async () => {
    (useGigyaAccount as jest.Mock).mockReturnValue({
      loadSSO: jest.fn(),
      isAuthorized: jest.fn().mockReturnValue({ userLoggedIn: false, U: null }),
    });
    renderWithStore(
      <CreateRecipesList
        recipeData={{
          ...MockRecipeData,
          cooking: {
            skillLevel: "very easy",
            prepTime: 25,
            marinateTime: null,
            inactiveTime: null,
            inactiveTimeLabel: "",
            inactiveTimeIconUrl: "cook-time-icon",
            inactiveTime2: null,
            inactiveTimeLabel2: "",
            inactiveTimeIcon2Url: "cook-time-icon",
            totalTime: null,
          },
        }}
        recipeList={[MockFavRecipeList]}
        closeAllModal={jest.fn()}
        hideAddToFavModal={jest.fn()}
      />
    );
    await userEvent.click(
      screen.getByRole("button", { name: /create new list/i })
    );

    // const deleteButton = screen.queryByRole("button", {
    //   name: /delete my recipe list/i,
    // });
    // expect(deleteButton).not.toBeInTheDocument();
  });

   it("close create new recipe list", async () => {
    (useGigyaAccount as jest.Mock).mockReturnValue({
      loadSSO: jest.fn(),
      isAuthorized: jest.fn().mockReturnValue({ userLoggedIn: false, U: null }),
    });
    renderWithStore(
      <CreateRecipesList
        recipeData={{
          ...MockRecipeData,
          cooking: {
            skillLevel: "very easy",
            prepTime: 25,
            marinateTime: null,
            inactiveTime: null,
            inactiveTimeLabel: "",
            inactiveTimeIconUrl: "cook-time-icon",
            inactiveTime2: null,
            inactiveTimeLabel2: "",
            inactiveTimeIcon2Url: "cook-time-icon",
            totalTime: null,
          },
        }}
        recipeList={[MockFavRecipeList]}
        closeAllModal={jest.fn()}
        hideAddToFavModal={jest.fn()}
      />
    );

    const createNew = screen.getByRole("button", { name: /create new list/i });
          expect(createNew).toBeInTheDocument();
    await userEvent.click(
      screen.getByRole("button", { name: /create new list/i })
    );
 const closeBtn = document.querySelector(".icon-close");
    expect(closeBtn).toBeTruthy();

    if (closeBtn) {
      await userEvent.click(closeBtn);
    }
    // const deleteButton = screen.queryByRole("button", {
    //   name: /delete my recipe list/i,
    // });
    // expect(deleteButton).not.toBeInTheDocument();
  });
});
