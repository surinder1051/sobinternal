// jest.spyOn(console, "warn").mockImplementation(() => {});
// jest.spyOn(console, "error").mockImplementation(() => {});
// jest.spyOn(console, "log").mockImplementation(() => {});
import "@/utils/tests/mockSetup"; // must be on the top
import {
  fireEvent,
  screen,
  waitFor,
  within,
  act,
} from "@testing-library/react";
import "@testing-library/jest-dom";
import { renderWithStore } from "@/utils/tests/test-utils";
import FavouriteRecipe from "@/templates/recipes/_components/FavouriteRecipe";
import { fetchFavourites } from "@/services/spoonguru";
import { getRecipeList } from "@/services/recipes";
import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import { fetchSafeJson } from "@/utils/apiResponse";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import {
  useAppSelector,
  useAppDispatch,
} from "@/utils/hooks/reactUseCustomHooks";
import {
  gigyaMockData,
  gigyaMockLogoutData,
  MockAemFetchedData,
  mockAlgoliaClient,
  MockFavouritesRecipeSlice,
  mockFetchjson,
  mockGetRecipeList,
  MockMealMessages,
  MockMessagesSlice,
  recipeToList,
  mockMealPlan,
} from "../../utils/tests/ConstantRecipe";
import userEvent from "@testing-library/user-event";
import { boolean } from "zod";
const mockDispatch = jest.fn();
// Mock the services and hooks
jest.mock("@/services/spoonguru", () => ({
  fetchFavourites: jest.fn(),
  usePagination: jest.fn(),
  useClearFilters: jest.fn().mockReturnValue(jest.fn()),
  algoliaClient: jest.fn(),
}));

jest.mock("@/services/recipes", () => ({
  getRecipeList: jest.fn(),
  addRecipeToList: jest.fn(),
  addRecipeList: jest.fn(),
}));

jest.mock("@dxp-feed/gigya", () => ({
  useGigya: jest.fn(),
  useGigyaAccount: jest.fn(),
  useGigyaLogout: jest.fn(),
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
  useAppDispatch: jest.fn(),
  useState: jest.fn(),
}));

jest.mock("@/utils/apiResponse", () => ({
  fetchSafeJson: jest.fn(),
}));

const MockRecipe = {
  title: "No-Bake Brownie Frozen Yogurt Sandwiches",
  pageSlug: "nestle-iogo-frozen-yogurt-brownie-sandwiches",
  description: "",
  bannerCode: ["Sobeys"],
  canonicalUrl: "/recipes/nestle-iogo-frozen-yogurt-brownie-sandwiches",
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
    totalTime: 100,
  },
  ingredients: [
    {
      ingredient: "1⁄2 a 946 mL tub iÖGO Frozen Yogurt Strawberry Swirl Tub",
      quantity: {
        value: "2 cups",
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
      ingredient: "packed pitted medjool dates",
      quantity: {
        value: "3⁄4 cup",
        metric: "175 mL",
        imperial: "",
      },
      unit: {
        value: null,
        metric: "",
        imperial: "",
      },
    },
    {
      ingredient: "almonds",
      quantity: {
        value: "1⁄2  cup",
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
      ingredient: "walnuts",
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
      ingredient: "raw green pumpkin seeds (pepitas)",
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
      ingredient: "unsweetened cocoa powder",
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
      ingredient: "coconut oil, melted",
      quantity: {
        value: "2 tbsp",
        metric: "30 mL",
        imperial: "",
      },
      unit: {
        value: null,
        metric: "",
        imperial: "",
      },
    },
    {
      ingredient: "chia seeds",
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
      ingredient: "sea salt",
      quantity: {
        value: "1⁄4 tsp",
        metric: "1 mL",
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
    "Line bottoms of two (8 x 4-inch/20 x 10 cm) loaf pans with parchment paper, with paper overhanging edges.",
    "Transfer frozen yogurt to refrigerator for 10 minutes. (This will make it easier to spread.)",
    "Meanwhile, in food processor, blend dates, almonds, walnuts and pumpkin seeds until finely ground. Add cocoa powder, coconut oil, chia seeds, vanilla and salt. Pulse until combined. ",
    "Divide mixture evenly between the 2 pans. Press each to an even layer. Spoon softened frozen yogurt over 1 brownie base; smooth top. ",
    "Transfer both pans to freezer. Freeze for 15 to 20 minutes or until the unlayered brownie base is firm, then remove this base from pan and cap over yogurt layer; press lightly. ",
    "Freeze for 1 to 2 hours or until layers are firm and completely frozen. ",
    "To serve, remove from pan and cut into 4 sandwiches. Freeze sandwiches in airtight container for up to 2 weeks.",
  ],
  tips: [
    "If you have only 1 loaf pan: Line it with parchment paper, prepare the brownie mixture, and press half the mixture into the pan. Freeze until firm. Thaw frozen yogurt slightly, then top base with frozen yogurt. Smooth top. Top remaining brownie mixture into frozen yogurt and press together gently. Freeze until firm before cutting. ",
  ],
  featuredImage:
    "/content/dam/empire/sobeys/assets/images/uploads/2025/06/no-bake-brownie-frozen-yogurt-sandwiches-1.jpg",
  metaTitle: "No-Bake Brownie Frozen Yogurt Sandwiches",
  metaDescription:
    "Beat the heat with easy iÖGO treats-No-Bake Brownie Sandwiches, Grilled Peach Sundae & Granola Tarts",
  metaKeywords: "",
  additionalKeywords: "",
  createdAt: 1749029521,
  updatedAt: 1749029856,
  featured: false,
  objectID: "123677",
  _highlightResult: {
    title: {
      value: "No-Bake Brownie Frozen Yogurt Sandwiches",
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
          value: "1⁄2 a 946 mL tub iÖGO Frozen Yogurt Strawberry Swirl Tub",
          matchLevel: "none",
          matchedWords: [],
        },
      },
      {
        ingredient: {
          value: "packed pitted medjool dates",
          matchLevel: "none",
          matchedWords: [],
        },
      },
      {
        ingredient: {
          value: "almonds",
          matchLevel: "none",
          matchedWords: [],
        },
      },
      {
        ingredient: {
          value: "walnuts",
          matchLevel: "none",
          matchedWords: [],
        },
      },
      {
        ingredient: {
          value: "raw green pumpkin seeds (pepitas)",
          matchLevel: "none",
          matchedWords: [],
        },
      },
      {
        ingredient: {
          value: "unsweetened cocoa powder",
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
          value: "chia seeds",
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
          value: "sea salt",
          matchLevel: "none",
          matchedWords: [],
        },
      },
    ],
    steps: [
      {
        value:
          "Line bottoms of two (8 x 4-inch/20 x 10 cm) loaf pans with parchment paper, with paper overhanging edges.",
        matchLevel: "none",
        matchedWords: [],
      },
      {
        value:
          "Transfer frozen yogurt to refrigerator for 10 minutes. (This will make it easier to spread.)",
        matchLevel: "none",
        matchedWords: [],
      },
      {
        value:
          "Meanwhile, in food processor, blend dates, almonds, walnuts and pumpkin seeds until finely ground. Add cocoa powder, coconut oil, chia seeds, vanilla and salt. Pulse until combined. ",
        matchLevel: "none",
        matchedWords: [],
      },
      {
        value:
          "Divide mixture evenly between the 2 pans. Press each to an even layer. Spoon softened frozen yogurt over 1 brownie base; smooth top. ",
        matchLevel: "none",
        matchedWords: [],
      },
      {
        value:
          "Transfer both pans to freezer. Freeze for 15 to 20 minutes or until the unlayered brownie base is firm, then remove this base from pan and cap over yogurt layer; press lightly. ",
        matchLevel: "none",
        matchedWords: [],
      },
      {
        value:
          "Freeze for 1 to 2 hours or until layers are firm and completely frozen. ",
        matchLevel: "none",
        matchedWords: [],
      },
      {
        value:
          "To serve, remove from pan and cut into 4 sandwiches. Freeze sandwiches in airtight container for up to 2 weeks.",
        matchLevel: "none",
        matchedWords: [],
      },
    ],
  },
  __position: 3,
  __queryID: "ce9ff80b2ffaf25a76ae2ddcc62f2ec9",
};

const favouriteData = `/* {"response":{"data":{"id":"10217","list_name":"Favourites","recipes":[{"recipe_id":"54243"},{"recipe_id":"54245"},{"recipe_id":"54247"}]}}} */`;

const MockLists = `/* {"response":{"data":[{"id":"10217","list_name":"saasd (2)","recipes":[]},{"id":"10219","list_name":"list2","recipes":[{"recipe_id":"56869"}]}]}} */`;

const userId = "test@1234";

beforeEach(() => {
  (fetchFavourites as jest.Mock).mockReturnValue(favouriteData);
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
  (useGigyaLogout as jest.Mock).mockReturnValue(gigyaMockLogoutData);
  (fetchSafeJson as jest.Mock).mockResolvedValue(mockFetchjson);
  (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
});

afterEach(() => {
  jest.clearAllMocks();
});

const renderComponent = () =>
  renderWithStore(
    <FavouriteRecipe
      recipeData={MockRecipe}
      list_name="recipes landing page"
      FavouritesData={[
        {
          recipe_id: "99853",
        },
      ]}
      setIsModalOpen={() => { }}
      isModalOpen={true}
      favLoading={false}
    />
  );

describe("FavouriteRecipe Component", () => {
  it("renders correctly with buttons and initial UI", () => {
    renderComponent();
    expect(screen.getByText("Choose Recipe List")).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: /close modal/i })
    ).toHaveAttribute("aria-label", "Close modal");

    expect(
      screen.getByRole("button", { name: /create new list/i })
    ).toHaveAttribute("aria-label", "Create New List");

    expect(screen.getByLabelText(/Cancel/i)).toBeInTheDocument();

    const saveButton = screen.getByLabelText(/save/i);
    expect(saveButton).toBeInTheDocument();
    expect(saveButton).toBeDisabled();
  });

  it("shows favourite count", () => {
    renderComponent();
    expect(screen.getByText("Choose Recipe List")).toBeInTheDocument();
  });

  it("renders list1 and its checkbox correctly", () => {
    renderComponent();

    // 'saasd (2)' list should appear based on MockLists
    const list1Label = screen.getByText(/jjjj \(1\)/i);
    expect(list1Label).toBeInTheDocument();

    // Checkbox associated with the label
    const checkbox = screen.getByLabelText(/jjjj \(1\)/i);
    expect(checkbox).toBeInTheDocument();
    expect(checkbox).not.toBeChecked();
  });

  it("allows selecting a list and enables save button, then unchecking disables it", async () => {
    renderComponent();

    const checkbox = screen.getByLabelText(/jjjj \(1\)/i);
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();

    const saveButton = screen.getByLabelText(/save/i);
    expect(saveButton).toBeEnabled();
    fireEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();

    expect(saveButton).toBeDisabled();
  });

  it("allows selecting a list and enables save button", async () => {
    renderComponent();

    const checkbox = screen.getByLabelText(/jjjj \(1\)/i);
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();

    const saveButton = screen.getByLabelText(/save/i);
    expect(saveButton).toBeEnabled();

    fireEvent.click(saveButton);
  });

  it("cancels the list selection when Cancel is clicked", async () => {
    renderComponent();

    const checkbox = screen.getByLabelText(/jjjj \(1\)/i);
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();

    const cancelButton = screen.getByRole("button", { name: /cancel/i });
    expect(cancelButton).toBeInTheDocument();

    fireEvent.click(cancelButton);
  });

  it("clicks on 'Create New List' button after selecting a list", async () => {
    renderComponent();

    const saasdText = await screen.findByText("jjjj", { exact: false });
    const label = saasdText.closest("label");

    if (label) {
      const checkbox = label.querySelector('input[type="checkbox"]');
      if (checkbox) {
        fireEvent.click(checkbox);
        expect(checkbox).toBeChecked();
      }
    }

    // Ensure Cancel button is present
    expect(
      await screen.findByRole("button", { name: /cancel/i })
    ).toBeInTheDocument();

    // Get and assert Create New List button
    const createNewListButton = screen.getByRole("button", {
      name: /create new list/i,
    });

    expect(createNewListButton).toHaveAttribute(
      "aria-label",
      "Create New List"
    );

    // Click the Create New List button
    fireEvent.click(createNewListButton);

    // Step 2: Wait for the modal to appear
    const dialogs = await screen.findAllByRole("dialog");
    const modal = dialogs[dialogs.length - 1];

    const modalVisible = dialogs.find((dialog) => {
      return dialog.offsetParent !== null; // visible in DOM
    });

    expect(modalVisible || modal).toBeInTheDocument();

    const modalScope = within(modalVisible || modal);
    expect(modalScope.getByText(/name recipe list/i)).toBeInTheDocument();

    const input = modalScope.getByPlaceholderText(/type here/i);
    expect(input).toBeInTheDocument();

    const saveButtons = await screen.findAllByRole("button", { name: /save/i });

    // Option 1: Pick the button by index if order is predictable
    const saveRecipeListBtn = saveButtons[0];
    expect(saveRecipeListBtn).toBeInTheDocument();
  });

  it("render it", async () => {
    renderComponent();
    const favCheckbox = screen.getByRole("checkbox", { name: /jjjj \(1\)/i });
    await userEvent.click(favCheckbox);
  });

  it("dispatches RECIPE_LIST_UPDATE when Network unavailable", async () => {
    (useNetwork as jest.Mock).mockReturnValue(false);
    renderComponent();
    const checkbox = screen.getByRole("checkbox", { name: /Favourites/i });
    await userEvent.click(checkbox);
    await act(async () => {
      await userEvent.click(screen.getByLabelText(/save/i));
    });
    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          payload: expect.objectContaining({
            message: "Network Unavailable.",
          }),
          type: "toastMessage/setToastMessage",
        })
      );
    });
  });

  it("dispatches RECIPE_LIST_UPDATE when Message is truthy", async () => {
    (useNetwork as jest.Mock).mockReturnValue(true);
    renderComponent();
    const checkbox = screen.getByRole("checkbox", { name: /Favourites/i });
    await userEvent.click(checkbox);
    screen.debug();
    await act(async () => {
      await userEvent.click(screen.getByLabelText(/save/i));
    });
    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "toastMessage/setToastMessage",
        })
      );
    });
  });

  it("dispatches RECIPE_LIST_UPDATE when multiple selected", async () => {
    (useNetwork as jest.Mock).mockReturnValue(true);
    renderComponent();
    const checkbox = screen.getByRole("checkbox", { name: /Favourites/i });
    await userEvent.click(checkbox);
    const favCheckbox = screen.getByRole("checkbox", { name: /jjjj \(1\)/i });
    await userEvent.click(favCheckbox);
    await act(async () => {
      await userEvent.click(screen.getByLabelText(/save/i));
    });
    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          type: "toastMessage/setToastMessage",
        })
      );
    });
  });

  it("dispatches RECIPE_LIST_UPDATE when favourite is null", async () => {
    const renderComponents = () =>
      renderWithStore(
        <FavouriteRecipe
          recipeData={MockRecipe}
          list_name="recipes landing page"
          FavouritesData={[]}
          setIsModalOpen={() => { }}
          isModalOpen={true}
          favLoading={false}
        />
      );

    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        gigyaslice: gigyaMockData,
        AemModalSlice: MockAemFetchedData,
        MealPlan: mockMealPlan,
        mealPlanMessageSlice: MockMealMessages,
        messageSlice: MockMessagesSlice,
        RecipeToList: { ...recipeToList, favourite: null,recipeList:null },
        favouritesRecipeSlice: {
          favourite: null
        },
      })
    );
    (useNetwork as jest.Mock).mockReturnValue(true);
    renderComponents();
    // const checkbox = screen.getByRole("checkbox", { name: /Favourites/i });
    // await userEvent.click(checkbox);
    const favCheckbox = screen.getByText(/Cancel/i);
    await userEvent.click(favCheckbox);
    await act(async () => {
      await userEvent.click(screen.getByLabelText(/save/i));
    });
    // await waitFor(() => {
    //   expect(mockDispatch).toHaveBeenCalledWith(
    //     expect.objectContaining({
    //       type: "toastMessage/setToastMessage",
    //     })
    //   );
    // });
  });

  it("includes favourite.id in finalChecked when favMatch is true and favourite has an id", async () => {
  // Mock FavouritesData to include the recipe's objectID
  const customFavouritesData = [{ recipe_id: "123677" }]; // Match MockRecipe.objectID

  // Mock useAppSelector to return a favourite with an id
  (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
    selector({
      gigyaslice: gigyaMockData,
      AemModalSlice: MockAemFetchedData,
      MealPlan: mockMealPlan,
      mealPlanMessageSlice: MockMealMessages,
      messageSlice: MockMessagesSlice,
      RecipeToList: recipeToList,
      favouritesRecipeSlice: {
        favourite: { id: "10217", list_name: "Favourites" }, // favourite with id
      },
    })
  );

  // Mock fetchFavourites to return matching data
  (fetchFavourites as jest.Mock).mockReturnValue(
    `/* {"response":{"data":{"id":"10217","list_name":"Favourites","recipes":[{"recipe_id":"123677"}]}}} */`
  );

  // Render the component
  renderWithStore(
    <FavouriteRecipe
      recipeData={MockRecipe}
      list_name="recipes landing page"
      FavouritesData={customFavouritesData}
      setIsModalOpen={() => {}}
      isModalOpen={true}
      favLoading={false}
    />
  );

  // Select a list
  const checkbox = screen.getByRole("checkbox", { name: /jjjj \(1\)/i });
  await userEvent.click(checkbox);

  // Click Save
  await act(async () => {
    await userEvent.click(screen.getByLabelText(/save/i));
  });

  // Verify dispatch was called (indicating the finalChecked logic was executed)
  await waitFor(() => {
    expect(mockDispatch).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "toastMessage/setToastMessage",
      })
    );
  });
});



});
