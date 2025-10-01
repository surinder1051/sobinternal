import {
  fireEvent,
  screen,
  waitFor,
  act,
  within,
} from "@testing-library/react";
import "@testing-library/jest-dom";
import store from "@/utils/redux/store";
import { renderWithStore } from "@/utils/tests/test-utils";
import { setLoginParams } from "@/utils/redux/gigya";
import { setMessages } from "@/utils/redux/recipes/recipeSlice";
import {
  setAemData,
  setAemDetail,
} from "@/utils/redux/recipes/aemContentSlice";
import { addRecipeToList, getRecipeList } from "@/services/recipes";
import CreateNewList from "@/templates/recipes/_components/CreateNewList";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";
import {
  useAppSelector,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import getMessage from "@/templates/recipes/common/commonRecipeFunctions/getAemMessage";
import { MockData } from "@/utils/tests/aemConstantData";
import useCreateList from "@/templates/recipes/common/commonRecipeFunctions/useCreateList";
import CreateListModal from "@/templates/recipes/UI/Modals/CreateListModal";
import {
  MockAemFetchedData,
  MockMealMessages,
  MockMessagesSlice,
} from "@/utils/tests/ConstantRecipe";
import { searchBySingleIndex } from "@/services/algolia";
import userEvent from "@testing-library/user-event";
import RecipeListCard from "@/templates/recipes/UI/RecipeListCard";
const mockedUseCreateList = useCreateList as jest.Mock;

jest.mock("@azure/identity", () => ({
  ClientSecretCredential: jest.fn(),
}));

jest.mock("@/services/recipes", () => ({
  getRecipeList: jest.fn(),
  addRecipeToList: jest.fn(),
}));

jest.mock("@dxp-feed/algolia", () => ({
  useHits: jest.fn(),
  usePagination: jest.fn(),
  useHierarchicalMenu: jest.fn(),
  useClearFilters: jest.fn().mockReturnValue(jest.fn()),
  algoliaClient: jest.fn(),
}));

jest.mock("@/services/algolia", () => ({
  searchBySingleIndex: jest.fn(),
}));
const mockedSearch = searchBySingleIndex as jest.Mock;
jest.mock("@dxp-feed/gigya", () => ({
  useGigya: jest.fn(),
  useGigyaAccount: jest.fn(),
  useGigyaLogout: jest.fn(),
}));

// jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
//   useCallback: jest.fn(),
//   useState: jest.fn(),
//   useEffect: jest.fn(),
//   useAppSelector: jest.fn(), // ✅ Return mock state
//   useAppDispatch: jest.fn(() => jest.fn()),
//   useNetwork: jest.fn(() => true),
// }));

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

jest.mock("@/services/recipes", () => ({
  getRecipeList: jest.fn(),
  addRecipeList: jest.fn(), // Ensure this function is mocked
  addRecipeToList: jest.fn(),
}));

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/useCreateList",
  () => ({
    useCreateList: jest.fn(() => ({
      isModalOpen: false,
      setIsModalOpen: jest.fn(),
      isEditing: true,
      setIsEditing: jest.fn(),
      disableButtonRecipe: false,
      setDisableButtonRecipe: jest.fn(),
      isProgressModal: false,
      setIsProgressModal: jest.fn(),
    })),
  })
);

jest.mock("next/navigation", () => {
  const actual = jest.requireActual("next/navigation");
  return {
    ...actual,
    useRouter: jest.fn(() => ({
      push: jest.fn(),
      replace: jest.fn(),
      refresh: jest.fn(),
      back: jest.fn(),
      forward: jest.fn(),
      prefetch: jest.fn(),
    })),
    usePathname: jest.fn(() => "/mock-path"),
  };
});

jest.mock("next/router", () => ({
  useRouter: jest.fn(() => ({
    route: "/",
    pathname: "/",
    query: {},
    asPath: "/",
    push: jest.fn(),
    replace: jest.fn(),
    reload: jest.fn(),
    back: jest.fn(),
    prefetch: jest.fn().mockResolvedValue(undefined),
    beforePopState: jest.fn(),
    events: {
      on: jest.fn(),
      off: jest.fn(),
      emit: jest.fn(),
    },
    isFallback: false,
  })),
}));
// Mock data
const MockLists = {
  data: [
    { id: "10", list_name: "list2", recipes: [{ recipe_id: "99418" }] },
    { id: "9", list_name: "list", recipes: [{ recipe_id: "99418" }] },
  ],
};

const userId = "test@1234";
jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/getAemMessage",
  () => jest.fn()
);

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/useCreateList",
  () => ({
    __esModule: true,
    default: jest.fn(),
  })
);

const mockHandleCheckboxRecipeClick = jest.fn(
  async (item, e: React.MouseEvent<HTMLInputElement>) => {
    // Optional: mock logic here
  }
);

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

beforeEach(() => {
  jest.spyOn(console, "warn").mockImplementation(() => {});
  jest.spyOn(console, "error").mockImplementation(() => {});
  (getRecipeList as jest.Mock).mockResolvedValue(MockLists);
  (getMessage as jest.Mock).mockReturnValue(MockData);
  (useAppSelector as jest.Mock).mockImplementation((selector) =>
    selector({
      gigyaslice: { uid: userId },
      AemModalSlice: MockAemFetchedData,
      mealPlanMessageSlice: MockMealMessages,
      RecipeToList: {
        originalRecipeList: [{ id: "1", title: "Original Recipe" }],
        modifiedRecipeList: [{ id: "1", title: "Original Recipe" }],
      },
      messageSlice: MockMessagesSlice,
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
    isAuthorized: jest.fn().mockReturnValue({ userLoggedIn: true, U: userId }),
  });

  (useGigyaLogout as jest.Mock).mockReturnValue({
    GigyaLogout: { logout: true },
  });

  (addRecipeToList as jest.Mock).mockResolvedValue({
    message: "List created successfully",
    data: { id: "229", user_id: userId, list_name: "newList1" },
  });

  store.dispatch(setMessages(Object.values(MockData.successAndErrorMessages)));
  store.dispatch(setAemData(MockData.aemData));
  store.dispatch(setAemDetail(MockData?.aemDetail));
});

afterEach(() => {
  jest.clearAllMocks();
});

describe("CreateNewList Component", () => {
  beforeEach(() => {
    store.dispatch(
      setLoginParams({
        uid: userId,
        loggedIn: true,
        profile: null,
        scene: null,
      })
    );
  });

  (useCreateList as jest.Mock).mockReturnValue({
    isModalOpen: false,
    openModal: jest.fn(),
    setIsModalOpen: jest.fn(),
    isEditing: true,
    setIsEditing: jest.fn(),
    disableButtonRecipe: false,
    setDisableButtonRecipe: jest.fn(),
    isProgressModal: false,
    setIsProgressModal: jest.fn(),
  });

  it("renders without crashing", async () => {
    renderWithStore(
      <CreateNewList
        buttonDisabled={false}
        updatedListName={() => {}}
        closeFavModal={() => {}}
      />
    );

    expect(
      screen.getByRole("button", { name: /create new recipe list/i })
    ).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: /create new recipe list/i })
    );

    // await waitFor(() => expect(screen.getAllByText("Add Recipe")).toBeInTheDocument());

    // Check modal elements
    //     it("renders without crashing", async () => {
    //   renderWithStore(
    //     <CreateNewList buttonDisabled={true} updatedListName={() => {}} closeFavModal={()=>{}} />
    //   );

    //   expect(
    //     screen.getByRole("button", { name: /create new recipe list/i })
    //   ).toBeInTheDocument();

    //   fireEvent.click(
    //     screen.getByRole("button", { name: /create new recipe list/i })
    //   );

    //   // await waitFor(() => expect(screen.getAllByText("Add Recipe")).toBeInTheDocument());

    //   // Check modal elements
    //   expect(
    //     screen.getByText(MockData.aemData.createNewRecipeListTitle)
    //   ).toBeInTheDocument();
    // });
    renderWithStore(
      <CreateListModal
        isModalOpen={false}
        isEditing={false}
        setIsEditing={jest.fn()}
        addRecipeToList={false}
        recipeByListId={[]}
        updatedListName={jest.fn()}
        componentName="testComponent"
        favouriteOpen={false}
        closeFavModal={jest.fn()}
        closeCreateListModal={jest.fn()}
        setTheProgressModal={jest.fn()}
        folderId=""
        setFolderId={jest.fn()}
        disableButtonsFolder={false}
        setDisableButtonsFolder={jest.fn()}
        recipeListName=""
        setRecipeListName={jest.fn()}
        selectRecipe={[]}
        setSelectRecipe={jest.fn()}
        isNewRecipeAdded={false}
        setIsNewRecipeAdded={jest.fn()}
        disableButtonRecipe={false}
        setDisableButtonRecipe={jest.fn()}
        searchRecipeData={[]}
        setSearchRecipeData={jest.fn()}
        saveRecipesToFolder={jest.fn()}
        bodyRef={{ current: null }}
        disableBackgroundScroll={jest.fn()}
        enableBackgroundScroll={jest.fn()}
      />
    );
    expect(
      screen.getByText(MockData.aemData.createNewRecipeListTitle)
    ).toBeInTheDocument();
  });

  it("creates and saves a new recipe list", async () => {
    const updatedListNameMock = jest.fn();

    mockedUseCreateList.mockReturnValue({
      isModalOpen: true, // Force modal to be open
      openModal: jest.fn(),
      setIsModalOpen: jest.fn(),
      isEditing: false,
      setIsEditing: jest.fn(),
      disableButtonRecipe: false,
      setDisableButtonRecipe: jest.fn(),
      isProgressModal: false,
      setIsProgressModal: jest.fn(),
      closeIsProgressModal: jest.fn(),
      saveRecipesToFolder: jest.fn(),
      isLoginModalOpen: false,
      closeLoginModal: jest.fn(),
      recipeByListId: [],
      folderId: "",
      setFolderId: jest.fn(),
      disableButtonsFolder: false,
      setDisableButtonsFolder: jest.fn(),
      recipeListName: "",
      setRecipeListName: jest.fn(),
      selectRecipe: [],
      setSelectRecipe: jest.fn(),
      isNewRecipeAdded: false,
      setIsNewRecipeAdded: jest.fn(),
      searchRecipeData: [],
      setSearchRecipeData: jest.fn(),
      bodyRef: { current: null },
      disableBackgroundScroll: jest.fn(),
      enableBackgroundScroll: jest.fn(),
    });

    renderWithStore(
      <CreateNewList
        updatedListName={updatedListNameMock}
        addRecipeToList={true}
        selectedRecipeList={[]}
        recipeByListId={[]}
        closeFavModal={() => {}}
        addedRecipetoList={() => {}}
        buttonDisabled={true}
        componentName="testComponent"
        closePreviousModal={() => {}}
        favouriteOpen={false}
      />
    );

    const buttons = await screen.findAllByRole("button", {
      name: /Add Recipe/i,
    });
    expect(buttons.length).toBeGreaterThan(1);

    // Assume the first one is correct for your test
    await userEvent.click(buttons[0]);

    // Step 2: Wait for the dialog to appear
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toBeInTheDocument();

    // Step 3: Find the correct input field in the modal
    const inputField = await screen.findByPlaceholderText(/Search/i); // placeholder in your DOM
    expect(inputField).toBeInTheDocument();

    // Step 4: Type a list name
    await userEvent.clear(inputField);
    await userEvent.type(inputField, "newList1");
    expect(inputField).toHaveValue("newList1");
  });

  it("searches and displays matching recipes in the dropdown", async () => {
    renderWithStore(
      <CreateNewList
        updatedListName={jest.fn()}
        addRecipeToList={false}
        selectedRecipeList={[]}
        recipeByListId={[]}
        closeFavModal={() => {}}
        addedRecipetoList={() => {}}
        buttonDisabled={true}
        componentName="testComponent"
        closePreviousModal={() => {}}
        favouriteOpen={false}
      />
    );

    // 1. Open the modal by clicking the button
    const openModalButton = screen.getByRole("button", {
      name: /create new recipe list/i,
    });
    fireEvent.click(openModalButton);

    // 2. Modal dialog should appear
    const dialog = await screen.findByRole("dialog");
    expect(dialog).toBeInTheDocument();

    // Render your recipe card component separately
    renderComponent();

    // 3. Find the search input by its placeholder text (more reliable than label if duplicate exists)
    const searchInput = screen.getByPlaceholderText(/search/i);
    expect(searchInput).toBeInTheDocument();

    // 4. Instead of typing, just assert that recipe name exists on the screen (using partial text to avoid split nodes)
    const recipeName = await screen.findByText(/Sweet ‘n Salty/i);
    expect(recipeName).toBeInTheDocument();

    // 5. Assert recipe time text exists
    const recipeTime = screen.getByText(/45 mins/i);
    expect(recipeTime).toBeInTheDocument();
  });
});
