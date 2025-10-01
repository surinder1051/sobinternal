import "@/utils/tests/mockSetup";
import { screen, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import { renderWithStore } from "../../utils/tests/test-utils";

import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import { MockFavCardData, MockSelectDeleteList } from "../../utils/tests/aemConstantData";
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
} from "../../utils/tests/ConstantRecipe";
import { getRecipeList } from "@/services/recipes";
import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount } from "@dxp-feed/gigya";
import FavouriteListCard from "@/templates/recipes/UI/Cards/FavouriteListCard";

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
});

afterEach(() => {
  jest.clearAllMocks();
});

// Render helper
const renderComponent = (overrideProps = {}) =>
  renderWithStore(
    <FavouriteListCard
      favourite={MockFavCardData.favourite}
      selectedRecipeList={MockFavCardData.selectedRecipeList}
      handleLabelClick={jest.fn()}
      {...overrideProps}
    />
  );

describe("FavouriteListCard", () => {
  it("renders the component correctly with default props", () => {
    renderComponent();
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toBeInTheDocument();
    expect(checkbox).toBeChecked();
    expect(checkbox).toBeDisabled();
    expect(
      screen.getByText("Favourites (10) Open My Recipe List")
    ).toBeInTheDocument();
    expect(screen.getByText("Default")).toBeInTheDocument();
  });

  it("triggers handleLabelClick on icon-sidepanel click when Uid is present", async () => {
    const handleLabelClick = jest.fn();
    renderComponent({ handleLabelClick });
    const iconSidePanel = screen.getByText(
      "Favourites (10) Open My Recipe List"
    );
    await userEvent.click(iconSidePanel);
    expect(handleLabelClick).toHaveBeenCalledWith(
      expect.any(Object),
      MockFavCardData.favourite,
      1
    );
  });

  it("triggers handleLabelClick on Enter key press when Uid is present", async () => {
    const handleLabelClick = jest.fn();
    renderComponent({ handleLabelClick });
    const iconSidePanel = screen.getByText(
      "Favourites (10) Open My Recipe List"
    );
    await userEvent.type(iconSidePanel, "{enter}");
    expect(handleLabelClick).toHaveBeenCalledWith(
      expect.any(Object),
      MockFavCardData.favourite,
      1
    );
  });

  it("does not trigger handleLabelClick on click when Uid is absent", async () => {
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        gigyaslice: { uid: null },
        AemModalSlice: MockAemFetchedData,
        MealPlan: mockMealPlan,
        mealPlanMessageSlice: MockMealMessages,
        messageSlice: MockMessagesSlice,
        RecipeToList: recipeToList,
        favouritesRecipeSlice: MockFavouritesRecipeSlice,
      })
    );
    const handleLabelClick = jest.fn();
    renderComponent({ handleLabelClick });
    const iconSidePanel = screen.getByText(
      "Favourites (10) Open My Recipe List"
    );
    await userEvent.click(iconSidePanel);
    expect(handleLabelClick).not.toHaveBeenCalled();
    expect(iconSidePanel).toHaveClass("sr-only");
    expect(iconSidePanel).not.toHaveClass("cursor-pointer");
  });

  it("applies correct styles when selectedRecipeList.id matches favourite.id", () => {
    const selectedRecipeList = { id: MockFavCardData.favourite.id };
    renderComponent({ selectedRecipeList });
    const iconSidePanel = screen.getByText(
      "Favourites (10) Open My Recipe List"
    );
    expect(iconSidePanel).toHaveClass("sr-only");
  });

  it("renders correctly when favourite is falsy", () => {
    renderComponent({ favourite: null });
    const iconSidePanel = screen.getByText("Favourites (0) Open My Recipe List");
    expect(iconSidePanel).toHaveClass("sr-only");
    expect(iconSidePanel).not.toHaveClass("cursor-pointer");
    // expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
  });

  it("does not render Badge when aemModalData.default is absent", () => {
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        gigyaslice: gigyaMockData,
        AemModalSlice: { aemRecipeModelData: {} },
        MealPlan: mockMealPlan,
        mealPlanMessageSlice: MockMealMessages,
        messageSlice: MockMessagesSlice,
        RecipeToList: recipeToList,
        favouritesRecipeSlice: MockFavouritesRecipeSlice,
      })
    );
    renderComponent();
    expect(screen.queryByText("Default")).not.toBeInTheDocument();
  });

  it("falls back to FAVOURITES when favourite.list_name is absent", () => {
    const favourite = { ...MockFavCardData.favourite, list_name: undefined };
    renderComponent({ favourite });
    expect(
      screen.getByText("Favourites (10) Open My Recipe List")
    ).toBeInTheDocument();
  });

  it("renders correctly when favourite.recipes is undefined", () => {
    const favourite = { ...MockFavCardData.favourite, recipes: undefined };
    renderComponent({ favourite });
    expect(
      screen.getByText(`${MockFavCardData.favourite.list_name} (0) Open My Recipe List`)
    ).toBeInTheDocument();
  });

 it("renders tooltip with correct content", async () => {
  renderComponent();

  // Find the tooltip trigger via role and attribute
  const tooltipTrigger = screen.getByRole("button", {
    hidden: true, // allow if it's visually hidden but still in DOM
  });
  expect(tooltipTrigger).toBeInTheDocument();
  expect(tooltipTrigger).toHaveAttribute("aria-describedby", "tooltip");

  // Hover to trigger tooltip
  await userEvent.hover(tooltipTrigger);

  // Assert tooltip content
  const tooltipContent = await screen.findByText(
    MockAemFetchedData.aemRecipeModelData.favoriteToolTip
  );
  expect(tooltipContent).toBeInTheDocument();
});

});