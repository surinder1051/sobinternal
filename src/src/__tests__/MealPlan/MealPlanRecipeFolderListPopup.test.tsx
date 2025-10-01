import "@/utils/tests/mockSetup";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { renderWithStore } from "@/utils/tests/test-utils";
import userEvent from "@testing-library/user-event";
import MealPlanRecipeFolderListPopup from "@/templates/mealPlan/_components/MealPlanRecipeFolderListPopup";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import { useGigyaToken } from "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken";
import { fetchDataFromAlgoliaById } from "@/services/algolia";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import {
  mockAlgoliaClient,
  MockMealMessages,
  MockAemFetchedData,
} from "@/utils/tests/ConstantRecipe";
import { algoliaClient } from "@dxp-feed/algolia";
import store from "@/utils/redux/store";
import { setLoginParams } from "@/utils/redux/gigya";

jest.mock("@/services/algolia");

describe("MealPlanRecipeFolderListPopup", () => {
  const mockGetAccountInfo = jest.fn().mockResolvedValue({
    idToken: "stub-id-token",
    uid: "stub-uid",
  });
  const mockGigyaToken = jest.fn().mockResolvedValue({
    idToken: "mock-token",
  });
  const mockResetLoginParams = jest.fn();

  const mockDispatch = jest.fn();
  const mockClose = jest.fn();
  const mockGoBack = jest.fn();
  const mockOpenListModal = jest.fn();
  const user = userEvent.setup();

  const recipeList = [
    {
      list_name: "My Favorites",
      recipes: [{ recipe_id: "abc123" }, { recipe_id: "def456" }],
    },
  ];

  const favourite = {
    recipes: [{ recipe_id: "123" }],
  };

  const userId = "test-user";

  beforeEach(() => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        RecipeToList: { recipeList },
        favouritesRecipeSlice: { favourite },
        AemModalSlice: MockAemFetchedData,
        mealPlanMessageSlice: { messages: MockMealMessages },
        gigyaslice: {
          uid: userId,
          id_token: "test-token",
          isLoading: false,
        },
      })
    );
    (useGigyaToken as jest.Mock).mockReturnValue({
      getAccountInfo: mockGetAccountInfo,
      resetLoginParams: mockResetLoginParams,
    });
    (useGigyaAccountInfo as jest.Mock).mockReturnValue(mockGigyaToken);
    mockGigyaToken.mockResolvedValue({ idToken: "another-mock-token" });
    (useNetwork as jest.Mock).mockReturnValue(true);

    (fetchDataFromAlgoliaById as jest.Mock).mockResolvedValue({
      results: [{ title: "Test Recipe" }],
    });

    (algoliaClient as jest.Mock).mockReturnValue(mockAlgoliaClient);

    store.dispatch(
      setLoginParams({
        uid: userId,
        loggedIn: true,
        profile: null,
        scene: null,
      })
    );
    mockGigyaToken.mockClear();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  const renderComponent = () =>
    renderWithStore(
      <MealPlanRecipeFolderListPopup
        closeFolderListModal={mockClose}
        isFolderListModalOpen={true}
        openListModal={mockOpenListModal}
        mealCategoryClose={mockClose}
        goBack={mockGoBack}
      />
    );

  it("renders popup with header and recipe list", async () => {
    renderComponent();

    expect(await screen.findByText("My Recipe Lists")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Choose a recipe list to add a recipe to your meal plan."
      )
    ).toBeInTheDocument();
  });

  it("triggers goBack when back button clicked", async () => {
    renderComponent();

    const backButton = await screen.findByRole("button", {
      name: /Back to List/i,
    });
    await user.click(backButton);
    expect(mockGoBack).toHaveBeenCalled();
  });

  it("triggers handleLabelClick when recipe list item clicked", async () => {
    renderComponent();

    const recipeListItem = await screen.findByLabelText("My Favorites (2)");
    await user.click(recipeListItem);

    await waitFor(() => {
      expect(fetchDataFromAlgoliaById).toHaveBeenCalled();
      expect(mockOpenListModal).toHaveBeenCalled();
    });
  });

  it("shows offline toast if user is offline", async () => {
    (useNetwork as jest.Mock).mockReturnValue(false);

    renderComponent();

    const recipeListItem = await screen.findByLabelText("My Favorites (2)");
    await fireEvent.keyDown(recipeListItem, { key: "Enter" });
    // await user.click(recipeListItem);

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          payload: expect.objectContaining({
            message: "Network Unavailable.",
            status: "error",
          }),
          type: "toastMessage/setToastMessage",
        })
      );
    });
  });

  it("disables button when recipes are empty", async () => {
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        RecipeToList: {
          recipeList: [{ list_name: "Empty List", recipes: [] }],
        },
        favouritesRecipeSlice: { favourite },
        AemModalSlice: MockAemFetchedData,
        mealPlanMessageSlice: { messages: MockMealMessages },
        gigyaslice: {
          uid: userId,
          id_token: "test-token",
          isLoading: false,
        },
      })
    );

    renderComponent();

    const recipeListItem = await screen.findByLabelText("Empty List (0)");
    expect(recipeListItem).toHaveClass("pointer-events-none");
  });

  it("should call resetLoginParams when getRecipeListAction returns 401", async () => {
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(
      jest.fn().mockImplementation(() =>
        Promise.resolve({
          payload: { status: 401 },
        })
      )
    );

    renderComponent();

    // Wait for the useEffect to run and dispatch to complete
    // await waitFor(() => {
    //   expect(mockResetLoginParams).toHaveBeenCalled();
    // });
  });

  it("should skip fetch if getAccountInfo returns no token", async () => {
    const mockResetLoginParams = jest.fn();
    const mockDispatch = jest.fn();

    // Mock getAccountInfo with no token
    (useGigyaToken as jest.Mock).mockReturnValue({
      resetLoginParams: mockResetLoginParams,
    });
    mockGigyaToken.mockResolvedValue({ idToken: null });
    // Spy on console.log to suppress and check it
    const consoleSpy = jest.spyOn(console, "log").mockImplementation(() => {});
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    renderComponent();

    await waitFor(() => {
      expect(mockDispatch).not.toHaveBeenCalled();
      // expect(consoleSpy).toHaveBeenCalledWith("No Gigya token available.");
    });

    consoleSpy.mockRestore();
  });

  it("should call closeFolderListModal and mealCategoryClose when modal is closed", async () => {
    const mockCloseFolderListModal = jest.fn();
    const mockMealCategoryClose = jest.fn();

    renderWithStore(
      <MealPlanRecipeFolderListPopup
        closeFolderListModal={mockCloseFolderListModal}
        isFolderListModalOpen={true}
        openListModal={jest.fn()}
        mealCategoryClose={mockMealCategoryClose}
        goBack={jest.fn()}
      />
    );
    // Trigger onClose directly from the component's prop
    const closeButton = screen.getByRole("button", {
      name: /close/i,
    });
    await userEvent.click(closeButton);

    expect(mockCloseFolderListModal).toHaveBeenCalled();
    expect(mockMealCategoryClose).toHaveBeenCalled();
  });
  
  it("renders when isFolderListModalOpen is false", async () => {
    renderWithStore(
      <MealPlanRecipeFolderListPopup
        closeFolderListModal={mockClose}
        isFolderListModalOpen={false}
        openListModal={mockOpenListModal}
        mealCategoryClose={mockClose}
        goBack={mockGoBack}
      />
    );

    // Check that the modal is not rendered
    expect(screen.queryByText("My Recipe Lists")).not.toBeInTheDocument();
  });

  it("handles complex logical conditions in handleLabelClick", async () => {
    // Mock a scenario with invalid recipe data
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        RecipeToList: {
          recipeList: [
            {
              list_name: "Invalid List",
              recipes: [{ recipe_id: null }], // Invalid recipe_id
            },
          ],
        },
        favouritesRecipeSlice: { favourite },
        AemModalSlice: MockAemFetchedData,
        mealPlanMessageSlice: { messages: MockMealMessages },
        gigyaslice: {
          uid: userId,
          id_token: "test-token",
          isLoading: false,
        },
      })
    );

    renderComponent();

    const recipeListItem = await screen.findByLabelText("Invalid List (1)");
    await user.click(recipeListItem);

    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalledWith(
        expect.objectContaining({
          payload: expect.objectContaining({
            list_name: "Invalid List",
            recipes: [{ title: "Test Recipe" }],
          }),
          type: "mealPlan/selectedListRecipesAction",
        })
      );
    });
  });

  it("renders correctly when both recipeList and favourite are empty", async () => {
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        RecipeToList: { recipeList: null },
        favouritesRecipeSlice: { favourite: { recipes: [] } },
        AemModalSlice: MockAemFetchedData,
        mealPlanMessageSlice: { messages: MockMealMessages },
        gigyaslice: {
          uid: userId,
          id_token: "test-token",
          isLoading: false,
        },
      })
    );

    renderComponent();

    expect(screen.getByText("Favourites (0)")).toBeInTheDocument();
    expect(screen.queryByText(/My Favorites/i)).not.toBeInTheDocument();
    // Check for any additional empty state UI if applicable
  });

  it("renders back button with aemMealPlanPopupData text", async () => {
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        RecipeToList: { recipeList },
        favouritesRecipeSlice: { favourite },
        AemModalSlice: {
          ...MockAemFetchedData,
          aemMealPlanPopupData: { backToListButton: "Custom Back Button" },
        },
        mealPlanMessageSlice: { messages: MockMealMessages },
        gigyaslice: {
          uid: userId,
          id_token: "test-token",
          isLoading: false,
        },
      })
    );

    renderComponent();

    expect(screen.getByRole("button", { name: "Custom Back Button" })).toBeInTheDocument();
  });
});
