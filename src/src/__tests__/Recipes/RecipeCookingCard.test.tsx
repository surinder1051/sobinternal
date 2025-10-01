import "@/utils/tests/mockSetup"; // Must be on top
import { screen, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";
import { renderWithStore } from "@/utils/tests/test-utils";

import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import DeleteRecipeList from "@/templates/recipes/_components/DeleteRecipeList";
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
import RecipeCookingCard from "@/templates/recipes/UI/Cards/RecipeCookingCard";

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

export const cookingDetails = [
  {
    label: "Total Time",
    value: "1 h 25 mins",
    imgLabel: "totalTime",
  },
  {
    label: "Serves",
    value: "4",
    imgLabel: "serving",
  },
  {
    label: "Level",
    value: "Very Easy",
    imgLabel: "level",
  },
];

// Test suite

describe("RecipeCookingCard rendering", () => {
  it("should render all cooking details correctly", () => {
    cookingDetails.forEach((detail) => {
      renderWithStore(
        <RecipeCookingCard
          label={detail.label}
          value={detail.value}
          imgLabel={detail.imgLabel}
        />
      );
      expect(screen.getByText(detail.label)).toBeInTheDocument();
      expect(screen.getByText(detail.value)).toBeInTheDocument();
    });
  });
});
