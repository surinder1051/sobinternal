import "@/utils/tests/mockSetup"; // Must be on top
import { screen, waitFor, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import { renderWithStore } from "@/utils/tests/test-utils";
import { setCookieWithExpiry } from "@/helpers/useCommonFunctions";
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
import DeleteRecipe from "@/templates/recipes/_components/DeleteRecipe";
import RecipeListCard from "@/templates/recipes/UI/RecipeListCard";
import RecipeCardMealPlanLoginPopup from "@/templates/recipes/_components/RecipeCardMealPlanLoginPopup";
import { useLogin } from "@/helpers/useCommonFunctions";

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

jest.mock("@/helpers/useCommonFunctions", () => ({
  useLogin: jest.fn(),
  setCookieWithExpiry: jest.fn(),
}));

const setCookieWithExpiryMock = jest.fn();

const MockLists = `/* {"response":{"data":[{"id":"10217","list_name":"saasd (2)","recipes":[]},{"id":"10219","list_name":"list2","recipes":[{"recipe_id":"56869"}]}]}} */`;
const loadLoginMock = jest.fn();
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
  (useLogin as jest.Mock).mockReturnValue({
    loadLogin: loadLoginMock,
  });
  (setCookieWithExpiry as jest.Mock).mockImplementation(
    setCookieWithExpiryMock
  );
});

afterEach(() => {
  jest.clearAllMocks();
});

// Render helper
const renderComponent = (overrideProps = {}) =>
  renderWithStore(
    <RecipeCardMealPlanLoginPopup
      isRecipeCardLoginModalOpen={true}
      closeLoginModal={() => jest.fn()}
      recipeId={123679}
    />
  );

// Test suite
describe("Meal plan login popup", () => {
  it("Render popup", async () => {
    renderComponent();
    const modal = screen.getByRole("dialog");
    expect(modal).toBeInTheDocument();
    const utils = within(modal);
    expect(utils.getByText("Save Your Meal Plan!")).toBeInTheDocument();
    expect(utils.getByText("Log in now to:")).toBeInTheDocument();
    expect(
      utils.getByText("Add recipes to the Meal Plan.")
    ).toBeInTheDocument();
    expect(
      utils.getByText("Create and organize a new Meal Plan.")
    ).toBeInTheDocument();
    expect(
      utils.getByText("Add recipes to your Meal Plan.")
    ).toBeInTheDocument();
    expect(
      utils.getByRole("button", { name: /Login \/ Register/i })
    ).toBeInTheDocument();
  });

  it("click on close modal", async () => {
    renderComponent();

    const closeButton = screen.getByRole("button", { name: /close modal/i });
    await userEvent.click(closeButton);
  });

  it("Click on Login button", async () => {
    renderComponent();

    const loginButton = screen.getByRole("button", {
      name: /login \/ register/i,
    });
    await userEvent.click(loginButton);
  });

  it("Cases to cover the branches", async () => {
    // Override useAppSelector and useGigya to simulate logged-out user
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        gigyaslice: gigyaMockData,
        AemModalSlice: {
          aemMealPlanPopupData: {
            saveYourMealPlanHeading: null,
            closeModalAriaLabel: null,
            saveYourMealPlanDescription: {
              html: null,
            },
            loginRegisterButton: null,
          },
        },
        MealPlan: mockMealPlan,
        mealPlanMessageSlice: MockMealMessages,
        messageSlice: MockMessagesSlice,
        RecipeToList: recipeToList,
        favouritesRecipeSlice: MockFavouritesRecipeSlice,
      })
    );

     renderComponent();
  
    const loginButton = screen.getByRole("button", {
      name: /login \/ register/i,
    });
    await userEvent.click(loginButton);
  });
});
