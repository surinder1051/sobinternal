import "@/utils/tests/mockSetup"; //must be on the top
import {
  act,
  fireEvent,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import "@testing-library/jest-dom";
import MealPlanCard from "@/templates/mealPlan/_components/MealPlanCard";
import {
  baseProps,
  gigyaMockData,
  gigyaMockLogoutData,
  mealCardMockData,
  MockAemFetchedData,
  mockAlgoliaClient,
  MockFavouritesRecipeSlice,
  mockFetchjson,
  mockGetRecipeList,
  MockMealMessages,
  mockMealPlan,
  MockMessagesSlice,
  mockSearchRecipe,
  recipeToList,
  userId,
} from "@/utils/tests/ConstantRecipe";
import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";
import { renderWithStore } from "@/utils/tests/test-utils";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import { getRecipeList } from "@/services/recipes";
import { fetchSafeJson } from "@/utils/apiResponse";
import { searchBySingleIndex } from "@/services/algolia";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";


jest.mock("@/services/algolia", () => ({
  searchBySingleIndex: jest.fn(),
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
  (searchBySingleIndex as jest.Mock).mockResolvedValue(mockSearchRecipe);
  (useNetwork as jest.Mock).mockReturnValue(true);
  jest.spyOn(console, "warn").mockImplementation(() => {});
  jest.spyOn(console, "error").mockImplementation(() => {});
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

  it("should open the 'Add Meal' modal and verify 'You are Planning' text", async () => {
    renderComponent();

    const addMealButton = screen.getByRole("button", { name: /Add Meal/i });
    fireEvent.click(addMealButton);

    const lists = screen.getByTestId("add-meal-list");
    const breakfastItem = within(lists).getByText("Breakfast");
    fireEvent.click(breakfastItem);

    const modal = await screen.findByRole("dialog");
    const modalScope = within(modal);

    expect(modalScope.getByText("You are Planning")).toBeInTheDocument();
  });

  it("should open the meal type dropdown and show all options with correct selection", async () => {
    renderComponent();

    const addMealButton = screen.getByRole("button", { name: /Add Meal/i });
    fireEvent.click(addMealButton);

    const lists = screen.getByTestId("add-meal-list");
    const breakfastItem = within(lists).getByText("Breakfast");
    fireEvent.click(breakfastItem);

    const modal = await screen.findByRole("dialog");
    const modalScope = within(modal);

    const listbox = modalScope.getByRole("listbox");
    expect(listbox).toBeVisible();

    const options = within(listbox).getAllByRole("option");
    expect(options).toHaveLength(5);

    expect(options[0]).toHaveTextContent("Breakfast");
    expect(options[1]).toHaveTextContent("Lunch");
    expect(options[2]).toHaveTextContent("Snack");
    expect(options[3]).toHaveTextContent("Dinner");
    expect(options[4]).toHaveTextContent("Other");

    expect(options[0]).toHaveAttribute("aria-selected", "true");
    for (let i = 1; i < options.length; i++) {
      expect(options[i]).toHaveAttribute("aria-selected", "false");
    }
  });

  it("should allow user to search for recipes using the input field", async () => {
    jest.useFakeTimers();

    renderComponent();

    const addMealButton = screen.getByRole("button", { name: /Add Meal/i });
    fireEvent.click(addMealButton);

    const lists = screen.getByTestId("add-meal-list");
    const breakfastItem = within(lists).getByText("Breakfast");
    fireEvent.click(breakfastItem);

    const modal = await screen.findByRole("dialog");
    const modalScope = within(modal);

    await act(async () => {
      jest.advanceTimersByTime(600);
    });
    const input = modalScope.getByPlaceholderText(/search/i);
    expect(input).toBeInTheDocument();
    const links = modalScope.getAllByRole('link', { name: /browse recipes/i });
    expect(links.length).toBeGreaterThan(0);

    const addButton = modalScope.getByRole('button', { name: /add from my recipe lists/i });
    expect(addButton).toBeInTheDocument();

    const saveButton = modalScope.getByRole('button', { name: /save/i });
    expect(saveButton).toBeDisabled();

    const cancelButton = modalScope.getByRole('button', { name: /cancel/i });
    expect(cancelButton).toBeInTheDocument();

    fireEvent.focus(input);

    fireEvent.change(input, { target: { value: "chicken" } });

    await waitFor(() => {
      expect(input).toHaveValue("chicken");
    });
  });
});
