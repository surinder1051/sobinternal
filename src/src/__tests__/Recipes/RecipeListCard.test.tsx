import "@/utils/tests/mockSetup"; // Must be on top
import { screen, waitFor, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import { renderWithStore } from "@/utils/tests/test-utils";

import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import DeleteRecipeList from "@/templates/recipes/_components/DeleteRecipeList";
// import { MockSelectDeleteList } from "./aemConstantData";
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

const mockHandleCheckboxRecipeClick = jest.fn(
  async (item, e: React.MouseEvent<HTMLInputElement>) => {
    // Optional: mock logic here
  }
);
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
    <RecipeListCard
      item={{
        title: "Sweet ‘n Salty Holiday Ornaments",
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
          {
            ingredient: "coarsely crushed Compliments Ripple Potato Chips",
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
          {
            ingredient: "butter",
            quantity: {
              value: "¼ cup",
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
            ingredient: "Compliments Cinnamon Sugar Peanut Spread",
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
            ingredient: "Compliments Large Marshmallows",
            quantity: {
              value: "1 pkg",
              metric: "400 g",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "vanilla",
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
            ingredient: "Compliments Baking Chips White Chocolate",
            quantity: {
              value: "1 pkg",
              metric: "225 g",
              imperial: "",
            },
            unit: {
              value: null,
              metric: "",
              imperial: "",
            },
          },
          {
            ingredient: "Red and green sprinkles",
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
            ingredient: "Compliments Milk Chocolate Peanut Butter Cups",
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
            ingredient: "Red string licorice",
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
        ],
        servings: "12",
        steps: [
          "In a large bowl, combine popcorn and chips. In a large saucepan, melt butter and peanut butter together over medium-low heat. Add marshmallows and vanilla; cook, stirring often, until almost completely melted, but still slightly lumpy.",
          "Scrape marshmallow mixture over popcorn and chips; quickly toss to coat. Let cool slightly.",
          "With greased hands, shape mixture into 12 popcorn balls, about ¾ cup each. Place on a waxed paper-lined tray.",
          "In a microwave safe bowl, microwave white chocolate on high in 20-sec intervals, stirring after each interval, until melted. Dip the bottom half of each ball in chocolate, decorate with sprinkles and return to the tray. Using remaining white chocolate to adhere, place an inverted peanut butter cup on top of each ball. Use a toothpick to make holes and insert a loop of red string licorice in the cup, if desired.",
          "Refrigerate until chocolate is set, about 20 mins.",
        ],
        tips: ["Personalize these ornaments with your choice of candies!"],
        featuredImage:
          "/content/dam/empire/sobeys/assets/images/uploads/2024/11/holiday-ornaments.jpg",
        metaTitle: "Sweet ‘n Salty Holiday Ornaments | Sobeys Inc.",
        metaDescription:
          "Learn the essentials of Sweet ‘n Salty Holiday Ornaments in this simplified guide. Great for beginners and pros who want to refresh their knowledge.",
        metaKeywords: "",
        additionalKeywords: "",
        createdAt: 1731499789,
        updatedAt: 1737058538,
        featured: false,
        objectID: "115821",
      }}
      handleCheckboxRecipeClick={mockHandleCheckboxRecipeClick}
      selectRecipe={[
        {
          title: "Sweet ‘n Salty Holiday Ornaments",
          recipe_id: "115821",
          list_id: "70022",
        },
      ]}
    />
  );

// Test suite
describe("Recipe list card", () => {
  it("Render reciepe card", async () => {
    renderComponent();

    const label = screen.getByLabelText("Search Recipes");
    expect(label).toBeInTheDocument();

    expect(label).toHaveAttribute("type", "checkbox");

    expect(label.id).toBe("checkbox-115821");
  });

  it("renders recipe name and time correctly", () => {
    renderComponent();

    const recipeName = screen.getByText("Sweet ‘n Salty Holiday Ornaments");
    expect(recipeName).toBeInTheDocument();
    const recipeTime = screen.getByText("45 mins");
    expect(recipeTime).toBeInTheDocument();
  });
});
