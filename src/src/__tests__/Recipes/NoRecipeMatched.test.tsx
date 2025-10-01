import "@/utils/tests/mockSetup"; // must be on the top
import { screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { renderWithStore } from "@/utils/tests/test-utils";
import { algoliaClient } from "@dxp-feed/algolia";
import {
  gigyaMockData,
  gigyaMockLogoutData,
  MockAemFetchedData,
  mockAlgoliaClient,
  MockFavouritesRecipeSlice,
  MockMealMessages,
  mockMealPlan,
  MockMessagesSlice,
  recipeToList,
  userId,
} from "@/utils/tests/ConstantRecipe";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import NoRecipeMatched from "@/templates/recipes/_components/NoRecipeMatched";

// Mock the @/services/aem
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@azure/identity", () => ({
  ClientSecretCredential: jest.fn(),
}));

jest.mock("@dxp-feed/algolia", () => ({
  usePagination: jest.fn(),
  useFilter: jest.fn(),
  useClearFilters: jest.fn().mockReturnValue(jest.fn()), // Add mock for useClearFilters
  algoliaClient: jest.fn(),
}));

jest.mock("@/templates/home/_components/Search/PopularSliderSection", () => ({
  __esModule: true,
  default: () => <div data-testid="popular-slider-section" />,
}));

const mockData = {
  searchResultsMsg: "{resultCount} results for '{searchTerm}'",
  searchResultsMsgForProfanity: "{resultCount} search results",
  productsTabTitle: "Products",
  recipesTabTitle: "Recipes",
  articlesTabTitle: "Articles",
  preSearchProductsTitle: "Popular Products",
  preSearchRecipesTitle: "Popular Recipes",
  preSearchArticlesTitle: "Popular Articles",
  noResultsMsg: "No search results for '{searchTerm}'",
  noResultsSubMsg: "Try checking the spelling or use different keywords.",
  noResultsProfanityMsg: "No search results",
  noProductResultsMsg: "No product matches for '{searchTerm}'",
  noProductResultsMsgForProfanity: "No product matches",
  noProductResultsSubMsg:
    "Please check the spelling, try different keywords, or explore our popular products below.",
  noRecipeResultsMsg: "No recipe matches for '{searchTerm}'",
  noRecipeResultsMsgForProfanity: "No recipe matches",
  noRecipeResultsSubMsg:
    "Please check the spelling, try different keywords, or explore our popular recipes below.",
  noArticleResultsMsg: "No article matches for '{searchTerm}'",
  noArticleResultsMsgForProfanity: "No article matches",
  noArticleResultsSubMsg:
    "Please check the spelling, try different keywords, or explore our popular articles below.",
  productsCarouselTitle: "Popular Products",
  productsCarouselCTA: "View All",
  recipesCarouselTitle: "Popular Recipes",
  recipesCarouselCTA: "View All",
  articlesCarouselTitle: "Popular Articles",
  articlesCarouselCTA: "View All",
};
afterEach(() => {
  jest.clearAllMocks();
});

describe("NoRecipeMatched Component", () => {
  const mockSlug = "vegan";
  beforeEach(() => {
    (algoliaClient as jest.Mock).mockReturnValue(mockAlgoliaClient);
    (useGigya as jest.Mock).mockReturnValue(gigyaMockData);
    (useGigyaAccount as jest.Mock).mockReturnValue({
      loadSSO: jest.fn(),
      isAuthorized: jest
        .fn()
        .mockReturnValue({ userLoggedIn: true, U: userId }),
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
        getAemDataSlice: { sortOptionLabel: "Alphabetical" },
      })
    );
    (useGigyaLogout as jest.Mock).mockReturnValue(gigyaMockLogoutData);
  });
  it("renders correctly with AEM data", () => {
    renderWithStore(
      <NoRecipeMatched slug={mockSlug} recipeContent={mockData} />
    );
    expect(
      screen.getByRole("heading", {
        name: /No recipes match your selected filters\./i,
      })
    ).toBeInTheDocument();
  });

  it("renders default messages when AEM data is missing", () => {
    renderWithStore(
      <NoRecipeMatched slug={mockSlug} recipeContent={mockData} />
    );

    expect(
      screen.getByRole("heading", {
        name: /No recipes match your selected filters\./i,
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /Try adjusting your options to discover new possibilities!/i
      )
    ).toBeInTheDocument();
  });
});

describe("NoRecipeMatched Component", () => {
  const mockSlug = "vegan";
  beforeEach(() => {
    (algoliaClient as jest.Mock).mockReturnValue(mockAlgoliaClient);
    (useGigya as jest.Mock).mockReturnValue(gigyaMockData);
    (useGigyaAccount as jest.Mock).mockReturnValue({
      loadSSO: jest.fn(),
      isAuthorized: jest
        .fn()
        .mockReturnValue({ userLoggedIn: true, U: userId }),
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
        getAemDataSlice: {
          aemFilterData: {
            noRecipeFoundText: "No recipes match your selected filters.",
          },
          sortOptionLabel: "Alphabetical",
        },
      })
    );
    (useGigyaLogout as jest.Mock).mockReturnValue(gigyaMockLogoutData);
  });
  it("renders correctly with AEM data", () => {
    renderWithStore(
      <NoRecipeMatched slug={mockSlug} recipeContent={mockData} />
    );
    expect(
      screen.getByRole("heading", {
        name: /No recipes match your selected filters\./i,
      })
    ).toBeInTheDocument();
  });

  it("renders default messages when AEM data is missing", () => {
    renderWithStore(
      <NoRecipeMatched slug={mockSlug} recipeContent={mockData} />
    );

    expect(
      screen.getByRole("heading", {
        name: /No recipes match your selected filters\./i,
      })
    ).toBeInTheDocument();
    // expect(
    //   screen.getByText(
    //     /Try adjusting your options to discover new possibilities!/i
    //   )
    // ).toBeInTheDocument();
  });
});
