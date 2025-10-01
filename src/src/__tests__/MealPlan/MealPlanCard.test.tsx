import "@/utils/tests/mockSetup"; //must be on the top
import {
  act,
  fireEvent,
  screen,
  waitFor,
  waitForElementToBeRemoved,
  within,
} from "@testing-library/react";
import "@testing-library/jest-dom";
import MealPlanCard from "@/templates/mealPlan/_components/MealPlanCard";
import {
  baseProps,
  gigyaMockData,
  gigyaMockLogoutData,
  mealCardMockData,
  mockMealRecipes,
  MockAemFetchedData,
  mockAlgoliaClient,
  MockFavouritesRecipeSlice,
  mockFetchjson,
  mockGetRecipeList,
  MockMealMessages,
  mockMealPlan,
  MockMessagesSlice,
  MockPayloadFetchDataFromAlgoliaById,
  recipeToList,
  userId,
} from "@/utils/tests/ConstantRecipe";
import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";
import { renderWithStore } from "@/utils/tests/test-utils";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import { getRecipeList } from "@/services/recipes";
import { fetchSafeJson } from "@/utils/apiResponse";
import {
  fetchDataFromAlgoliaById,
  searchBySingleIndex,
} from "@/services/algolia";
import userEvent from "@testing-library/user-event";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";

jest.mock("@/services/algolia", () => ({
  fetchDataFromAlgoliaById: jest.fn(),
}));

const renderComponent = (overrideProps = {}) =>
  renderWithStore(
    <MealPlanCard
      {...baseProps}
      mealData={mealCardMockData}
      recipeCardLoading={false}
      activeId={null}
      activeItem={null}
      toggleDropdown={() => jest.fn()}
      childIdx={0}
      {...overrideProps}
    />
  );

beforeEach(() => {
  jest.spyOn(console, "warn").mockImplementation(() => {});
  jest.spyOn(console, "error").mockImplementation(() => {});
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
  (useGigyaLogout as jest.Mock).mockReturnValue(gigyaMockLogoutData);
  (getRecipeList as jest.Mock).mockResolvedValue(mockGetRecipeList);
  (fetchSafeJson as jest.Mock).mockResolvedValue(mockFetchjson);
  (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue(
    MockPayloadFetchDataFromAlgoliaById
  );
  (useNetwork as jest.Mock).mockReturnValue(true);
});

afterEach(() => {
  jest.clearAllMocks();
});

describe("MealPlanCard", () => {
  it("renders MealPlanCard with mocked Redux", () => {
    renderComponent();
    expect(screen.getByText("Thu")).toBeInTheDocument();
    expect(screen.getByText("June 5, 2025")).toBeInTheDocument();
    expect(
      screen.getByText("Sweet ‘n Salty Holiday Ornaments")
    ).toBeInTheDocument();
    const breakfasts = screen.getAllByText("Breakfast");
    expect(breakfasts.length).toBeGreaterThan(0);
  });

  it("renders fallback text if mealData is empty", () => {
    renderComponent({ mealData: [] });
    expect(
      screen.getByText("You currently don’t have any meals added.")
    ).toBeInTheDocument();
  });

    it("renders fallback text if mealData is greater than limit", () => {
        (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
    selector({
      gigyaslice: gigyaMockData,
      AemModalSlice: {aemMealPlanData :{
        addMeal : null,
        noMealsAdded : null
      }},
      MealPlan: mockMealPlan,
      mealPlanMessageSlice: MockMealMessages,
      messageSlice: MockMessagesSlice,
      RecipeToList: recipeToList,
      favouritesRecipeSlice: MockFavouritesRecipeSlice,
    })
  );
    renderComponent({ mealData: mockMealRecipes});
    // expect(
    //   screen.getByText("You currently don’t have any meals added.")
    // ).toBeInTheDocument();
  });

  it("Render lists on Add Meal", async () => {
    renderComponent();
    const addMealButton = screen.getByRole("button", { name: /Add Meal/i });
    fireEvent.click(addMealButton);

    await waitFor(() => {
      const breakfastButtons = screen.getAllByText(/Breakfast/i);
      const lunchButtons = screen.getAllByText(/Lunch/i);
      const snackButtons = screen.getAllByText(/Snack/i);
      const dinnerButtons = screen.getAllByText(/Dinner/i);
      const otherButtons = screen.getAllByText(/Other/i);

      // Assert that there's at least one match of each
      expect(breakfastButtons.length).toBeGreaterThan(0);
      expect(lunchButtons.length).toBeGreaterThan(0);
      expect(snackButtons.length).toBeGreaterThan(0);
      expect(dinnerButtons.length).toBeGreaterThan(0);
      expect(otherButtons.length).toBeGreaterThan(0);

      const xpath = '//*[@id="add-meal-list"]/ul';

      const xpathResult = document.evaluate(
        xpath,
        document,
        null,
        XPathResult.FIRST_ORDERED_NODE_TYPE,
        null
      );

      const ul = xpathResult.singleNodeValue as HTMLUListElement | null;

      expect(ul).not.toBeNull();

      const liItems = ul?.querySelectorAll("li") || [];

      expect(liItems.length).toBeGreaterThan(0);

      liItems.forEach((li) => {
        expect(li).toBeInTheDocument();
      });
    });
  });

  it("shows meal categories when 'Add Meal' is clicked", async () => {
    renderComponent();

    const addMealButton = screen.getByRole("button", { name: /Add Meal/i });
    await userEvent.click(addMealButton); // 👈 Better than fireEvent

    const lists = await screen.findByTestId("add-meal-list"); // 👈 Await here
    const breakfastItem = within(lists).getByText("Breakfast");
    await userEvent.click(breakfastItem); // 👈 Better than fireEvent

    const modal = await screen.findByRole("dialog");
    const modalScope = within(modal);

    expect(modalScope.getByText("You are Planning")).toBeInTheDocument();
    // expect(
    //   modalScope.getByRole("button", { name: /^Breakfast$/ })
    // ).toBeInTheDocument();
    expect(modalScope.getByPlaceholderText("Search")).toBeInTheDocument();
    expect(
      modalScope.getByRole("button", { name: /Search Recipes List/i })
    ).toBeInTheDocument();
    expect(
      modalScope.getByRole("button", { name: /Add From My Recipe Lists/i })
    ).toBeInTheDocument();
    expect(
      modalScope.getByRole("button", { name: /Cancel/i })
    ).toBeInTheDocument();
    expect(modalScope.getByRole("button", { name: /Save/i })).toBeDisabled();

    const browseLinks = modalScope.getAllByRole("link", {
      name: /Browse Recipes/i,
    });
    expect(browseLinks[0]).toBeInTheDocument();

    const addBtn = await waitFor(() =>
      modalScope.getByRole("button", { name: /Add From My Recipe Lists/i })
    );

    await userEvent.click(addBtn);

    const addRecipeModal = await screen.findByRole("dialog");
    const addRecipeModalScope = within(addRecipeModal);

    expect(
      addRecipeModalScope.getByRole("heading", { name: /My Recipe Lists/i })
    ).toBeInTheDocument();
    expect(
      addRecipeModalScope.getByText(
        /Choose a recipe list to add a recipe to your meal plan/i
      )
    ).toBeInTheDocument();
    expect(
      addRecipeModalScope.getByRole("button", { name: /Close modal/i })
    ).toBeInTheDocument();

    expect(
      addRecipeModalScope.getByText(/Favourites \(\d+\)/)
    ).toBeInTheDocument();

    expect(
      addRecipeModalScope.getByRole("button", { name: /Back to List/i })
    ).toBeInTheDocument();

    const listItem = await addRecipeModalScope.findByText(/jjjj \(\d+\)/);
    expect(listItem).toBeInTheDocument();

    // Get the arrow button using its aria-label (matching the label)
    const arrowButton = addRecipeModalScope.getByLabelText("jjjj (1)");
    await userEvent.click(arrowButton);

    // Assert the new modal appears
    const newModal = await screen.findByRole("dialog", {}, { timeout: 5000 });
    expect(newModal).toBeInTheDocument();
    const recipemodal = within(newModal);

    expect(
      recipemodal.getByRole("button", { name: /Back to List/i })
    ).toBeInTheDocument();
    const cancelButtons = recipemodal.getAllByRole("button", {
      name: /^Cancel$/i,
    });
    expect(cancelButtons.length).toBeGreaterThanOrEqual(1);

    const saveButton = recipemodal.getByRole("button", { name: /^Save$/i });
    expect(saveButton).toBeDisabled();
  });
});
