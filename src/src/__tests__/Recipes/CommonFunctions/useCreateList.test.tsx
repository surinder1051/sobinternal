import "@/utils/tests/mockSetup";
import { fireEvent, screen, within } from "@testing-library/react";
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
  // (deleteRecipeList as jest.Mock).mockReturnValue()
  jest.spyOn(console, "warn").mockImplementation(() => {});
  jest.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  jest.clearAllMocks();
});

describe("useCreatelist render", () => {
  it("render useCreateList", async () => {
    const TestComponent: React.FC = () => {
      const data = useCreateList({
        favouriteOpen: false,
        addRecipeToList: false,
        recipeByListId: [],
        closePreviousModal: () => {},
        closeFavModal: () => {},
      });

      return (
        <div>
          <button onClick={data.openModal}>Open Modal</button>
          <button onClick={data.clearQuery}>Clear Query</button>
          <button onClick={data.closeLoginModal}>Close Login Modal</button>
          <button onClick={data.closeCreateListModal}>
            Close Create List Modal
          </button>
          <button onClick={() => data.setTheProgressModal(true)}>
            Set Progress Modal
          </button>
          <button onClick={data.closeIsProgressModal}>
            Close Progress Modal
          </button>
          <button onClick={data.saveRecipesToFolder}>Save Recipes</button>
        </div>
      );
    };

    renderWithStore(<TestComponent />);

    fireEvent.click(screen.getByText("Open Modal"));
    fireEvent.click(screen.getByText("Clear Query"));
    fireEvent.click(screen.getByText("Close Login Modal"));
    fireEvent.click(screen.getByText("Close Create List Modal"));
    fireEvent.click(screen.getByText("Set Progress Modal"));
    fireEvent.click(screen.getByText("Close Progress Modal"));
    fireEvent.click(screen.getByText("Save Recipes"));
  });

  it("render it from favourites", async () => {
    const TestComponent: React.FC = () => {
      const data = useCreateList({
        componentName: "favourite",
        favouriteOpen: false,
        addRecipeToList: true,
        selectedRecipeList: {
          id: "",
          list_name: "",
          recipes: [],
        },
        recipeByListId: [],
        closePreviousModal: () => jest.fn(),
        closeFavModal: jest.fn(),
        addedRecipetoList: () => jest.fn(),
      });

      return (
        <div>
          <button onClick={data.openModal}>Open Modal</button>
          <button onClick={data.clearQuery}>Clear Query</button>
          <button onClick={data.closeLoginModal}>Close Login Modal</button>
          <button onClick={data.closeCreateListModal}>
            Close Create List Modal
          </button>
          <button onClick={() => data.setTheProgressModal(true)}>
            Set Progress Modal
          </button>
          <button onClick={data.closeIsProgressModal}>
            Close Progress Modal
          </button>
          <button onClick={data.saveRecipesToFolder}>Save Recipes</button>
        </div>
      );
    };
    renderWithStore(<TestComponent />);

    fireEvent.click(screen.getByText("Open Modal"));
    fireEvent.click(screen.getByText("Clear Query"));
    fireEvent.click(screen.getByText("Close Login Modal"));
    fireEvent.click(screen.getByText("Close Create List Modal"));
    fireEvent.click(screen.getByText("Set Progress Modal"));
    fireEvent.click(screen.getByText("Close Progress Modal"));
    fireEvent.click(screen.getByText("Save Recipes"));
  });

  it("render it from favourites", async () => {
    const TestComponent: React.FC = () => {
      const data = useCreateList({
        componentName: "favourite",
        favouriteOpen: false,
        addRecipeToList: true,
        selectedRecipeList: {
          id: "80020",
          list_name: "list56",
          recipes: [],
        },
        closePreviousModal: () => jest.fn(),
        closeFavModal: jest.fn(),
        addedRecipetoList: () => jest.fn(),
        recipeByListId: [
          {
            title: "Mini Granola Frozen Yogurt Tarts",
            pageSlug: "nestle-iogo-frozen-yogurt-granola-tarts",
            description: "",
            bannerCode: ["Sobeys"],
            canonicalUrl: "/recipes/nestle-iogo-frozen-yogurt-granola-tarts",
            videoUrl: "",
            displayOnMobile: false,
            recipeCategories: [],
            recipeTags: [],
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
              totalTime: 85,
            },
            ingredients: [
              {
                ingredient: "iÖGO Frozen Yogurt Blueberry Swirl Tub",
                quantity: {
                  value: "1 cup",
                  metric: "250 mL",
                  imperial: "",
                },
                unit: {
                  value: null,
                  metric: "",
                  imperial: "",
                },
              },
              {
                ingredient: "chopped walnuts ",
                quantity: {
                  value: "1⁄3 cup",
                  metric: "75 mL",
                  imperial: "",
                },
                unit: {
                  value: null,
                  metric: "",
                  imperial: "",
                },
              },
              {
                ingredient: "packed pitted dates",
                quantity: {
                  value: "1⁄4 cup",
                  metric: "60 mL",
                  imperial: "",
                },
                unit: {
                  value: null,
                  metric: "",
                  imperial: "",
                },
              },
              {
                ingredient: "coconut oil, melted",
                quantity: {
                  value: "1 tbsp",
                  metric: "15 mL",
                  imperial: "",
                },
                unit: {
                  value: null,
                  metric: "",
                  imperial: "",
                },
              },
              {
                ingredient: "liquid honey",
                quantity: {
                  value: "1 tbsp",
                  metric: "15 mL",
                  imperial: "",
                },
                unit: {
                  value: null,
                  metric: "",
                  imperial: "",
                },
              },
              {
                ingredient: "large-flake (old-fashioned) rolled oats",
                quantity: {
                  value: "1⁄2 cup",
                  metric: "125 mL",
                  imperial: "",
                },
                unit: {
                  value: null,
                  metric: "",
                  imperial: "",
                },
              },
              {
                ingredient: "strawberries, halved",
                quantity: {
                  value: "4",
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
                ingredient: "blueberries",
                quantity: {
                  value: "12",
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
                ingredient: "green grapes, halved",
                quantity: {
                  value: "4",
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
                ingredient: "blackberries",
                quantity: {
                  value: "4",
                  metric: "",
                  imperial: "",
                },
                unit: {
                  value: null,
                  metric: "",
                  imperial: "",
                },
              },
            ],
            servings: "4",
            steps: [
              "In food processor, blend walnuts, dates, coconut oil and honey until nuts are finely ground and mixture comes together. Add rolled oats; pulse until combined. ",
              "Divide mixture evenly among 4 lightly greased standard-size muffin cups. Press mixture evenly into bottom and up sides of each cup. Freeze for 1 to 2 hours or until firm and completely frozen.",
              "To serve, remove tart crusts from muffin cups. Fill each with 1/4 cup (60 mL) frozen yogurt. Top with strawberries, blueberries, grapes and blackberries. ",
            ],
            tips: [
              "Alternatively, press crust mixture into 3-inch (7.5 cm) tart pans with removable bottoms. ",
              "Substitute fruit as desired with seasonable options. Try chopped peaches, cherries, plums and raspberries.",
              "Substitute walnuts with pecans, hazelnuts or almonds if preferred.",
            ],
            featuredImage:
              "/content/dam/empire/sobeys/assets/images/uploads/2025/06/mini-granola_frozen-yogurt__tarts.jpg",
            metaTitle: "Mini Granola Frozen Yogurt Tarts",
            metaDescription:
              "Make iÖGO Blueberry Swirl Mini Granola Frozen Yogurt Tarts for a delicious, wholesome treat. Get the recipe.",
            metaKeywords: "",
            additionalKeywords: "",
            createdAt: 1749030694,
            updatedAt: 1749030694,
            featured: false,
            objectID: "123679",
            _highlightResult: {
              title: {
                value: "Mini Granola Frozen Yogurt Tarts",
                matchLevel: "none",
                matchedWords: [],
              },
              description: {
                value: "",
                matchLevel: "none",
                matchedWords: [],
              },
              cooking: {
                skillLevel: {
                  value: "very easy",
                  matchLevel: "none",
                  matchedWords: [],
                },
                prepTime: {
                  value: "25.0",
                  matchLevel: "none",
                  matchedWords: [],
                },
              },
              ingredients: [
                {
                  ingredient: {
                    value: "iÖGO Frozen Yogurt Blueberry Swirl Tub",
                    matchLevel: "none",
                    matchedWords: [],
                  },
                },
                {
                  ingredient: {
                    value: "chopped walnuts ",
                    matchLevel: "none",
                    matchedWords: [],
                  },
                },
                {
                  ingredient: {
                    value: "packed pitted dates",
                    matchLevel: "none",
                    matchedWords: [],
                  },
                },
                {
                  ingredient: {
                    value: "coconut oil, melted",
                    matchLevel: "none",
                    matchedWords: [],
                  },
                },
                {
                  ingredient: {
                    value: "liquid honey",
                    matchLevel: "none",
                    matchedWords: [],
                  },
                },
                {
                  ingredient: {
                    value: "large-flake (old-fashioned) rolled oats",
                    matchLevel: "none",
                    matchedWords: [],
                  },
                },
                {
                  ingredient: {
                    value: "strawberries, halved",
                    matchLevel: "none",
                    matchedWords: [],
                  },
                },
                {
                  ingredient: {
                    value: "blueberries",
                    matchLevel: "none",
                    matchedWords: [],
                  },
                },
                {
                  ingredient: {
                    value: "green grapes, halved",
                    matchLevel: "none",
                    matchedWords: [],
                  },
                },
                {
                  ingredient: {
                    value: "blackberries",
                    matchLevel: "none",
                    matchedWords: [],
                  },
                },
              ],
              steps: [
                {
                  value:
                    "In food processor, blend walnuts, dates, coconut oil and honey until nuts are finely ground and mixture comes together. Add rolled oats; pulse until combined. ",
                  matchLevel: "none",
                  matchedWords: [],
                },
                {
                  value:
                    "Divide mixture evenly among 4 lightly greased standard-size muffin cups. Press mixture evenly into bottom and up sides of each cup. Freeze for 1 to 2 hours or until firm and completely frozen.",
                  matchLevel: "none",
                  matchedWords: [],
                },
                {
                  value:
                    "To serve, remove tart crusts from muffin cups. Fill each with 1/4 cup (60 mL) frozen yogurt. Top with strawberries, blueberries, grapes and blackberries. ",
                  matchLevel: "none",
                  matchedWords: [],
                },
              ],
            },
          },
        ],
      });
      return (
        <div>
          <button onClick={data.openModal}>Open Modal</button>
          <button onClick={data.clearQuery}>Clear Query</button>
          <button onClick={data.closeLoginModal}>Close Login Modal</button>
          <button onClick={data.closeCreateListModal}>
            Close Create List Modal
          </button>
          <button onClick={() => data.setTheProgressModal(true)}>
            Set Progress Modal
          </button>
          <button onClick={data.closeIsProgressModal}>
            Close Progress Modal
          </button>
          <button onClick={data.saveRecipesToFolder}>Save Recipes</button>
        </div>
      );
    };
    renderWithStore(<TestComponent />);

    fireEvent.click(screen.getByText("Open Modal"));
    fireEvent.click(screen.getByText("Clear Query"));
    fireEvent.click(screen.getByText("Close Login Modal"));
    fireEvent.click(screen.getByText("Close Create List Modal"));
    fireEvent.click(screen.getByText("Set Progress Modal"));
    fireEvent.click(screen.getByText("Close Progress Modal"));
    fireEvent.click(screen.getByText("Save Recipes"));
  });
});
