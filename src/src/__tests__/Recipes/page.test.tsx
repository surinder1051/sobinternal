import { render, screen } from "@testing-library/react";
import Recipes from "@/templates/recipes/RecipeListing";
import AlgoliaSearchProvider from "@/templates/algolia/SearchProvider";
import { algoliaConfig } from "@/services/algolia/config";
import RecipesPage from "@/app/[locale]/(root)/recipes/page"; // Adjust the import based on your file structure
import { algoliaClient } from "@dxp-feed/algolia";
import { gigyaMockData, mockAlgoliaClient, userId } from "@/utils/tests/ConstantRecipe";
import { useGigya, useGigyaAccount } from "@dxp-feed/gigya";

jest.mock("@/templates/recipes/RecipeListing", () => jest.fn(() => <div data-testid="recipes-component">Recipes Component</div>));
jest.mock("@/templates/algolia/SearchProvider", () => ({ children }: any) => (
  <div data-testid="algolia-provider">{children}</div>
));

jest.mock("@azure/identity", () => ({
  ClientSecretCredential: jest.fn(),
}));
jest.mock("@dxp-feed/algolia", () => ({
  usePagination: jest.fn(),
  useFilter: jest.fn(),
  useClearFilters: jest.fn().mockReturnValue(jest.fn()),
  algoliaClient: jest.fn(),
  useAlgoliaSearch: jest.fn(),
  useSortBy: jest.fn(() => ({ options: [], currentRefinement: "" })),
  useHits: jest.fn(),
}));

jest.mock("@dxp-feed/gigya", () => ({
  useGigya: jest.fn(),
  useGigyaAccount: jest.fn(),
  useGigyaLogout: jest.fn(),
}));

beforeEach(() => {
  (algoliaClient as jest.Mock).mockReturnValue(mockAlgoliaClient);
  (useGigya as jest.Mock).mockReturnValue(gigyaMockData);
  (useGigyaAccount as jest.Mock).mockReturnValue({
    loadSSO: jest.fn(),
    isAuthorized: jest.fn().mockReturnValue({ userLoggedIn: true, U: userId }),
  });
});

afterEach(() => {
  jest.clearAllMocks();
});

describe("Recipes Page", () => {
  it("renders Recipes page with AlgoliaSearchProvider and Recipes component", async () => {
    render(await RecipesPage());

    // Check if AlgoliaSearchProvider is rendered
    const algoliaProvider = screen.getByTestId("algolia-provider");
    expect(algoliaProvider).toBeInTheDocument();

    // Check if Recipes component is rendered
    const recipesComponent = screen.getByTestId("recipes-component");
    expect(recipesComponent).toBeInTheDocument();

    // Ensure Recipes is rendered with the correct prop
    expect(Recipes).toHaveBeenCalledWith(
      {
        text: "Recipes",
        aemRecipeData: null,
        aemServerData: {
          aemData: null,
          aemDetail: null,
          aemMealPlanData: null,
          aemMealPlanPopupData: null,
          successAndErrorMessages: null,
        },
      },
      expect.anything()
    );
    
  },10000);
});
