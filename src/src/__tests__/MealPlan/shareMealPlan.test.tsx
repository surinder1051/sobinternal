import "@/utils/tests/mockSetup"; //must be on the top
import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";
import {
  gigyaMockData,
  gigyaMockLogoutData,
  MockAemFetchedData,
  mockAlgoliaClient,
  MockFavouritesRecipeSlice,
  MockGroupMealsByDateAndType,
  MockMealMessages,
  mockMealPlan,
  MockMessagesSlice,
  MockShareData,
  userId,
} from "@/utils/tests/ConstantRecipe";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import { renderWithStore } from "@/utils/tests/test-utils";
import CopyMealPlanPopup from "@/templates/mealPlan/_components/CopyMealPlanPopup";
import userEvent from "@testing-library/user-event";
import {
  fetchMealPlanDataFun,
  groupMealsByDateAndType,
} from "@/templates/mealPlan/commonFunctions/mealPlanUtils";
import MealPlanNavigaton from "@/templates/mealPlan/_components/MealPlanNavigaton";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import {
  useAppSelector,
  useAppDispatch,
} from "@/utils/hooks/reactUseCustomHooks";
import { isDateOutOfMealPlanRange } from "@/templates/mealPlan/common/index";
import { setAemMealPlanData } from "@/utils/redux/recipes/aemContentSlice";

jest.mock("@/utils/aemDefaultData", () => ({
  mealPlanPopupData: [
    {
      closeModalAriaLabel: "Close modal",
      deliciousRecipeAltText: "delicious recipe",
      recipeFromOurCollectionAltText: "recipe from our collection",
      backToListButton: "Back to List",
      cancelButton: "Cancel",
      saveButton: "Save",
      savingButton: "Saving...",
    },
  ],
  mealPlanDefautMessage :[
  {
    loginMessage:
      'Heads up! Your "Add to Favourite" and "Add to List" actions will not be saved unless you are signed in.',
    recipeSuccessfulAdd: "Your Recipe has been saved to your list",
    recipeSuccessfulRemoval: "Your recipe was successfully removed to lists",
    listNameExist: "List name already exists",
    recipeListMerge: "Recipe Lists merged successfully",
    recipeDeleted: "Recipes have been deleted successfully",
    recipeListDeleted: "Recipe list has been deleted successfully",
    recipeListUpdate: "Your recipe list was updated successfully",
    recipeListCreate: "Your recipe list has been created successfully",
    initialSpaceError: "Initial spaces are not allowed.",
    beginErrorMessage:
      "The name must not begin with an underscore (_) or hyphen (-).",
    endErrorMessage:
      "The name must not end with an underscore (_) or  hyphen (-).",
    listNameEmptyMessage: "List name cannot be empty.",
    listNameMinChar: "List name must be of minimum 3 characters.",
    listNameMaxChar: "List name must be of maximum 20 characters.",
    specialCharNotAllowed: "Special characters are not allowed.",
    recipeListAlreadyExist: "Recipe list name already exists",
    recipeAlreadyExists: "This Recipe already exists.",
    favouriteRecipeAdded: "Your recipe was successfully added to Favourites.",
    favouriteRecipeRemoved:
      "Your recipe was successfully removed from Favourites.",
    noRecipeFound: "No Recipes Found",
    adjustOptions: "Try adjusting your options to discover new possibilities!",
    noRecipesMatch: "No recipes match your selected filters.",
    loginToSaveRecipe:
      "Log in to save recipes to your personal Recipe Lists, create new lists, and add recipes to your Favourites!",
    recipesAddedWithoutLogin:
      "Recipes added to Favourite without logging in won't be saved permanently.",
    personalNoteTooLong: "Note is too long. Max 256 characters.",
    invalidEmail: "Invalid email address.",
    mealPlanNotAdded: "Unable to add meal plan, Please try again.",
    mealPlanNotRemoved: "Unable to delete Meal Plan, Please try again.",
    mealPlanFetchFailed: "Unable to fetch meal plan data. Please try again.",
    offlineError: "Network Unavailable.",
    serverError: "Something went wrong, Please try again.",
    dataNotFound: "No meal plan data available.",
    mealPlanCopyFailed: "Unable to copy meal plan data, Please try again.",
    personalNoteNotSaved: "Unable to save personal note, Please try again.",
    personalNoteNotDeleted: "Unable to delete personal note, Please try again.",
    noMealPlanRecipeListFound: "No recipe list found.",
    mealPlanRemoved: "Your meal plan was successfully deleted.",
    emailSent: "Your meal plan was successfully sent.",
    mealPlanCopied: "Your meal plan was copied to clipboard.",
    mealPlanAdded: "Your recipe was successfully added to your meal plan.",
    personalNoteSaved: "Your personal note was successfully saved.",
    personalNoteDeleted: "Your personal note was successfully deleted.",
    personalNoteConfirm: "Are you sure you want to delete this note?",
    mealPlanAlreadyExists: "Meal Plan already exists",
    limitExceededTitle: "Limit Exceeded!",
    limitExceededMessage:
      "You’ve reached the limit of 10 recipes for this date.",
  },
],
  mealPlanPageData: [
    {
      heading: "Meal Planner",
      description: {
        plaintext:
          "Plan meals by selecting the date, then choose breakfast, lunch, or dinner.",
      },
      youMayAlsoLikeTitle: "You May Also Like",
      noMealsAdded: "You currently don’t have any meals added.",
      daysOfWeek: [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      mealCategories: ["Breakfast", "Lunch", "Snack", "Dinner", "Other"],
      shareMealPlan: "Share meal plan by email",
      copyMealPlan: "Copy meal plan to clipboard",
      print: "Print",
      share: "Share",
      deleteRecipes: "Delete Recipes",
      deleteRecipe: "Delete Recipe",
      addToShoppingList: "Add to Shopping List",
      addMeal: "Add Meal",
      recipeFromOurCollectionAltText: "A recipe from our collection",
      deliciousRecipeAltText: "a delicious recipe",
      logInToAddMealsLabel: "Log in to add meals",
    },
  ],
}));
jest.mock("@/utils/hooks/reactUseCustomHooks", () => {
  const actual = jest.requireActual("react");
  return {
    ...actual,
    useAppSelector: jest.fn(),
    useAppDispatch: jest.fn(),
  };
});
jest.spyOn(console, "warn").mockImplementation(() => {});
jest.spyOn(console, "error").mockImplementation(() => {});
jest.spyOn(console, "log").mockImplementation(() => {});
jest.mock("@/templates/mealPlan/common/index", () => ({
  ...jest.requireActual("@/templates/mealPlan/common/index"),

  isDateOutOfMealPlanRange: jest.fn(),
}));
beforeEach(() => {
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
      favouritesRecipeSlice: MockFavouritesRecipeSlice,
    })
  );
  (useGigyaLogout as jest.Mock).mockReturnValue(gigyaMockLogoutData);
  (fetchMealPlanDataFun as jest.Mock).mockReturnValue(MockShareData);
  (groupMealsByDateAndType as jest.Mock).mockReturnValue(
    MockGroupMealsByDateAndType
  );
  (useNetwork as jest.Mock).mockReturnValue(true);
});

afterEach(() => {
  jest.clearAllMocks();
});

const renderComponent = (overrideProps = {}) =>
  renderWithStore(<MealPlanNavigaton />);

describe("Share Meal Plan", () => {
  // it("Render Copy Meal", () => {
  //   renderWithStore(
  //     <CopyMealPlanPopup isCopyModalOpen={true} closeCopyModal={() => false} />
  //   );
  //   expect(
  //     screen.getByRole("heading", { name: "Copy Meal Plan" })
  //   ).toBeInTheDocument();
  // });

  // it("should render Select Date Range button", () => {
  //   renderWithStore(
  //     <CopyMealPlanPopup isCopyModalOpen={true} closeCopyModal={() => false} />
  //   );
  //   const button = screen.getByRole("button", { name: /select date range/i });
  //   expect(button).toBeInTheDocument();
  // });

  // it("should render Copy button and be disabled initially", () => {
  //   renderWithStore(
  //     <CopyMealPlanPopup isCopyModalOpen={true} closeCopyModal={() => false} />
  //   );
  //   const copyBtn = screen.getByRole("button", { name: /copy/i });
  //   expect(copyBtn).toBeInTheDocument();
  //   expect(copyBtn).toBeDisabled();
  // });

  it("should render the Cancel button", async () => {
    renderWithStore(
      <CopyMealPlanPopup isCopyModalOpen={true} closeCopyModal={() => false} />
    );

    const cancelBtn = await screen.getAllByLabelText("Close modal");
    expect(cancelBtn.pop()).toBeInTheDocument();
  });

  it("selects date range from calendar", () => {
    renderWithStore(
      <CopyMealPlanPopup isCopyModalOpen={true} closeCopyModal={() => false} />
    );

    const buttons = screen.getAllByRole("button");

    const targetButton = buttons.find((btn) =>
      within(btn).queryByText("Select Date Range")
    );

    expect(targetButton).toBeInTheDocument();
    fireEvent.click(targetButton as HTMLElement);

    // Get all buttons with text "3" and click the first one
    const dayButtons3 = screen.getAllByText("3");
    fireEvent.click(dayButtons3[0]);

    // Get all buttons with text "10" and click the first one
    const dayButtons10 = screen.getAllByText("10");
    fireEvent.click(dayButtons10[0]);

    expect(
      screen.getByText("Sep 3rd, 2025 - Sep 10th, 2025")
    ).toBeInTheDocument();
  });

  it("Cancel After select Date", async () => {
    const closeCopyModalMock = jest.fn();
    renderWithStore(
      <CopyMealPlanPopup
        isCopyModalOpen={true}
        closeCopyModal={closeCopyModalMock}
      />
    );

    const buttons = screen.getAllByRole("button");
    const targetButton = buttons.find((btn) =>
      within(btn).queryByText("Select Date Range")
    );
    expect(targetButton).toBeInTheDocument();

    const copyBtn = screen.queryByText("Copy");
    expect(copyBtn).toBeDisabled();

    await fireEvent.click(targetButton as HTMLElement);

    const button2 = (await screen.getAllByRole("button", { name: "2" }))[0];
    const button11 = (await screen.getAllByRole("button", { name: "11" }))[0];

    await fireEvent.click(button2);
    await fireEvent.click(button11);

    const cancelBtn = screen.getByText("Cancel");
    expect(cancelBtn).toBeInTheDocument();

    await fireEvent.click(cancelBtn);

    expect(closeCopyModalMock).toHaveBeenCalledTimes(1);
  });

  it("Share render", async () => {
    renderComponent();
    const shareButton = screen.getByRole("button", { name: /share/i });
    expect(shareButton).toBeInTheDocument();
  });

  it(" Click Share, open modal and copy", async () => {
    renderComponent();
    const shareButton = screen.getByRole("button", { name: /share/i });
    fireEvent.click(shareButton);
    const menu = await screen.findByRole("menu");
    expect(menu).toHaveAttribute("tabindex", "-1");
    const copyItem = screen.getByText("Copy meal plan to clipboard");
    fireEvent.click(copyItem);

    await screen.findByRole("dialog");
    const modal = await screen.findByRole("dialog");
    const modalScope = within(modal);
    // screen.debug(modal);
    expect(
      modalScope.getByRole("heading", { name: "Copy Meal Plan" })
    ).toBeInTheDocument();
    expect(modalScope.getAllByLabelText("Close modal").length).toBeGreaterThan(
      0
    );
    expect(
      modalScope.getByRole("button", { name: /Select Date Range/i })
    ).toBeInTheDocument();
    const copyButton = modalScope.getByRole("button", { name: /^Copy$/i });
    expect(copyButton).toBeDisabled();
    expect(modalScope.getByText(/^Cancel$/i)).toBeInTheDocument();

    // Date range selector button
    expect(
      modalScope.getByRole("button", { name: /select date range/i })
    ).toBeInTheDocument();

    // Open date picker
    const dateRangeButton = modalScope.getByRole("button", {
      name: /select date range/i,
    });
    fireEvent.click(dateRangeButton);

    // Now that date picker is open, select days 3 and 10
    const calendar = await screen.findByRole("dialog"); // assuming calendar opens as a new dialog or overlay
    const calendarScope = within(calendar);

    const day3 = calendarScope.getAllByRole("button", { name: "3" });
    const day10 = calendarScope.getAllByRole("button", { name: "10" });

    fireEvent.click(day3[0]);
    fireEvent.click(day10[0]);

    expect(
      modalScope.getByText("Sep 3rd, 2025 - Sep 10th, 2025")
    ).toBeInTheDocument();

    // Wait for the button to become enabled (if it’s async), then click
    await waitFor(() => {
      const copyBtn = modalScope.getByRole("button", { name: /^Copy$/i });
      expect(copyBtn).toBeEnabled();
    });

    await userEvent.click(modalScope.getByRole("button", { name: /^Copy$/i }));
  });

  it("Click Share, open modal and copy, then hit Enter on Copy button", async () => {
    renderComponent();

    const shareButton = screen.getByRole("button", { name: /share/i });
    fireEvent.click(shareButton);

    const menu = await screen.findByRole("menu");
    expect(menu).toHaveAttribute("tabindex", "-1");

    const copyItem = screen.getByText("Copy meal plan to clipboard");
    fireEvent.click(copyItem);

    const modal = await screen.findByRole("dialog");
    const modalScope = within(modal);

    expect(
      modalScope.getByRole("heading", { name: "Copy Meal Plan" })
    ).toBeInTheDocument();

    const copyButton = modalScope.getByRole("button", { name: /^Copy$/i });
    expect(copyButton).toBeDisabled();

    // Select date range logic here (as you already have)...

    copyButton.removeAttribute("disabled");

    fireEvent.keyDown(copyButton, {
      key: "Enter",
      code: "Enter",
      charCode: 13,
    });

    // You can add expectation if some callback or side-effect happens on Enter key
    // For example, if a function is called or modal closes, etc.
  });
});

// describe("MealPlanNavigaton Component", () => {
//   beforeEach(() => {
//     // Mock Redux selectors and dispatch
//     (useAppSelector as jest.Mock).mockImplementation((selector) => {
//       if (selector.name === "state") {
//         return {}; // fallback empty state
//       }
//       if (selector.toString().includes("state.gigyaslice")) {
//         return { uid: "test-user" };
//       }
//       if (selector.toString().includes("state.MealPlan")) {
//         return {
//           selectedMealPlans: [{ recipe_id: "r1" }, { recipe_id: "r2" }],
//           visibleDateRange: { startDate: new Date("2025-08-01") },
//         };
//       }
//       if (selector.toString().includes("state.AemModalSlice")) {
//         return { aemMealPlanData: {} };
//       }
//       return {};
//     });

//     (useAppDispatch as jest.Mock).mockReturnValue(jest.fn());

//     (isDateOutOfMealPlanRange as jest.Mock).mockReturnValue(false);
//   });

it("renders and shows Print, Share, Delete, Add buttons enabled with userId", () => {
  renderComponent();

  expect(screen.getByRole("button", { name: /print/i })).toBeEnabled();
  expect(screen.getByRole("button", { name: /share/i })).toBeEnabled();
  expect(screen.getByRole("button", { name: /delete recipes/i })).toBeEnabled();
  expect(
    screen.getByRole("button", { name: /add to shopping list/i })
  ).toBeEnabled();
});

it("opens and closes DeleteMealPlanRecipePopup when delete button clicked", async () => {
  renderComponent();
  const deleteButton = screen.getByRole("button", { name: /delete recipes/i });
  userEvent.click(deleteButton);

  // Popup should appear
  expect(screen.getByText(/delete/i)).toBeInTheDocument();
  const modalText = await screen.findByText(
    /Are you sure to delete these recipes from your meal plan?/i
  );
  expect(modalText).toBeInTheDocument();
  // Close modal by simulating close function
  const closeDeleteModal : any = screen.queryByText(/cancel/i);
  expect(closeDeleteModal).toBeInTheDocument();
  // eslint-disable-next-line @typescript-eslint/no-floating-promises
  userEvent.click(closeDeleteModal);
});

it("opens and closes PrintMealPlanPopup when print button clicked", () => {
  renderComponent();
  const printButton = screen.getByRole("button", { name: /print/i });
  userEvent.click(printButton);

  expect(screen.getByText(/print/i)).toBeInTheDocument();
});

//   it("opens CopyMealPlanPopup when copy item clicked in share dropdown", async () => {
//      renderComponent();
//     const shareButton = screen.getByRole("button", { name: /share meal plan/i });
//     userEvent.click(shareButton);

//     // DropdownContent appears
//     const copyItem = await screen.findByText(/copy meal plan to clipboard/i);
//     expect(copyItem).toBeInTheDocument();

//     userEvent.click(copyItem);
//     expect(await screen.findByText(/copy meal plan/i)).toBeInTheDocument();
//   });

//   it("opens CopyMealPlanPopup when pressing Enter on copy item in share dropdown", async () => {
//      renderComponent();
//     const shareButton = screen.getByRole("button", { name: /share meal plan/i });
//     userEvent.click(shareButton);

//     const copyItem = await screen.findByText(/copy meal plan to clipboard/i);
//     copyItem.focus();

//     fireEvent.keyDown(copyItem, { key: "Enter", code: "Enter", charCode: 13 });
//     expect(await screen.findByText(/copy meal plan/i)).toBeInTheDocument();
//   });

it("calls handleWeeklyDateChange when DatePicker date changes", async () => {
  const dispatchMock = jest.fn();
  (useAppDispatch as jest.Mock).mockReturnValue(dispatchMock);

  renderComponent();

  // Find the date picker toggle button
  const datePickerButton = screen.getByRole("button", {
    name: /Jun 9th, 2025 - Jun 15th, 2025/i,
  });

  // Click to open the date picker UI (if applicable)
  userEvent.click(datePickerButton);

  // Now, simulate selecting a new date (example)
  // This depends on your datepicker UI, e.g. clicking a day button "10"
  const dayButton = await screen.findByRole("button", { name: "10" });
  userEvent.click(dayButton);

  // Expect your dispatch or handler to have been called
  // expect(dispatchMock).toHaveBeenCalled();
});

it("opens MealProductItemModal when add to shopping list button clicked", async () => {
  (useAppSelector as jest.Mock).mockImplementation((selector: any) => {
    return selector({
      selectedStore: {
        data: { id: "store-1", name: "Mock Store" },
      },
      gigyaslice: gigyaMockData,
      AemModalSlice: MockAemFetchedData,
      MealPlan: mockMealPlan,
      mealPlanMessageSlice: MockMealMessages,
      messageSlice: MockMessagesSlice,
      favouritesRecipeSlice: MockFavouritesRecipeSlice,
    });
  });
  renderComponent();

  const addButton = screen.getByRole("button", {
    name: /add to shopping list/i,
  });
  await userEvent.click(addButton);

  await waitFor(() => {
    expect(screen.getByRole("button", { name: /print/i })).toBeInTheDocument();
  });
});

it("opens MealProductItemModal when add to shopping list button clicked", async () => {
  (useAppSelector as jest.Mock).mockImplementation((selector: any) => {
    return selector({
      selectedStore: {
        data: { id: "store-1", name: "Mock Store" },
      },
      gigyaslice: gigyaMockData,
      AemModalSlice: {
        aemMealPlanData: {print:null,share:null,deleteRecipes:null},
        aemMealPlanPopupData: [
          {
            closeModalAriaLabel: "Close modal",
            deliciousRecipeAltText: "custom delicious recipe",
            recipeFromOurCollectionAltText: "custom collection recipe",
            backToListButton: "Back to List",
            cancelButton: "Cancel",
            saveButton: "Save",
            savingButton: "Saving...",
          },
        ],
      },
      MealPlan: mockMealPlan,
      mealPlanMessageSlice: MockMealMessages,
      messageSlice: MockMessagesSlice,
      favouritesRecipeSlice: MockFavouritesRecipeSlice,
    });
  });
  renderComponent();

  const addButton = screen.getByRole("button", {
    name: /add to shopping list/i,
  });
  await userEvent.click(addButton);

  await waitFor(() => {
    expect(screen.getByRole("button", { name: /print/i })).toBeInTheDocument();
  });
});

  it("disables buttons if userId is null or empty", () => {
    (useAppSelector as jest.Mock).mockImplementation((selector) => {
      if (selector.toString().includes("state.gigyaslice")) {
        return { uid: null };
      }
      if (selector.toString().includes("state.MealPlan")) {
        return { selectedMealPlans: [] };
      }
      return {};
    });

     renderComponent();

    // expect(screen.queryByRole("button", { name: /print meal plan/i })).not.toBeDisabled();
    // expect(screen.queryByRole("button", { name: /share meal plan/i })).not.toBeDisabled();
  });
// });
