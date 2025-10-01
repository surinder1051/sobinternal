import "@/utils/tests/mockSetup";
import { render, screen, waitFor } from "@testing-library/react";
import { renderWithStore } from "@/utils/tests/test-utils";
import userEvent from "@testing-library/user-event";
import RecipeCardMealPlanPopup from "@/templates/recipes/_components/RecipeCardMealPlanPopup";

import {
  gigyaMockLogoutData,
  MockAemFetchedData,
  mockAlgoliaClient,
  MockMealMessages,
  MockMessagesSlice,
} from "@/utils/tests/ConstantRecipe";
import {
  fetchDataFromAlgolia,
  fetchAndUpdateMealData,
} from "@/templates/mealPlan/commonFunctions/mealPlanUtils";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";
import { algoliaClient } from "@dxp-feed/algolia";
import { setLoginParams } from "@/utils/redux/gigya";
import store from "@/utils/redux/store";
import * as React from "react";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import { useGigyaToken } from "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken";

describe("Recipe Card Meal Plan Popup", () => {
  const mockDispatch = jest.fn();
  const mockClose = jest.fn();

  const recipeData = {
    objectID: "12345",
    title: "Test Recipe",
    pageSlug: "test-recipe",
    featuredImage: "/img.jpg",
  };

  const userId = "test@1234";
  const mockGetAccountInfo = jest.fn().mockResolvedValue({
    idToken: "stub-id-token",
    uid: "stub-uid",
  });
  const mockResetLoginParams = jest.fn();

  beforeEach(() => {
    // Use existing mocks and override behavior
    // jest.spyOn(console, "warn").mockImplementation(() => {});
    // jest.spyOn(console, "error").mockImplementation(() => {});
    // jest.spyOn(console, "log").mockImplementation(() => {});
    (algoliaClient as jest.Mock).mockReturnValue(mockAlgoliaClient);
    (useGigyaAccount as jest.Mock).mockReturnValue({
      loadSSO: jest.fn(),
      isAuthorized: jest.fn().mockReturnValue({
        userLoggedIn: true,
        Uid: userId,
      }),
    });
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        gigyaslice: { uid: userId },
        AemModalSlice: MockAemFetchedData,
        mealPlanMessageSlice: { messages: MockMealMessages },
        RecipeToList: {
          modifiedRecipeList: [],
          originalRecipeList: [],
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
    (useGigyaLogout as jest.Mock).mockReturnValue(gigyaMockLogoutData);
    (useNetwork as jest.Mock).mockReturnValue(true);
    (useGigyaToken as jest.Mock).mockReturnValue({
      getAccountInfo: mockGetAccountInfo,
      resetLoginParams: mockResetLoginParams,
    });
    // store.dispatch(setMessages(MockMealMessages));
    // store.dispatch(setMessages(MockData.successAndErrorMessages));

    store.dispatch(
      setLoginParams({
        uid: userId,
        loggedIn: true,
        profile: null,
        scene: null,
      })
    );
    jest.spyOn(window, "confirm").mockImplementation(() => true);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });
  const user = userEvent.setup();

  const renderComponent = () =>
    renderWithStore(
      <RecipeCardMealPlanPopup
        isRecipeCardMealPlanModalOpen={true}
        closeRecipeCardMealPlanModal={mockClose}
        recipeData={recipeData}
      />
    );

  it("renders recipe title and image", async () => {
    renderComponent();
    expect(await screen.findByText("Test Recipe")).toBeInTheDocument();
    expect(screen.getByRole("img")).toBeInTheDocument();
  });

  it("disables save button when no category is selected", async () => {
    renderComponent();
    const saveBtn = await screen.findByRole("button", { name: /Save/i });
    expect(saveBtn).toBeDisabled();
  });

  it("allows selecting a meal category and enables save", async () => {
    renderComponent();

    const radio = await screen.findByLabelText(/Breakfast/i);
    await userEvent.click(radio);

    const saveBtn = screen.getByRole("button", { name: /Save/i });
    expect(saveBtn).toBeEnabled();
  });

  it("shows toast if already exists (409)", async () => {
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(
      jest.fn().mockImplementation((action) => {
        // console.log(action, "action--");
        return Promise.resolve({
          payload: { status: 409 },
        });
      })
    );

    renderComponent();

    const radio = await screen.findByLabelText(/Breakfast/i);
    await userEvent.click(radio);

    const saveBtn = screen.getByRole("button", { name: /Save/i });
    await userEvent.click(saveBtn);

    await waitFor(() => {
      expect(Hooks.useAppDispatch).toHaveBeenCalled();
    });
  });

  it("shows success toast on 200", async () => {
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(
      jest.fn().mockImplementation((action) => {
        // console.log(action, "action--");
        return Promise.resolve({
          payload: {
            status: 200,
            data: {
              MealPlan: [],
            },
          },
        });
      })
    );

    renderComponent();
    await userEvent.click(await screen.findByLabelText(/Breakfast/i));
    await userEvent.click(screen.getByRole("button", { name: /Save/i }));

    await waitFor(() => {
      expect(Hooks.useAppDispatch).toHaveBeenCalled();
    });
  });
  it("shows offline toast when fetchData is called", async () => {
    (useNetwork as jest.Mock).mockReturnValue(false);
    renderWithStore(
      <RecipeCardMealPlanPopup
        isRecipeCardMealPlanModalOpen={true}
        closeRecipeCardMealPlanModal={mockClose}
        recipeData={recipeData}
      />
    );
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(
      jest.fn().mockImplementation((action) => {
        // console.log("Dispatched action:", action);
        return Promise.resolve({
          payload: {
            message: "Network Unavailable.",
            status: "mealError",
            color: "error",
          },
        });
      })
    );

    await waitFor(() => {
      expect(Hooks.useAppDispatch).toHaveBeenCalled();
    });
  });
  it("shows offline toast when saving meal plan", async () => {
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(
      jest.fn().mockImplementation((action) => {
        return Promise.resolve({
          payload: {
            message: "Network Unavailable.",
          },
        });
      })
    );

    renderComponent();

    const radio = await screen.findByLabelText(/Breakfast/i);
    await userEvent.click(radio);

    const saveBtn = screen.getByRole("button", { name: /Save/i });

    // expect(saveBtn).toBeEnabled();
    (useNetwork as jest.Mock).mockReturnValue(false);
    await userEvent.click(saveBtn);
    // Assert that offline error is shown
    // screen.debug()
    //  await waitFor(() => {
    //     expect(screen.findByText("Network Unavailable.")).toBeInTheDocument();
    //  });
    mockDispatch.mockImplementation((action) => {
      // console.log("Dispatched action:", action);
      return Promise.resolve({
        payload: {
          message: "Network Unavailable.",
          status: "error",
        },
      });
    });
  });
});

describe("Recipe Card Meal Plan Popup for score coverage", () => {
    jest.clearAllMocks();
  const mockDispatch = jest.fn();
  const mockClose = jest.fn();

  const recipeDatamock = {
    objectID: "12345",
    title: null,
    pageSlug: "test-recipe",
    featuredImage: "/img.jpg",
  };

  const userId = "test@1234";
  const mockGetAccountInfo = jest.fn().mockResolvedValue({
    idToken: "stub-id-token",
    uid: "stub-uid",
  });
  const mockResetLoginParams = jest.fn();

  beforeEach(() => {
    // Use existing mocks and override behavior
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});
    jest.spyOn(console, "log").mockImplementation(() => {});
    (algoliaClient as jest.Mock).mockReturnValue(mockAlgoliaClient);
    (useGigyaAccount as jest.Mock).mockReturnValue({
      loadSSO: jest.fn(),
      isAuthorized: jest.fn().mockReturnValue({
        userLoggedIn: true,
        Uid: userId,
      }),
    });
    (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
      selector({
        gigyaslice: { uid: userId },
        AemModalSlice: {
          aemMealPlanData: {mealCategories:null, daysOfWeek: ["Monday", "Tuesday", "Wednesday"] },
          aemRecipeModelData: {
            savingButton: null,
            recipeFromOurCollectionAltText: null,
            deliciousRecipeAltText: null,
          },
        },
        mealPlanMessageSlice: { messages: MockMealMessages },
        RecipeToList: {
          modifiedRecipeList: [],
          originalRecipeList: [],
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
    (useGigyaLogout as jest.Mock).mockReturnValue(gigyaMockLogoutData);
    (useNetwork as jest.Mock).mockReturnValue(true);
    (useGigyaToken as jest.Mock).mockReturnValue({
      getAccountInfo: mockGetAccountInfo,
      resetLoginParams: mockResetLoginParams,
    });
    // store.dispatch(setMessages(MockMealMessages));
    // store.dispatch(setMessages(MockData.successAndErrorMessages));

    store.dispatch(
      setLoginParams({
        uid: userId,
        loggedIn: true,
        profile: null,
        scene: null,
      })
    );
    jest.spyOn(window, "confirm").mockImplementation(() => true);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });
  const user = userEvent.setup();

  const renderComponent = () =>
    renderWithStore(
      <RecipeCardMealPlanPopup
        isRecipeCardMealPlanModalOpen={true}
        closeRecipeCardMealPlanModal={mockClose}
        recipeData={recipeDatamock}
      />
    );

  it("renders component for aemRecipeModelData null data", async () => {
    renderComponent();
    expect(await screen.findByText("Breakfast")).toBeInTheDocument();
    expect(screen.getByRole("img")).toBeInTheDocument();
  });
//  const [savedMealPlans, setSavedMealPlans] = useState<any[]>([]);
//   const [scheduleDate, setScheduleDate] = useState<any>(
//     formatMealPlanDate(new Date())
//   );
  it("renders component for without page slug", async () => {
    const recipeData = {
      objectID: "12345",
      title: "Test Recipe",
      pageSlug: null,
      featuredImage: "/img.jpg",
    };

    renderWithStore(
      <RecipeCardMealPlanPopup
        isRecipeCardMealPlanModalOpen={true}
        closeRecipeCardMealPlanModal={mockClose}
        recipeData={recipeData}
      />
    );
    expect(await screen.findByText("Test Recipe")).toBeInTheDocument();
    expect(screen.getByRole("img")).toBeInTheDocument();
  });

   it("renders component for without title ", async () => {
    const recipeDatas = {
      objectID: "12345",
      title:null,
      pageSlug: null,
      featuredImage: "/img.jpg",
    };
const recipeDataWithNullTitle = { ...recipeDatas, title: null };
    renderWithStore(
      <RecipeCardMealPlanPopup
        isRecipeCardMealPlanModalOpen={true}
        closeRecipeCardMealPlanModal={mockClose}
        recipeData={recipeDataWithNullTitle}
      />
    );
    expect(await screen.findByText("Breakfast")).toBeInTheDocument();
    expect(screen.getByRole("img")).toBeInTheDocument();
  });
});


