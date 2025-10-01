import { renderWithStore } from "@/utils/tests/test-utils";
import RecipesPanel from "@/templates/recipes/UI/RecipesPanel";
import { screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import {
  MockAemFetchedData,
  MockMealMessages,
  MockMessagesSlice,
} from "@/utils/tests/ConstantRecipe";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";

jest.mock("@azure/identity", () => ({
  ClientSecretCredential: jest.fn(),
}));

const mockGetAccountInfo = jest.fn().mockResolvedValue({
  idToken: "stub-id-token",
  uid: "stub-uid",
});

const mockResetLoginParams = jest.fn();

jest.mock("@dxp-feed/algolia", () => ({
  usePagination: jest.fn(),
  useFilter: jest.fn(),
  useClearFilters: jest.fn().mockReturnValue(jest.fn()),
  algoliaClient: jest.fn(),
}));

jest.mock("@dxp-feed/gigya", () => ({
  useGigya: jest.fn(),
  useGigyaAccount: jest.fn(),
  useGigyaLogout: jest.fn(),
}));

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken",
  () => ({
    __esModule: true,
    useGigyaToken: jest.fn(() => ({
      idToken: "stub-id-token",
      getAccountInfo: mockGetAccountInfo,
      resetLoginParams: mockResetLoginParams,
    })),
  })
);

jest.mock("@/utils/hooks/reactUseCustomHooks", () => {
  const actual = jest.requireActual("@/utils/hooks/reactUseCustomHooks");
  return {
    ...actual,
    useAppSelector: jest.fn(),
    useAppDispatch: jest.fn(() => jest.fn()),
  };
});

const mockProps = {
  handleCheckboxRecipeClick: jest.fn(),
  selectRecipe: [
    {
      title: "Sweet ‘n Salty Holiday Ornaments",
      recipe_id: "115821",
      list_id: "70022",
    },
  ],
  aemData: {
    recipeEmptyListMessage: "This recipe list is empty.",
  },
  selectedRecipeList: {
    id: "123",
    title: "My List",
    recipe_list_id: "123",
  },
  addedRecipetoList: jest.fn(),
  updatedListNameFun: jest.fn(),
};

const userId = "test@1234";

const mockRecipeByList = [
  {
    title: "Sweet ‘n Salty Holiday Ornaments",
    recipe_id: "115821",
    cooking: {
      prepTime: 45,
    },
  },
];

describe("RecipesPanel Component", () => {
  beforeEach(() => {
    (useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        AemModalSlice: MockAemFetchedData,
        mealPlanMessageSlice: MockMealMessages,
        RecipeToList: {
          recipeList: [
            { id: "1", title: "Pasta" },
            { id: "2", title: "Salad" },
          ],
          originalRecipeList: [
            { id: "1", title: "Pasta" },
            { id: "2", title: "Salad" },
          ],
          modifiedRecipeList: [
            { id: "1", title: "Pasta" },
            { id: "2", title: "Salad" },
          ],
        },
        messageSlice: MockMessagesSlice,
        gigyaslice: { uid: userId }, // ✅ Add this line
      })
    );
    (useGigya as jest.Mock).mockReturnValue({
      isLogined: true,
      Uid: userId,
      isLoaded: true,
      managementListData: [],
    });

    (useGigyaAccount as jest.Mock).mockReturnValue({
      loadSSO: jest.fn(),
      isAuthorized: jest
        .fn()
        .mockReturnValue({ userLoggedIn: true, U: userId }),
    });

    (useGigyaLogout as jest.Mock).mockReturnValue({
      GigyaLogout: { logout: true },
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders recipe cards and AddRecipes when list is not empty", async () => {
    renderWithStore(
      <RecipesPanel {...mockProps} recipeByListId={mockRecipeByList} />
    );

    expect(
      screen.getByText(/Sweet ‘n Salty Holiday Ornaments/i)
    ).toBeInTheDocument();

    expect(screen.getAllByText(/add recipe/i).length).toBeGreaterThan(0);
  });

  it("renders empty state message and image when recipe list is empty", async () => {
    renderWithStore(<RecipesPanel {...mockProps} recipeByListId={[]} />);

    expect(screen.getByText(/this recipe list is empty/i)).toBeInTheDocument();

    expect(screen.getByAltText(/empty folder/i)).toBeInTheDocument();

    // expect(screen.getAllByText(/add recipe/i).length).toBeGreaterThan(0);
  });
});
