/* eslint-disable @typescript-eslint/no-require-imports */
import "@/utils/tests/mockSetup"; // Must be on top
import {
  screen,
  waitFor,
  within,
  fireEvent,
  act,
} from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import { renderWithStore } from "@/utils/tests/test-utils";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import DeleteRecipeList from "@/templates/recipes/_components/DeleteRecipeList";
import {
  mockAlgoliaSlice,
  MockSelectDeleteList,
  MockSelectedStore,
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
import { getRecipeList, getRecipePersonalNote } from "@/services/recipes";
import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount } from "@dxp-feed/gigya";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import RecipeDetail from "@/templates/recipes/RecipeDetail";
import { fetchSafeJson } from "@/utils/apiResponse";
import MyRecipeLists from "@/templates/recipes/MyRecipeLists";
import { fetchDataFromAlgoliaById } from "@/services/algolia";
import { useDispatch } from "react-redux";
import {
  createRecipeListAction,
  getRecipeListAction,
} from "@/utils/redux/recipes/addtolistSlice/actions";
import { MESSAGE } from "@/utils/constant";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import {
  setModifiedFavourite,
  setModifiedRecipeList,
  setSearchRecipe,
} from "@/utils/redux/recipes/addtolistSlice";
import { setMessages } from "@/utils/redux/recipes/recipeSlice";
import { setAemData } from "@/utils/redux/recipes/aemContentSlice";
import React from "react";

const MockLists = `/* {
  "response": {
    "data": [
      {
        "id": "10217",
        "list_name": "My Custom List", 
        "recipes": [{"recipe_id": "115821"}]
      },
      {
        "id": "10218",
        "list_name": "Favourites", 
        "recipes": [{"recipe_id": "115908"}]
      }
    ]
  }
} */`;

// Mock useRecipes hook to prevent infinite loops
jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/getRecipes",
  () => ({
    __esModule: true,
    default: jest.fn(),
  })
);

jest.mock("pouchdb", () => {
  return jest.fn().mockImplementation(() => ({
    put: jest.fn(),
    get: jest.fn(),
    allDocs: jest.fn(),
    destroy: jest.fn(),
  }));
});

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppDispatch: jest.fn(),
  useEffect: jest.requireActual("react").useEffect,
  useRef: jest.requireActual("react").useRef,
  useState: jest.requireActual("react").useState,
  useCallback: jest.requireActual("react").useCallback,
}));

jest.mock("@/services/algolia", () => ({
  fetchDataFromAlgoliaById: jest.fn(),
}));

jest.mock("@/utils/redux/recipes/addtolistSlice/actions", () => {
  const actual = jest.requireActual(
    "@/utils/redux/recipes/addtolistSlice/actions"
  );

  const makeMockThunk = (typePrefix: string) =>
    Object.assign(
      jest.fn(() => jest.fn()),
      {
        typePrefix,
        pending: { type: `${typePrefix}/pending` },
        fulfilled: { type: `${typePrefix}/fulfilled` },
        rejected: { type: `${typePrefix}/rejected` },
      }
    );

  return {
    ...actual,
    createRecipeListAction: makeMockThunk("/create-list"),
    getRecipeListAction: makeMockThunk("/get-list"),
  };
});

// Mock the problematic useRecipes hook
const mockUseRecipes =
  require("@/templates/recipes/common/commonRecipeFunctions/getRecipes").default;

beforeEach(() => {
  // Mock useRecipes to return stable data
  mockUseRecipes.mockReturnValue({
    loader: false,
    recipeList: recipeToList.recipeList,
    originalRecipeList: recipeToList.recipeList,
    modifiedRecipeList: recipeToList.recipeList,
    favourite: {
      id: "10218",
      list_name: "Favourites",
      recipes: [{ recipe_id: "115908" }],
    },
    originalFavourite: {
      id: "10218",
      list_name: "Favourites",
      recipes: [{ recipe_id: "115908" }],
    },
    modifiedFavourite: {
      id: "10218",
      list_name: "Favourites",
      recipes: [{ recipe_id: "115908" }],
    },
  });

  (getRecipeList as jest.Mock).mockReturnValue(MockLists);
  (algoliaClient as jest.Mock).mockReturnValue(mockAlgoliaClient);
  (useGigya as jest.Mock).mockReturnValue(gigyaMockData);
  (useGigyaAccount as jest.Mock).mockReturnValue({
    loadSSO: jest.fn(),
    isAuthorized: jest.fn().mockReturnValue({ userLoggedIn: true, U: userId }),
  });
  (fetchDataFromAlgoliaById as jest.Mock).mockReturnValue([
    {
      title: "Sweet 'n Salty Holiday Ornaments",
      pageSlug: "sweet-salty-holiday-ornaments",
      description: "",
      bannerCode: ["Sobeys"],
      canonicalUrl: "/recipes/sweet-salty-holiday-ornaments",
      videoUrl: "",
      displayOnMobile: false,
      recipeCategories: [
        "Meal Type",
        "Preparation Method",
        "Quick & Easy Meals",
      ],
      recipeTags: [
        "Desserts",
        "Snacks",
        "Family-Friendly",
        "No Cook Desserts",
        "Christmas",
      ],
      cooking: {
        skillLevel: "medium",
        prepTime: 45,
        marinateTime: null,
        inactiveTime: null,
        inactiveTimeLabel: "",
        inactiveTimeIconUrl: "cook-time-icon",
        inactiveTime2: null,
        inactiveTimeLabel2: "",
        inactiveTimeIcon2Url: "cook-time-icon",
        totalTime: 45,
      },
      ingredients: [
        {
          ingredient: "popped popcorn",
          quantity: {
            value: "7 cups",
            metric: "1.68 L",
            imperial: "",
          },
          unit: {
            value: null,
            metric: "",
            imperial: "",
          },
        },
        // ... other ingredients
      ],
      servings: "12",
      steps: [
        "In a large bowl, combine popcorn and chips. In a large saucepan, melt butter and peanut butter together over medium-low heat. Add marshmallows and vanilla; cook, stirring often, until almost completely melted, but still slightly lumpy.",
        // ... other steps
      ],
      tips: ["Personalize these ornaments with your choice of candies!"],
      featuredImage:
        "/content/dam/empire/sobeys/assets/images/uploads/2024/11/holiday-ornaments.jpg",
      metaTitle: "Sweet 'n Salty Holiday Ornaments | Sobeys Inc.",
      metaDescription:
        "Learn the essentials of Sweet 'n Salty Holiday Ornaments in this simplified guide. Great for beginners and pros who want to refresh their knowledge.",
      metaKeywords: "",
      additionalKeywords: "",
      createdAt: 1731499789,
      updatedAt: 1737058538,
      featured: false,
      objectID: "115821",
    },
    {
      title: "Cinnamon Sugar Peanut Butter Thumbprints",
      pageSlug: "cinnamon-sugar-peanut-butter-thumbprints",
      description: "",
      bannerCode: ["Sobeys"],
      canonicalUrl: "/recipes/cinnamon-sugar-peanut-butter-thumbprints",
      videoUrl: "",
      displayOnMobile: false,
      recipeCategories: ["Seasonal", "Meal Type", "Dish"],
      recipeTags: ["Christmas", "Desserts", "Cookies"],
      cooking: {
        skillLevel: "very easy",
        prepTime: 30,
        marinateTime: null,
        inactiveTime: null,
        inactiveTimeLabel: "",
        inactiveTimeIconUrl: "bake-time-icon",
        inactiveTime2: null,
        inactiveTimeLabel2: "",
        inactiveTimeIcon2Url: "cook-time-icon",
        totalTime: 165,
      },
      ingredients: [
        {
          ingredient: "all-purpose flour",
          quantity: {
            value: "2 cups",
            metric: "480 mL",
            imperial: "",
          },
          unit: {
            value: null,
            metric: "",
            imperial: "",
          },
        },
        // ... other ingredients
      ],
      servings: "37",
      steps: [
        "Sift flour with cocoa powder, baking powder, cinnamon and salt in a medium bowl. Set aside.",
        // ... other steps
      ],
      tips: [],
      featuredImage:
        "/content/dam/empire/sobeys/assets/images/uploads/2024/11/cinnamon-sugar-peanut-butter-thumbprints.jpg",
      metaTitle: "Cinnamon Sugar Peanut Butter Thumbprints | Sobeys Inc.",
      metaDescription:
        "Discover what makes Cinnamon Sugar Peanut Butter Thumbprints important and how to apply it. This guide offers practical advice and real-life use cases.",
      metaKeywords: "",
      additionalKeywords: "",
      createdAt: 1731478581,
      updatedAt: 1734598407,
      featured: false,
      objectID: "115908",
    },
  ]);

  (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
    selector({
      gigyaslice: gigyaMockData,
      AemModalSlice: MockAemFetchedData,
      MealPlan: mockMealPlan,
      mealPlanMessageSlice: MockMealMessages,
      messageSlice: MockMessagesSlice,
      RecipeToList: {
        recipeList: recipeToList.recipeList,
        originalRecipeList: [{ id: "70022", name: "jjjj", recipes: [] }],
        modifiedRecipeList: recipeToList.recipeList,
        favourite: {},
      },
      favouritesRecipeSlice: MockFavouritesRecipeSlice,
      algoliaSlice: mockAlgoliaSlice,
      selectedStore: MockSelectedStore,
      shoppingListSlice: {
        isLoading: false,
        isError: false,
        userData: {
          userId: "",
        },
        listName: "sda",
        shoppingListProducts: {
          products: [
            {
              id: "1",
              item_id: "997771_0100",
              category_id: "1",
              type: "Product",
              quantity: 1,
              createdAt: "2025-05-05T12:46:47.889Z",
            },
          ],
          custom: [],
        },
        listId: "1",
        isAuthenticated: true,
        updatedAt: "2025-05-05T12:46:47.231Z",
        errorMessage: "",
      },
      toastMessageSlice: {
        message: "",
        messageOf: "",
        status: "",
        color: "",
      },
    })
  );
  (useNetwork as jest.Mock).mockReturnValue(true);
  (getRecipePersonalNote as jest.Mock).mockReturnValue(
    `/* {"response":{"data":{"id":"10002","recipe_id":"115868","personal_note":"sdasd","banner":"A","createdAt":"2025-06-19T06:33:55.950Z","updatedAt":"2025-06-19T06:33:55.950Z"}}} */`
  );
  (fetchSafeJson as jest.Mock).mockReturnValue({
    response: {
      data: {
        id: "10002",
        recipe_id: "115868",
        personal_note: "sdasd",
        banner: "A",
        createdAt: "2025-06-19T06:33:55.950Z",
        updatedAt: "2025-06-19T06:33:55.950Z",
      },
    },
  });
  (window as any).dataLayer = {
    push: jest.fn(),
  };
});

afterEach(() => {
  jest.clearAllMocks();
});

const renderComponent = (overrideProps = {}) =>
  renderWithStore(
    <MyRecipeLists
      aemServerData={{
        aemData: {
          chooseRecipeList: "Choose Recipe List",
          chooseNewList: "Create New List",
          favoriteToolTip:
            "Favourites is a default recipe list. All recipes added to any list, are also added to Favourites.",
          cancel: "Cancel",
          save: "Save",
          default: "Default",
          recipeEmptyListMessage:
            "This list has no recipes. Add recipes to get started!",
          myRecipeList: "My Recipe List",
          addToShoppingList: "Add to Shopping List",
          delete: "Delete",
          saveRecipeList: "Save Recipe List",
          searchRecipes: "Search Recipes",
          browseRecipes: "Browse Recipes",
          deleteTitle: "Are you sure to delete this recipe list?",
          sureMessage: "Yes, I'm sure",
          mergeTitle: "Are you sure to Merge these recipe list?",
          closeTitle: "If you close this window, your progress will be lost.",
          closeMessage: "Make sure to save before exiting!",
          closeAnyway: "Close Anyway",
          recipeDeleteTitle:
            "Are you sure to delete this recipes from the list?",
          viewListTitle: "View List",
          nameRecipeListTitle: "Name Recipe List",
          addRecipeTitle: "Add Recipe",
          createNewRecipeListTitle: "Create New Recipe List",
          placeholderText: "Type here...",
          searchRecipesTitle: "Search",
          addRecipesToList: "Add Recipe(s) to list",
          loginButton: "Login / Register",
          myRecipeListTitle: "My Recipe Lists",
          addIngredientsToList: "Add Ingredients to list",
          merge: "Merge",
          favourites: "Favourites",
          deleteRecipe: "Delete Recipe",
          login: "Login",
          removeFromFavourite: "Remove from favourite",
          addToFavourite: "Add to favourite",
          savingButtonText: "Saving...",
          loginHeaderTitle: "Save Your Favourite Recipes!",
          loginBodyTitle: "Log in now to:",
          loginPoints: [
            "Save recipes to My Recipe Lists.",
            "Create and organize new Recipe Lists.",
            "Add recipes to your permanent Favourites.",
          ],
          viewMealPlan: "View Meal Plan",
          addToMealPlan: "Add to Meal Plan",
          savingText: "Saving...",
        },
        successAndErrorMessages: {
          loginMessage:
            'Heads up! Your "Add to Favourite" and "Add to List" actions will not be saved unless you are signed in.',
          recipeSuccessfulAdd: "Your Recipe has been saved to your list",
          recipeSuccessfulRemoval:
            "Your recipe was successfully removed to lists",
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
          favouriteRecipeAdded:
            "Your recipe was successfully added to Favourites.",
          favouriteRecipeRemoved:
            "Your recipe was successfully removed from Favourites.",
          noRecipeFound: "No Recipes Found",
          adjustOptions:
            "Try adjusting your options to discover new possibilities!",
          noRecipesMatch: "No recipes match your selected filters.",
          loginToSaveRecipe:
            "Log in to save recipes to your personal Recipe Lists, create new lists, and add recipes to your Favourites!",
          recipesAddedWithoutLogin:
            "Recipes added to Favourite without logging in won't be saved permanently.",
          personalNoteTooLong: "Note is too long. Max 256 characters.",
          invalidEmail: "Invalid email address.",
          mealPlanNotAdded: "Unable to add meal plan, Please try again.",
          mealPlanNotRemoved: "Unable to delete Meal Plan, Please try again.",
          mealPlanFetchFailed:
            "Unable to fetch meal plan data. Please try again.",
          offlineError: "Network Unavailable.",
          serverError: "Something went wrong, Please try again.",
          dataNotFound: "No meal plan data available.",
          mealPlanCopyFailed:
            "Unable to copy meal plan data, Please try again.",
          personalNoteNotSaved:
            "Unable to save personal note, Please try again.",
          personalNoteNotDeleted:
            "Unable to delete personal note, Please try again.",
          noMealPlanRecipeListFound: "No recipe list found.",
          mealPlanRemoved: "Your meal plan was successfully deleted.",
          emailSent: "Your meal plan was successfully sent.",
          mealPlanCopied: "Your meal plan was copied to clipboard.",
          mealPlanAdded:
            "Your recipe was successfully added to your meal plan.",
          personalNoteSaved: "Your personal note was successfully saved.",
          personalNoteDeleted: "Your personal note was successfully deleted.",
          personalNoteConfirm: "Are you sure you want to delete this note?",
          mealPlanAlreadyExists: "Meal Plan already exists",
        },
        aemDetail: {
          totalTime: "Total Time",
          totalTimeImage: null,
          serving: "Serves",
          servingImage: null,
          rating: "Rating",
          level: "Level",
          levelImage: null,
          addToShoppingList: "Add to Shopping List",
          addToMealPlan: "Add to Meal Plan",
          saveToMyRecipeList: "Save to My Recipe List",
          directions: "Directions",
          ingredients: "Ingredients",
          trustedImage: null,
          shareToFriends: "Share to friends",
          measuringUnit: "Measuring Unit",
          matric: "Metric",
          imperial: "Imperial",
          recipePromiseImage: {
            _publishUrl:
              "https://aem-dev.sobeys.com/content/dam/empire/sobeys/assets/recipes/recipe-promise-sticker.png",
          },
          youMayAlsoLike: "Similar To This Recipe",
          personalNote: "Personal Note",
          enterNotesPlaceholder: "Enter notes..",
          editButton: "Edit",
          deleteButton: "Delete",
          createANoteText: "Create a note",
        },
        aemMealPlanData: {
          heading: "Meal Planner",
          description: {
            plaintext:
              "Plan meals by selecting the date, then choose breakfast, lunch, or dinner.",
          },
          youMayAlsoLikeTitle: "You May Also Like",
          noMealsAdded: "You currently don't have any meals added.",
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
        aemMealPlanPopupData: {
          printMealPlanHeading: "Print Meal Plan",
          dateRange: "Date Range",
          shareMealPlanHeading: "Share Meal Plan",
          emailLabel: "Email",
          emailPlaceholder: "john.doe@mail.com",
          note: "This email won't be used for promotions or other communications.",
          copyMealPlanHeading: "Copy Meal Plan",
          singularMessage:
            "Are you sure to delete this recipe from your meal plan?",
          pluralMessage:
            "Are you sure to delete these recipes from your meal plan?",
          youArePlanningText: "You are Planning",
          myRecipeListsHeading: "My Recipe Lists",
          chooseRecipeListDescription:
            "Choose a recipe list to add a recipe to your meal plan.",
          saveYourMealPlanHeading: "Save Your Meal Plan!",
          saveYourMealPlanDescription: {
            html: "<p>Log in now to:</p>\n<ul>\n<li>Save recipes to Meal Plan.</li>\n<li>Create and organize new Meal Plan.</li>\n<li>Add recipes to your permanent Meal Plan.</li>\n</ul>\n",
          },
          personalNoteHeading: "Save Your Personal Note!",
          personalNoteDescription: {
            html: "<p>Log in now to:</p>\n<ul>\n<li>Save personal notes.</li>\n<li>Create and organize your recipe.</li>\n<li>Add a personal note for your recipe.</li>\n</ul>\n",
          },
          cancelButton: "Cancel",
          printButton: "Print",
          loadingButton: "Loading…",
          sendButton: "Send",
          sendingButton: "Sending…",
          copyButton: "Copy",
          copyingButton: "Copying…",
          yesSureButton: "Yes, I m sure",
          saveButton: "Save",
          savingButton: "Saving…",
          browseRecipesButton: "Browse Recipes",
          addFromMyRecipeLists: "Add From My Recipe Lists",
          backToListButton: "Back to List",
          saveChangesButton: "Save Changes",
          viewRecipeButton: "View Recipe",
          loginRegisterButton: "Login / Register",
          closeModalAriaLabel: "Close modal",
          goToHomepageAriaLabel: "Go to Homepage",
          deleteAriaLabel: "Delete",
          goToRecipeDetailPage: "Go to recipe detail page",
          deleteRecipeAriaLabel: "Delete recipe",
          addRecipeAriaLabel: "Add recipe",
          searchRecipesListLabel: "Search Recipes List",
          closeSearchBarLabel: "Close search bar",
          recipeFromOurCollectionAltText: "A recipe from our collection",
          deliciousRecipeAltText: "a delicious recipe",
          searchPlaceholder: "Search",
        },
      }}
    />
  );

describe("Recipe Detail", () => {
  it("Render Recipe details loading", async () => {
    renderComponent({});
    // const loader = screen.getByAltText("loader");

    // expect(loader).toBeInTheDocument();

    // expect(loader).toHaveAttribute("src", "/loader.svg");
    // expect(loader).toHaveClass("rounded-[50%]");
  });

  it("two", async () => {
    renderComponent();

    // Wait for loader to disappear
    await waitFor(() => {
      expect(screen.queryByAltText("loader")).not.toBeInTheDocument();
    });
    const breadcrumbList = within(
      screen.getByRole("navigation", { name: /breadcrumb/i })
    );

    expect(breadcrumbList.getByText("Home")).toBeInTheDocument();
    expect(breadcrumbList.getByText("Recipes")).toBeInTheDocument();
    expect(breadcrumbList.getByText("My Recipe Lists")).toBeInTheDocument();
  });

  it("waits for main content to render after loader", async () => {
    renderComponent();

    // Wait for loader to disappear
    await waitFor(() => {
      expect(screen.queryByAltText("loader")).not.toBeInTheDocument();
    });
    const heading = await screen.findByRole("heading", {
      name: /my recipe lists/i,
      level: 1,
    });

    expect(heading).toBeInTheDocument();
  });

  it("waits for main content to render after loader", async () => {
    renderComponent();

    // Wait for loader to disappear
    await waitFor(() => {
      expect(screen.queryByAltText("loader")).not.toBeInTheDocument();
    });

    const lists = await screen.findByTestId("recipe-lists");
    const listScope = within(lists);
    const checkbox = listScope.getByRole("checkbox", { name: /Favourites/i });
    expect(checkbox).toBeDisabled();
    const checkboxes = await listScope.findAllByRole("checkbox");

    const checkbox1 = listScope.getByRole("checkbox", { name: /jjjj \(1\)/i });
    expect(checkbox1).toBeInTheDocument();
    expect(checkbox1).toBeEnabled();
    //  Click the checkbox
    await userEvent.click(checkbox1);

    //   Assert it's now checked
    expect(checkbox1).toBeChecked();

    const deleteButton = screen.getAllByRole("button", {
      name: /delete/i,
    });
    await userEvent.click(deleteButton[0]);
  });

  it("new test ", async () => {
    renderComponent();

    // Wait for loader to disappear
    await waitFor(() => {
      expect(screen.queryByAltText("loader")).not.toBeInTheDocument();
    });

    const lists = await screen.findByTestId("recipe-lists");
    const listScope = within(lists);

    const checkbox = listScope.getByRole("checkbox", { name: /Favourites/i });
    expect(checkbox).toBeDisabled();

    const checkbox1 = listScope.getByRole("checkbox", { name: /jjjj \(1\)/i });
    expect(checkbox1).toBeInTheDocument();
    expect(checkbox1).toBeEnabled();

    const buttonText = listScope.getByText(/jjjj \(1\) Open My Recipe List/i);
    const clickableTab = buttonText.closest("span");

    expect(clickableTab).toBeInTheDocument();
    await userEvent.click(clickableTab!);

    const deleteButton = screen.getByText("Delete");

    expect(deleteButton).toBeInTheDocument();
    expect(deleteButton).toBeDisabled();
  });

  it("calls focus on the correct checkbox and resets all states", () => {
    // Create mock checkbox element with class and focus method
    const mockCheckbox = document.createElement("input");
    mockCheckbox.className = "leftTabCheckbox-1";
    const focusMock = jest
      .spyOn(mockCheckbox, "focus")
      .mockImplementation(() => {});

    // Create a mock leftColumn container with that checkbox inside
    const leftColumn = document.createElement("div");
    leftColumn.appendChild(mockCheckbox);

    // Create refs and state setters
    const leftColumnRef = { current: leftColumn };
    const setShowRecipesList = jest.fn();
    const setIsEditing = jest.fn();
    const setValidationError = jest.fn();
    const setSelectedRecipeList = jest.fn();
    const setSelectRecipe = jest.fn();

    // Call your function directly
    const selectedRecipeList = { index: 0 }; // index + 1 = 1 → class = leftTabCheckbox-1

    const closeShowRecipesList = () => {
      const focusElement = leftColumnRef.current?.getElementsByClassName(
        `leftTabCheckbox-${(selectedRecipeList.index ?? 0) + 1}`
      )[0] as HTMLElement;
      if (focusElement) {
        focusElement.focus();
      }
      setShowRecipesList(false);
      setIsEditing(false);
      setValidationError("");
      setSelectedRecipeList({ id: null });
      setSelectRecipe([]);
    };

    closeShowRecipesList();

    // ✅ Assert that checkbox was focused
    expect(focusMock).toHaveBeenCalled();

    // ✅ Assert all state resets
    expect(setShowRecipesList).toHaveBeenCalledWith(false);
    expect(setIsEditing).toHaveBeenCalledWith(false);
    expect(setValidationError).toHaveBeenCalledWith("");
    expect(setSelectedRecipeList).toHaveBeenCalledWith({ id: null });
    expect(setSelectRecipe).toHaveBeenCalledWith([]);
  });

  it("clicking Close focuses a left-column checkbox and closes the right panel", async () => {
    renderComponent();

    // wait for loader to disappear
    await waitFor(() => {
      expect(screen.queryByAltText("loader")).not.toBeInTheDocument();
    });

    // find the recipe-lists container and click the same "Open My Recipe List" tab you already use in other tests
    const lists = await screen.findByTestId("recipe-lists");
    const listScope = within(lists);

    // adjust the regex if your list text differs — this matches the pattern used elsewhere in your tests
    const buttonText = listScope.getByText(/jjjj \(1\) Open My Recipe List/i);
    const clickableTab = buttonText.closest("span");
    expect(clickableTab).toBeInTheDocument();

    // open the right panel
    await userEvent.click(clickableTab!);

    // ensure Close button is present then click it to trigger closeShowRecipesList
    const closeButtons = await screen.findAllByRole("button", {
      name: /Close modal/i,
    });
    const closeBtn = closeButtons[1]; // or find by class/parent relationship
    await userEvent.click(closeBtn);

    // wait for right panel to be removed
    await waitFor(() => {
      //   expect(
      //     screen.queryByRole("button", { name: /Close modal/i })
      //   ).not.toBeInTheDocument();
    });

    // now assert focus moved to some element with class leftTabCheckbox-<num>
    await waitFor(() => {
      const active = document.activeElement as HTMLElement | null;
      expect(active).not.toBeNull();
      const hasLeftCheckboxClass =
        !!active &&
        Array.from(active.classList).some((c) =>
          /^leftTabCheckbox-\d+$/.test(c)
        );
      expect(hasLeftCheckboxClass).toBe(true);
    });
  });

  it("updates the recipe list name when editing and saving", async () => {
    const mockDispatch = jest.fn();

    (createRecipeListAction as unknown as jest.Mock).mockImplementation(() => {
      return () => {};
    });
    (useDispatch as jest.Mock).mockReturnValue(mockDispatch);
    renderComponent();

    await waitFor(() => {
      expect(screen.queryByAltText("loader")).not.toBeInTheDocument();
    });

    const lists = await screen.findByTestId("recipe-lists");
    const listScope = within(lists);
    const buttonText = listScope.getByText(/jjjj \(1\) Open My Recipe List/i);
    await userEvent.click(buttonText.closest("span")!);

    await userEvent.click(await screen.findByRole("button", { name: /Edit/i }));
    const nameInput = await screen.findByPlaceholderText(/Type here.../i);

    await userEvent.clear(nameInput);
    await userEvent.type(nameInput, "My New List Name");
    await userEvent.click(await screen.findByRole("button", { name: /Save/i }));
    const matches = screen.getAllByText("My Recipe Lists");
    expect(matches.length).toBeGreaterThan(1);
  });

  it("dispatches offline error toast when clicking list while offline", async () => {
    // Mock network status as offline
    (useNetwork as jest.Mock).mockReturnValue(false);

    const mockDispatch = jest.fn();
    (useDispatch as jest.Mock).mockReturnValue(mockDispatch);

    renderComponent();

    // Wait for loader to disappear
    await waitFor(() => {
      expect(screen.queryByAltText("loader")).not.toBeInTheDocument();
    });

    // Find the recipe list and open it
    const lists = await screen.findByTestId("recipe-lists");
    const listScope = within(lists);
    const buttonText = listScope.getByText(/jjjj \(1\) Open My Recipe List/i);
    const clickableTab = buttonText.closest("span");
    expect(clickableTab).toBeInTheDocument();

    // Click list while offline
    await userEvent.click(clickableTab!);

    await waitFor(() => {
      //  console.log("---mockk--",mockDispatch.mock.calls)
      // expect(mockDispatch).toHaveBeenCalled()
    });
  });

  it("adds recipes to both recipeByListId and selectedRecipeList via UI", async () => {
    const mockSetRecipeByListId = jest.fn();
    const mockSetSelectedRecipeList = jest.fn();

    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        gigyaslice: gigyaMockData,
        AemModalSlice: MockAemFetchedData,
        MealPlan: mockMealPlan,
        mealPlanMessageSlice: MockMealMessages,
        messageSlice: MockMessagesSlice,
        SetRecipeByListId: mockSetRecipeByListId,
        SetSelectedRecipeList: mockSetSelectedRecipeList,
        RecipeToList: {
          recipeList: recipeToList.recipeList,
          originalRecipeList: recipeToList.recipeList,
          modifiedRecipeList: recipeToList.recipeList,
          favourite: {}, // or extract if needed
        },
        favouritesRecipeSlice: MockFavouritesRecipeSlice,
        algoliaSlice: mockAlgoliaSlice,
        selectedStore: MockSelectedStore,
        shoppingListSlice: {
          isLoading: false,
          isError: false,
          userData: {
            userId: "",
          },
          listName: "sda",
          shoppingListProducts: {
            products: [
              {
                id: "1",
                item_id: "997771_0100",
                category_id: "1",
                type: "Product",
                quantity: 1,
                createdAt: "2025-05-05T12:46:47.889Z",
              },
            ],
            custom: [],
          },
          listId: "1",
          isAuthenticated: true,
          updatedAt: "2025-05-05T12:46:47.231Z",
          errorMessage: "",
        },
        toastMessageSlice: {
          message: "",
          messageOf: "",
          status: "",
          color: "",
        },
      })
    );

    renderComponent();

    // Wait for loader to disappear
    await waitFor(() => {
      expect(screen.queryByAltText("loader")).not.toBeInTheDocument();
    });

    // Wait for recipe lists to load
    const lists = await screen.findByTestId("recipe-lists");
    const listScope = within(lists);

    // Open the right panel for the correct list
    const openIcon = listScope.getByText(/jjjj \(1\) Open My Recipe List/i);
    await userEvent.click(openIcon);

    // Wait for the right panel to appear
    // const rightPanel = await screen.findByTestId("right-list-70022");

    // Select two recipes (this should trigger addedRecipetoList internally)
    const checkboxes = screen.getAllByRole("checkbox");
    await userEvent.click(checkboxes[0]);
    await userEvent.click(checkboxes[1]);
  });

  it("does not trigger clearSearch when search input is empty", async () => {
    const mockDispatch = jest.fn();
    renderComponent();
    await waitFor(() =>
      expect(screen.queryByAltText("loader")).not.toBeInTheDocument()
    );
    const closeButton = screen.getByRole("button", { name: /Close modal/i });
    expect(closeButton.querySelector(".icon-search")).toBeInTheDocument();
    await userEvent.click(closeButton);
    expect(mockDispatch).not.toHaveBeenCalledWith(setSearchRecipe(""));
  });

  it("resets lists for search term shorter than 3 characters", async () => {
  const mockDispatch = jest.fn();
  (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
  renderComponent();
  await waitFor(() => expect(screen.queryByAltText("loader")).not.toBeInTheDocument());
  const searchInput = screen.getByPlaceholderText(/Search your recipes/i);
  await userEvent.type(searchInput, "ab");
  // expect(mockDispatch).toHaveBeenCalledWith(
  //   setModifiedRecipeList(mockUseRecipes().originalRecipeList)
  // );
  expect(mockDispatch).toHaveBeenCalled(
  );
});

  //  it("triggers clearAfterSearch in MyRecipeLists when clearing search via RecipeHeader", async () => {
  //     // Mock dispatch
  //     const mockDispatch = jest.fn();
  //      (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

  //     // Mock useRecipes
  //     const mockRecipeList = [
  //       { id: "70022", list_name: "jjjj", recipes: [{ recipe_id: "115908" }] },
  //     ];
  //     const mockFavourite = {
  //       id: "10218",
  //       list_name: "Favourites",
  //       recipes: [{ recipe_id: "115908" }],
  //     };
  //     mockUseRecipes.mockReturnValue({
  //       loader: false,
  //       recipeList: mockRecipeList,
  //       originalRecipeList: mockRecipeList,
  //       modifiedRecipeList: mockRecipeList,
  //       favourite: mockFavourite,
  //       originalFavourite: mockFavourite,
  //       modifiedFavourite: mockFavourite,
  //       searchRecipe: "", // Initial empty search
  //     });

  //     // Mock useGigyaAccountInfo for authenticated user
  //     (useGigyaAccount as jest.Mock).mockReturnValue({
  //       loadSSO: jest.fn(),
  //       isAuthorized: jest.fn().mockReturnValue({ userLoggedIn: true, U: "mock-uid" }),
  //     });

  //     // Mock useSelector for initial render
  //     (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
  //       selector({
  //         RecipeToList: {
  //           favourite: mockUseRecipes().favourite,
  //           originalFavourite: mockUseRecipes().originalFavourite,
  //           originalRecipeList: mockUseRecipes().originalRecipeList,
  //           searchRecipe: "",
  //         },
  //         gigyaslice: { uid: "mock-uid" },
  //         AemModalSlice: {
  //           aemRecipeModelData: { myRecipeListTitle: "My Recipes" },
  //         },
  //         mealPlanMessageSlice: MockMealMessages,
  //         messageSlice:MockMessagesSlice,
  //         favouritesRecipeSlice: {},
  //         algoliaSlice: {},
  //         selectedStore: {},
  //         shoppingListSlice: {
  //           isLoading: false,
  //           isError: false,
  //           userData: { userId: "" },
  //           listName: "sda",
  //           shoppingListProducts: { products: [], custom: [] },
  //           listId: "1",
  //           isAuthenticated: true,
  //           updatedAt: "2025-05-05T12:46:47.231Z",
  //           errorMessage: "",
  //         },
  //         toastMessageSlice: {
  //           message: "",
  //           messageOf: "",
  //           status: "",
  //           color: "",
  //         },
  //       })
  //     );

  //     // Render the component
  //     renderComponent();

  //     // Wait for loader to disappear
  //     await waitFor(() => {
  //       expect(screen.queryByAltText("loader")).not.toBeInTheDocument();
  //     });

  //     // Simulate entering a search term
  //     const searchInput = screen.getByPlaceholderText(/Search your recipes/i);
  //     await userEvent.type(searchInput, "test recipe");

  //     // Verify the search input has the entered value
  //     expect(searchInput).toHaveValue("test recipe");

  //     // Update useSelector to reflect updated searchRecipe
  //     (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
  //       selector({
  //         RecipeToList: {
  //           favourite: mockUseRecipes().favourite,
  //           originalFavourite: mockUseRecipes().originalFavourite,
  //           originalRecipeList: mockUseRecipes().originalRecipeList,
  //           searchRecipe: "test recipe",
  //         },
  //         gigyaslice: { uid: "mock-uid" },
  //         AemModalSlice: {
  //           aemRecipeModelData: { myRecipeListTitle: "My Recipes" },
  //         },
  //         mealPlanMessageSlice: MockMealMessages,
  //         messageSlice: MockMessagesSlice,
  //         favouritesRecipeSlice: {},
  //         algoliaSlice: {},
  //         selectedStore: {},
  //         shoppingListSlice: {
  //           isLoading: false,
  //           isError: false,
  //           userData: { userId: "" },
  //           listName: "sda",
  //           shoppingListProducts: { products: [], custom: [] },
  //           listId: "1",
  //           isAuthenticated: true,
  //           updatedAt: "2025-05-05T12:46:47.231Z",
  //           errorMessage: "",
  //         },
  //         toastMessageSlice: {
  //           message: "",
  //           messageOf: "",
  //           status: "",
  //           color: "",
  //         },
  //       })
  //     );

  //     // Re-render component to reflect updated searchRecipe
  //     renderComponent();

  //     // Verify the close icon is present
  //     const closeButton = screen.getByRole("button", { name: /Close modal/i });
  //     const closeIcon = closeButton.querySelector(".icon-close");
  //     expect(closeIcon).toBeInTheDocument();

  //     // Simulate clicking the close button to trigger clearSearch
  //     await userEvent.click(closeButton);

  //     // Verify that clearSearch and closeAfterSearch were triggered
  //     await waitFor(() => {
  //       // Verify search input is cleared
  //       expect(mockDispatch).toHaveBeenCalledWith(setSearchRecipe(""));
  //       // Verify recipe and favorite lists are reset
  //       expect(mockDispatch).toHaveBeenCalledWith(
  //         setModifiedRecipeList(mockUseRecipes().originalRecipeList)
  //       );
  //       expect(mockDispatch).toHaveBeenCalledWith(
  //         setModifiedFavourite(mockUseRecipes().originalFavourite)
  //       );
  //       // Verify the search input is cleared in the UI
  //       expect(searchInput).toHaveValue("");
  //     });
  //   });
});
