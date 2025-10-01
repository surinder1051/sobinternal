import React from "react";
import { render, screen } from "@testing-library/react";
import RecipePrint from "@/templates/recipes/_components/RecipePrint";
import { useHits, algoliaClient } from "@dxp-feed/algolia";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

const createMockStore = (initialState = {}) => {
  const defaultState = {
    favouritesRecipeSlice: {
      favouritesRecipes: [{ recipe_id: "123" }],
      favourite: {
        recipes: [{ recipe_id: "123" }],
      },
    },
    gigyaslice: {
      uid: null,
    },
    messageSlice: {
      messages: {
        ERROR_MESSAGE: {
          OFFLINE_ERROR: "You are offline",
        },
        LOGIN_MESSAGE: "Please login",
      },
    },
    RecipeToList: () => ({
      originalRecipeList: [],
      modifiedRecipeList: [],
      recipeList: [],
      favourite: [{ recipe_id: "115908", list_id: "50029" }],
      loader: false,
    }),
    AemModalSlice: {
      aemRecipeModelData: {
        addToFavourite: "Add to Favorite",
        removeFromFavourite: "Remove from Favorite",
      },
    },
    dataLayerSlice: {},
    recipes: {
      toastMessageSlice: {},
    },
    ...initialState,
  };

  return configureStore({
    reducer: {
      favouritesRecipeSlice: (state = defaultState.favouritesRecipeSlice) =>
        state,
      gigyaslice: (state = defaultState.gigyaslice) => state,
      messageSlice: (state = defaultState.messageSlice) => state,
      AemModalSlice: (state = defaultState.AemModalSlice) => state,
      dataLayerSlice: (state = defaultState.dataLayerSlice) => state,
      RecipeToList: (state = defaultState.RecipeToList) => state,
      recipes: () => ({
        toastMessageSlice: defaultState.recipes.toastMessageSlice,
      }),
    },
    preloadedState: defaultState,
  });
};

const renderWithProvider = (
  component: React.ReactElement,
  store = createMockStore()
) => {
  return render(<Provider store={store}>{component}</Provider>);
};
const mockData = {
  title: "Test Recipe",
  servings: "Serves: 4",
  cooking: {
    totalTime: 45,
    skillLevel: "Intermediate",
  },
  ingredients: [
    {
      ingredient: "Flour",
      quantity: { metric: "200g", value: "1 cup" },
      unit: { metric: "g", imperial: "cup" },
    },
  ],
  steps: ["Mix ingredients", "Bake for 20 minutes"],
};
const mockAemData = {
  totalTime: "Total Time",
  level: "Skill Level",
  ingredients: "Ingredients",
  directions: "Directions",
};
jest.mock("@dxp-feed/algolia", () => ({
  __esModule: true,
  useHits: jest.fn(),
  algoliaClient: jest.fn(),
}));
describe("RecipePrint Component", () => {
  beforeEach(() => {
    (algoliaClient as jest.Mock).mockReturnValue({
      indexNames: {
        recipes: "dev_sobeys_recipes_en",
        recipeSort: {
          titleAsc: "title_asc_index",
          titleDesc: "title_desc_index",
          newestDate: "newest_date_index",
          oldestDate: "oldest_date_index",
        },
      },
    });
  });
  test("renders the recipe title", () => {
    renderWithProvider(
      <RecipePrint
        data={mockData}
        aemData={mockAemData}
        ingredientSelected="metric"
      />
    );

    expect(screen.getByText("Test Recipe")).toBeInTheDocument();
  });

  test("renders serving information", () => {
    renderWithProvider(
      <RecipePrint
        data={mockData}
        aemData={mockAemData}
        ingredientSelected="metric"
      />
    );
    expect(screen.getByText("Serves"));
    expect(screen.getByText("4")).toBeInTheDocument();
  });

  test("renders cooking time", () => {
    renderWithProvider(
      <RecipePrint
        data={mockData}
        aemData={mockAemData}
        ingredientSelected="metric"
      />
    );
    expect(screen.getByText("Total Time")).toBeInTheDocument();
  });

  test("renders ingredients list", () => {
    renderWithProvider(
      <RecipePrint
        data={mockData}
        aemData={mockAemData}
        ingredientSelected="metric"
      />
    );
    expect(screen.getByText("Ingredients")).toBeInTheDocument();
    expect(screen.getByText("200g g"));
    expect(screen.getByText("Flour")).toBeInTheDocument();
  });

  test("renders cooking steps", () => {
    renderWithProvider(
      <RecipePrint
        data={mockData}
        aemData={mockAemData}
        ingredientSelected="metric"
      />
    );
    expect(screen.getByText("Directions")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("Mix ingredients")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("Bake for 20 minutes")).toBeInTheDocument();
  });

  test("renders cooking steps for different selected incredient", () => {
    renderWithProvider(
      <RecipePrint
        data={mockData}
        aemData={mockAemData}
        ingredientSelected="demo"
      />
    );
    expect(screen.getByText("Directions")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("Mix ingredients")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("Bake for 20 minutes")).toBeInTheDocument();
  });

  test("renders without aemdata level", () => {
    const mockedAemData = {
      totalTime: "Total Time",
      level: null,
      ingredients: "Ingredients",
      directions: "Directions",
    };

    renderWithProvider(
      <RecipePrint
        data={mockData}
        aemData={mockedAemData}
        ingredientSelected="demo"
      />
    );
    expect(screen.getByText("Directions")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("Mix ingredients")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("Bake for 20 minutes")).toBeInTheDocument();
  });

    test("renders without aemdata data ", () => {
      const mockData = {
  title: null,
  servings: "Serves: 4",
  cooking: {
    totalTime: 45,
    skillLevel:null,
  },
  ingredients: null ,
  steps: null,
};
    const mockedAemData = {
      totalTime: null,
      level: null,
      ingredients: null,
      directions: "Directions",
    };

    renderWithProvider(
      <RecipePrint
        data={mockData}
        aemData={mockedAemData}
        ingredientSelected="demo"
      />
    );
    expect(screen.getByText("Directions")).toBeInTheDocument();
    // expect(screen.getByText("1")).toBeInTheDocument();
    // expect(screen.getByText("Mix ingredients")).toBeInTheDocument();
    // expect(screen.getByText("2")).toBeInTheDocument();
    // expect(screen.getByText("Bake for 20 minutes")).toBeInTheDocument();
  });
});
