import "@/utils/tests/mockSetup"; // Must be on top
import { screen, waitFor, within } from "@testing-library/react";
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

const MockLists = `/* {"response":{"data":[{"id":"10217","list_name":"saasd (2)","recipes":[]},{"id":"10219","list_name":"list2","recipes":[{"recipe_id":"56869"}]}]}} */`;
jest.spyOn(console, "warn").mockImplementation(() => {});
jest.spyOn(console, "error").mockImplementation(() => {});
jest.mock("pouchdb", () => {
  return jest.fn().mockImplementation(() => ({
    put: jest.fn(),
    get: jest.fn(),
    allDocs: jest.fn(),
    destroy: jest.fn(),
  }));
});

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
        status: "",
        color: "",
      },
      dataLayerSlices: "Recipes",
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
    <RecipeDetail
      slug={"swirly-eggnog-loaf"}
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
        aemMealPlanPopupData: {
          printMealPlanHeading: "Print Meal Plan",
          dateRange: "Date Range",
          shareMealPlanHeading: "Share Meal Plan",
          emailLabel: "Email",
          emailPlaceholder: "john.doe@mail.com",
          note: "This email won’t be used for promotions or other communications.",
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
      item={{
        title: "Swirly Eggnog Loaf",
        pageSlug: "swirly-eggnog-loaf",
        description: "",
        bannerCode: ["Sobeys"],
        canonicalUrl: "/recipes/swirly-eggnog-loaf",
        videoUrl: "",
        displayOnMobile: false,
        recipeCategories: ["Seasonal", "Meal Type", "Dish"],
        recipeTags: ["Christmas", "Desserts", "Baked Goods"],
        cooking: {
          skillLevel: "easy",
          prepTime: 30,
          marinateTime: null,
          inactiveTime: null,
          inactiveTimeLabel: "",
          inactiveTimeIconUrl: "cook-time-icon",
          inactiveTime2: null,
          inactiveTimeLabel2: "",
          inactiveTimeIcon2Url: "cook-time-icon",
          totalTime: 210,
        },
        ingredients: [
          {
            ingredient: "<strong>For the swirl:</strong>",
            quantity: {
              value: "",
              metric: "",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "granulated sugar",
            quantity: {
              value: "3 tbsp",
              metric: "45 mL",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "cinnamon",
            quantity: {
              value: "1 tsp",
              metric: "5 mL",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "allspice",
            quantity: {
              value: "¼ tsp",
              metric: "1.25 mL",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "<strong>For the loaf:</strong>",
            quantity: {
              value: "",
              metric: "",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "all-purpose flour, plus extra for dusting pan",
            quantity: {
              value: "2 ¼ cups",
              metric: "540 mL",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "baking powder",
            quantity: {
              value: "2 tsp",
              metric: "10 mL",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "fine sea salt",
            quantity: {
              value: "½ tsp",
              metric: "2.5 mL",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "allspice",
            quantity: {
              value: "¼ tsp",
              metric: "1.25 mL",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "Freshly grated nutmeg to taste",
            quantity: {
              value: "",
              metric: "",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "granulated sugar",
            quantity: {
              value: "1 cup",
              metric: "240 mL",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "unsalted butter, at room temperature",
            quantity: {
              value: "½ cup",
              metric: "120 mL",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "large eggs",
            quantity: {
              value: "2",
              metric: "",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "vanilla extract",
            quantity: {
              value: "1 tsp",
              metric: "5 mL",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "rum extract",
            quantity: {
              value: "1 tsp",
              metric: "5 mL",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "whole milk",
            quantity: {
              value: "1 cup",
              metric: "240 mL",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "<strong>For the glaze:</strong>",
            quantity: {
              value: "",
              metric: "",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "icing sugar",
            quantity: {
              value: "1 ½ cups",
              metric: "360 mL",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "whole milk",
            quantity: {
              value: "2 to 3 tbsp",
              metric: "30 to 45 mL",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
        ],
        servings: "6",
        steps: [
          "Position oven rack in centre position. Preheat the oven to 180°C (350°F). Generously butter a 9x5-in. (23x12 cm) metal baking pan. Dust with flour. Set aside.",
          "For the swirl, stir sugar with spices in a small bowl to combine. Set aside.",
          "For the loaf, whisk flour with baking powder, salt and spices in a medium bowl to combine. Set aside.",
          "Using a stand mixer fitted with the paddle, beat sugar with the butter on medium speed until smooth, 1 min. Add eggs, 1 at a time, scraping down sides if needed, until just combined. Add extracts. Add flour mixture to butter mixture in 3 parts, alternating with milk in 2 parts. Scrape one third of batter into the prepared pan; smooth top. Evenly sprinkle over half of the swirl mixture. Repeat with one third of batter and remaining swirl mixture. Top with remaining third of batter. Using a butter knife or wooden skewer, swirl.",
          "Bake on the centre rack for 1 hour 5 mins to 1 hour 10 mins, until a tester inserted into the centre of the cake comes out clean. Transfer to a wire rack to let cool for 10 mins. Turn loaf out onto rack and cool completely, about 1 hour 30 mins.",
          "Stir icing sugar with milk in a small bowl until smooth. Spread over the top of the loaf. Let stand until dry to the touch, about 15 mins.",
        ],
        tips: [],
        featuredImage:
          "/content/dam/empire/sobeys/assets/images/uploads/2024/11/swirly-eggnog-loaf.jpg",
        metaTitle: "",
        metaDescription:
          "Try the best eggnog loaf recipe for the holidays. This swirl loaf uses all the warm spices of eggnog and creates a memorable and delicious dessert",
        metaKeywords: "",
        additionalKeywords: "",
        createdAt: 1731416748,
        updatedAt: 1733615293,
        featured: false,
        objectID: "115868",
        _highlightResult: {
          title: {
            value: "Swirly Eggnog Loaf",
            matchLevel: "none",
            matchedWords: [],
          },
          description: {
            value: "",
            matchLevel: "none",
            matchedWords: [],
          },
          recipeCategories: [
            {
              value: "Seasonal",
              matchLevel: "none",
              matchedWords: [],
            },
            {
              value: "Meal Type",
              matchLevel: "none",
              matchedWords: [],
            },
            {
              value: "Dish",
              matchLevel: "none",
              matchedWords: [],
            },
          ],
          recipeTags: [
            {
              value: "Christmas",
              matchLevel: "none",
              matchedWords: [],
            },
            {
              value: "Desserts",
              matchLevel: "none",
              matchedWords: [],
            },
            {
              value: "Baked Goods",
              matchLevel: "none",
              matchedWords: [],
            },
          ],
          cooking: {
            skillLevel: {
              value: "easy",
              matchLevel: "none",
              matchedWords: [],
            },
            prepTime: {
              value: "30.0",
              matchLevel: "none",
              matchedWords: [],
            },
          },
          ingredients: [
            {
              ingredient: {
                value: "<strong>For the swirl:</strong>",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "granulated sugar",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "cinnamon",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "allspice",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "<strong>For the loaf:</strong>",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "all-purpose flour, plus extra for dusting pan",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "baking powder",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "fine sea salt",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "allspice",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "Freshly grated nutmeg to taste",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "granulated sugar",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "unsalted butter, at room temperature",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "large eggs",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "vanilla extract",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "rum extract",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "whole milk",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "<strong>For the glaze:</strong>",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "icing sugar",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            {
              ingredient: {
                value: "whole milk",
                matchLevel: "none",
                matchedWords: [],
              },
            },
          ],
          steps: [
            {
              value:
                "Position oven rack in centre position. Preheat the oven to 180°C (350°F). Generously butter a 9x5-in. (23x12 cm) metal baking pan. Dust with flour. Set aside.",
              matchLevel: "none",
              matchedWords: [],
            },
            {
              value:
                "For the swirl, stir sugar with spices in a small bowl to combine. Set aside.",
              matchLevel: "none",
              matchedWords: [],
            },
            {
              value:
                "For the loaf, whisk flour with baking powder, salt and spices in a medium bowl to combine. Set aside.",
              matchLevel: "none",
              matchedWords: [],
            },
            {
              value:
                "Using a stand mixer fitted with the paddle, beat sugar with the butter on medium speed until smooth, 1 min. Add eggs, 1 at a time, scraping down sides if needed, until just combined. Add extracts. Add flour mixture to butter mixture in 3 parts, alternating with milk in 2 parts. Scrape one third of batter into the prepared pan; smooth top. Evenly sprinkle over half of the swirl mixture. Repeat with one third of batter and remaining swirl mixture. Top with remaining third of batter. Using a butter knife or wooden skewer, swirl.",
              matchLevel: "none",
              matchedWords: [],
            },
            {
              value:
                "Bake on the centre rack for 1 hour 5 mins to 1 hour 10 mins, until a tester inserted into the centre of the cake comes out clean. Transfer to a wire rack to let cool for 10 mins. Turn loaf out onto rack and cool completely, about 1 hour 30 mins.",
              matchLevel: "none",
              matchedWords: [],
            },
            {
              value:
                "Stir icing sugar with milk in a small bowl until smooth. Spread over the top of the loaf. Let stand until dry to the touch, about 15 mins.",
              matchLevel: "none",
              matchedWords: [],
            },
          ],
        },
      }}
      relatedRecipes={[
        {
          title: "Swirly Eggnog Loaf",
          pageSlug: "swirly-eggnog-loaf",
          description: "",
          bannerCode: ["Sobeys"],
          canonicalUrl: "/recipes/swirly-eggnog-loaf",
          videoUrl: "",
          displayOnMobile: false,
          recipeCategories: ["Seasonal", "Meal Type", "Dish"],
          recipeTags: ["Christmas", "Desserts", "Baked Goods"],
          cooking: {
            skillLevel: "easy",
            prepTime: 30,
            marinateTime: null,
            inactiveTime: null,
            inactiveTimeLabel: "",
            inactiveTimeIconUrl: "cook-time-icon",
            inactiveTime2: null,
            inactiveTimeLabel2: "",
            inactiveTimeIcon2Url: "cook-time-icon",
            totalTime: 210,
          },
          ingredients: [
            {
              ingredient: "<strong>For the swirl:</strong>",
              quantity: {
                value: "",
                metric: "",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "granulated sugar",
              quantity: {
                value: "3 tbsp",
                metric: "45 mL",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "cinnamon",
              quantity: {
                value: "1 tsp",
                metric: "5 mL",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "allspice",
              quantity: {
                value: "¼ tsp",
                metric: "1.25 mL",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "<strong>For the loaf:</strong>",
              quantity: {
                value: "",
                metric: "",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "all-purpose flour, plus extra for dusting pan",
              quantity: {
                value: "2 ¼ cups",
                metric: "540 mL",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "baking powder",
              quantity: {
                value: "2 tsp",
                metric: "10 mL",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "fine sea salt",
              quantity: {
                value: "½ tsp",
                metric: "2.5 mL",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "allspice",
              quantity: {
                value: "¼ tsp",
                metric: "1.25 mL",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "Freshly grated nutmeg to taste",
              quantity: {
                value: "",
                metric: "",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "granulated sugar",
              quantity: {
                value: "1 cup",
                metric: "240 mL",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "unsalted butter, at room temperature",
              quantity: {
                value: "½ cup",
                metric: "120 mL",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "large eggs",
              quantity: {
                value: "2",
                metric: "",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "vanilla extract",
              quantity: {
                value: "1 tsp",
                metric: "5 mL",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "rum extract",
              quantity: {
                value: "1 tsp",
                metric: "5 mL",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "whole milk",
              quantity: {
                value: "1 cup",
                metric: "240 mL",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "<strong>For the glaze:</strong>",
              quantity: {
                value: "",
                metric: "",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "icing sugar",
              quantity: {
                value: "1 ½ cups",
                metric: "360 mL",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
            {
              ingredient: "whole milk",
              quantity: {
                value: "2 to 3 tbsp",
                metric: "30 to 45 mL",
                imperial: "",
              },
              unit: {
                value: null,
                metric: "",
                imperial: "",
              },
            },
          ],
          servings: "6",
          steps: [
            "Position oven rack in centre position. Preheat the oven to 180°C (350°F). Generously butter a 9x5-in. (23x12 cm) metal baking pan. Dust with flour. Set aside.",
            "For the swirl, stir sugar with spices in a small bowl to combine. Set aside.",
            "For the loaf, whisk flour with baking powder, salt and spices in a medium bowl to combine. Set aside.",
            "Using a stand mixer fitted with the paddle, beat sugar with the butter on medium speed until smooth, 1 min. Add eggs, 1 at a time, scraping down sides if needed, until just combined. Add extracts. Add flour mixture to butter mixture in 3 parts, alternating with milk in 2 parts. Scrape one third of batter into the prepared pan; smooth top. Evenly sprinkle over half of the swirl mixture. Repeat with one third of batter and remaining swirl mixture. Top with remaining third of batter. Using a butter knife or wooden skewer, swirl.",
            "Bake on the centre rack for 1 hour 5 mins to 1 hour 10 mins, until a tester inserted into the centre of the cake comes out clean. Transfer to a wire rack to let cool for 10 mins. Turn loaf out onto rack and cool completely, about 1 hour 30 mins.",
            "Stir icing sugar with milk in a small bowl until smooth. Spread over the top of the loaf. Let stand until dry to the touch, about 15 mins.",
          ],
          tips: [],
          featuredImage:
            "/content/dam/empire/sobeys/assets/images/uploads/2024/11/swirly-eggnog-loaf.jpg",
          metaTitle: "",
          metaDescription:
            "Try the best eggnog loaf recipe for the holidays. This swirl loaf uses all the warm spices of eggnog and creates a memorable and delicious dessert",
          metaKeywords: "",
          additionalKeywords: "",
          createdAt: 1731416748,
          updatedAt: 1733615293,
          featured: false,
          objectID: "115868",
          _highlightResult: {
            title: {
              value: "Swirly Eggnog Loaf",
              matchLevel: "none",
              matchedWords: [],
            },
            description: {
              value: "",
              matchLevel: "none",
              matchedWords: [],
            },
            recipeCategories: [
              {
                value: "Seasonal",
                matchLevel: "none",
                matchedWords: [],
              },
              {
                value: "Meal Type",
                matchLevel: "none",
                matchedWords: [],
              },
              {
                value: "Dish",
                matchLevel: "none",
                matchedWords: [],
              },
            ],
            recipeTags: [
              {
                value: "Christmas",
                matchLevel: "none",
                matchedWords: [],
              },
              {
                value: "Desserts",
                matchLevel: "none",
                matchedWords: [],
              },
              {
                value: "Baked Goods",
                matchLevel: "none",
                matchedWords: [],
              },
            ],
            cooking: {
              skillLevel: {
                value: "easy",
                matchLevel: "none",
                matchedWords: [],
              },
              prepTime: {
                value: "30.0",
                matchLevel: "none",
                matchedWords: [],
              },
            },
            ingredients: [
              {
                ingredient: {
                  value: "<strong>For the swirl:</strong>",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "granulated sugar",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "cinnamon",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "allspice",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "<strong>For the loaf:</strong>",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "all-purpose flour, plus extra for dusting pan",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "baking powder",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "fine sea salt",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "allspice",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "Freshly grated nutmeg to taste",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "granulated sugar",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "unsalted butter, at room temperature",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "large eggs",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "vanilla extract",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "rum extract",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "whole milk",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "<strong>For the glaze:</strong>",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "icing sugar",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              {
                ingredient: {
                  value: "whole milk",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
            ],
            steps: [
              {
                value:
                  "Position oven rack in centre position. Preheat the oven to 180°C (350°F). Generously butter a 9x5-in. (23x12 cm) metal baking pan. Dust with flour. Set aside.",
                matchLevel: "none",
                matchedWords: [],
              },
              {
                value:
                  "For the swirl, stir sugar with spices in a small bowl to combine. Set aside.",
                matchLevel: "none",
                matchedWords: [],
              },
              {
                value:
                  "For the loaf, whisk flour with baking powder, salt and spices in a medium bowl to combine. Set aside.",
                matchLevel: "none",
                matchedWords: [],
              },
              {
                value:
                  "Using a stand mixer fitted with the paddle, beat sugar with the butter on medium speed until smooth, 1 min. Add eggs, 1 at a time, scraping down sides if needed, until just combined. Add extracts. Add flour mixture to butter mixture in 3 parts, alternating with milk in 2 parts. Scrape one third of batter into the prepared pan; smooth top. Evenly sprinkle over half of the swirl mixture. Repeat with one third of batter and remaining swirl mixture. Top with remaining third of batter. Using a butter knife or wooden skewer, swirl.",
                matchLevel: "none",
                matchedWords: [],
              },
              {
                value:
                  "Bake on the centre rack for 1 hour 5 mins to 1 hour 10 mins, until a tester inserted into the centre of the cake comes out clean. Transfer to a wire rack to let cool for 10 mins. Turn loaf out onto rack and cool completely, about 1 hour 30 mins.",
                matchLevel: "none",
                matchedWords: [],
              },
              {
                value:
                  "Stir icing sugar with milk in a small bowl until smooth. Spread over the top of the loaf. Let stand until dry to the touch, about 15 mins.",
                matchLevel: "none",
                matchedWords: [],
              },
            ],
          },
        },
      ]}
    />
  );

describe("Recipe Detail", () => {
  it("Render Recipe details loading", async () => {
    renderComponent();

    const loader = screen.getByAltText("loader");

    expect(loader).toBeInTheDocument();

    expect(loader).toHaveAttribute("src", "/loader.svg");
    expect(loader).toHaveClass("rounded-[50%]");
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
    expect(breadcrumbList.getByText("Swirly Eggnog Loaf")).toBeInTheDocument();
  });

  it("three", async () => {
    renderComponent();

    // Wait for loader to disappear
    await waitFor(() => {
      expect(screen.queryByAltText("loader")).not.toBeInTheDocument();
    });
    const heroSection = document.querySelector(
      "div.relative.bg-brandSecondary"
    );

    expect(heroSection).toBeInTheDocument();
    const scoped = within(heroSection! as HTMLElement);

    // Check for heading
    expect(
      scoped.getByRole("heading", { name: /swirly eggnog loaf/i })
    ).toBeInTheDocument();

    // Check for image(s)
    const images = scoped.getAllByRole("img", {
      name: /swirly eggnog loaf/i,
    });
    expect(images.length).toBeGreaterThan(0); // both mobile and desktop images

    // Check "Total Time"
    expect(scoped.getByText(/total time/i)).toBeInTheDocument();
    expect(scoped.getByText(/3 h 30 mins/i)).toBeInTheDocument();

    // Check "Serves"
    expect(scoped.getByText(/serves/i)).toBeInTheDocument();
    expect(scoped.getByText(/^6$/)).toBeInTheDocument();

    // Check "Level"
    expect(scoped.getByText(/level/i)).toBeInTheDocument();
    expect(scoped.getByText(/easy/i)).toBeInTheDocument();
  });

  it("should render Save to My Recipe List button ", async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.queryByAltText("loader")).not.toBeInTheDocument();
    });

    const saveToListButton = screen.getByText(/save to my recipe list/i);
    expect(saveToListButton).toBeInTheDocument();
    await userEvent.click(saveToListButton);
  });

  it("should render Add to Meal Plan button", async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.queryByAltText("loader")).not.toBeInTheDocument();
    });

    const addToMealPlanButton = screen.getByText(/add to meal plan/i);
    expect(addToMealPlanButton).toBeInTheDocument();
    await userEvent.click(addToMealPlanButton);
  });

  it("should render Add to Shopping List button", async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.queryByAltText("loader")).not.toBeInTheDocument();
    });

    const addToShopingListButton = screen.getByText(/add to shopping list/i);
    expect(addToShopingListButton).toBeInTheDocument();
    await userEvent.click(addToShopingListButton);
  });

  it("should render and click both Facebook share buttons (mobile and desktop)", async () => {
    renderComponent();

    await waitFor(() => {
      expect(screen.queryByAltText("loader")).not.toBeInTheDocument();
    });

    const facebookButtons = screen.getAllByRole("button", {
      name: /facebook/i,
    });

    // Assert two buttons are present
    expect(facebookButtons).toHaveLength(2);

    // Click each Facebook share button
    for (const button of facebookButtons) {
      await userEvent.click(button);
    }

    expect(window.dataLayer.push).toHaveBeenCalledWith(
      expect.objectContaining({
        event: "cta_click",
        param2: "Facebook",
      })
    );
  });
});
