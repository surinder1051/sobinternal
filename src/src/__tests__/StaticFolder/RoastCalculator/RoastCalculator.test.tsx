import "@/utils/tests/mockSetup";
import RoastCalculator from "@/templates/roastCalculator/RoastCalculator";
import { screen } from "@testing-library/react";

import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount } from "@dxp-feed/gigya";
import store from "@/utils/redux/store";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import { waitFor } from "@testing-library/react";
import useEmblaCarousel from "embla-carousel-react";
import { renderWithStore } from "@/utils/tests/test-utils";
import {
  gigyaMockData,
  MockAemFetchedData,
  mockAlgoliaClient,
  MockFavouritesRecipeSlice,
  MockMealMessages,
  MockMessagesSlice,
  recipeToList,
  userId,
} from "@/utils/tests/ConstantRecipe";
import {
  rostSliceMoc,
  roastLayout,
  roastData,
  mockVadData,
  rostDataSlice,
} from "@/utils/tests/rostMocdata";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { setMessages } from "@/utils/redux/recipes/recipeSlice";
import {
  setAemData,
  setAemDetail,
} from "@/utils/redux/recipes/aemContentSlice";
import { MockData } from "../../../utils/tests/aemConstantData";

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (typeof msg === "string" && msg.includes("Error fetching messages"))
      return;
  });
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    status: 200,
    json: jest.fn().mockResolvedValue({ status: 401 }), // This becomes the payload
  } as unknown as Response);

  store.dispatch(setMessages(Object.values(MockData.successAndErrorMessages)));
  store.dispatch(setAemData(MockData.aemData));
  store.dispatch(setAemDetail(MockData?.aemDetail));
});

jest.mock("embla-carousel-react");

jest.mock("@/utils/redux/recipes/addtolistSlice/actions", () => ({
  createRecipeListAction: createAsyncThunk("createRecipeListAction", jest.fn()),
}));

jest.mock("@/utils/redux/recipes/addtolistSlice/actions", () => ({
  createRecipeListAction: Object.assign(
    jest.fn().mockImplementation((payload) =>
      Promise.resolve({
        type: "createRecipeListAction/fulfilled",
        payload: payload.payload,
      })
    ),
    {
      fulfilled: { type: "createRecipeListAction/fulfilled" },
    }
  ),
  getRecipeListAction: Object.assign(
    jest.fn().mockImplementation((payload) =>
      Promise.resolve({
        type: "getRecipeListAction/fulfilled",
        payload: payload.payload,
      })
    ),
    {
      fulfilled: { type: "getRecipeListAction/fulfilled" },
    }
  ),

  deleteRecipeListsAction: Object.assign(
    jest.fn().mockImplementation((payload) =>
      Promise.resolve({
        type: "deleteRecipeListsAction/fulfilled",
        payload: payload.payload,
      })
    ),
    {
      fulfilled: { type: "deleteRecipeListsAction/fulfilled" },
    }
  ),
  deleteRecipeAction: Object.assign(
    jest.fn().mockImplementation((payload) =>
      Promise.resolve({
        type: "deleteRecipeAction/fulfilled",
        payload: payload.payload,
      })
    ),
    {
      fulfilled: { type: "deleteRecipeAction/fulfilled" },
    }
  ),
  mergeRecipeListsAction: Object.assign(
    jest.fn().mockImplementation((payload) =>
      Promise.resolve({
        type: "mergeRecipeListsAction/fulfilled",
        payload: payload.payload,
      })
    ),
    {
      fulfilled: { type: "mergeRecipeListsAction/fulfilled" },
    }
  ),
}));



const mockDispatch = jest.fn();

beforeEach(() => {
  (algoliaClient as jest.Mock).mockReturnValue(mockAlgoliaClient);
  (useGigya as jest.Mock).mockReturnValue(gigyaMockData);
  (useGigyaAccount as jest.Mock).mockReturnValue({
    loadSSO: jest.fn(),
    isAuthorized: jest
      .fn()
      .mockReturnValue({ userLoggedIn: true, U: userId, loggedIn: true }),
  });

  (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

  (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
    selector({
      gigyaslice: gigyaMockData,
      AemModalSlice: MockAemFetchedData,
      mealPlanMessageSlice: MockMealMessages,
      messageSlice: MockMessagesSlice,
      RecipeToList: recipeToList,
      favouritesRecipeSlice: MockFavouritesRecipeSlice,
      getRoastCalculatorLayoutSlice: rostSliceMoc,
      getRostDataSlice: rostDataSlice,
      algoliaSlice: mockVadData,
    })
  );
});

const mockRef = jest.fn();

const mockApi = {
  scrollNext: jest.fn(),
  scrollPrev: jest.fn(),
  canScrollNext: jest.fn().mockReturnValue(true),
  canScrollPrev: jest.fn().mockReturnValue(false),
  scrollSnapList: jest.fn().mockReturnValue([0, 1, 2]),
  selectedScrollSnap: jest.fn().mockReturnValue(0),
  on: jest.fn().mockImplementation(() => mockApi),
  off: jest.fn().mockImplementation(() => mockApi),
};

(useEmblaCarousel as unknown as jest.Mock).mockReturnValue([mockRef, mockApi]);

jest.mock("@/templates/common/ToastMessage", () => ({
  __esModule: true,
  default: () => <div data-testid="toast-message">Mock Toast</div>,
}));


describe("Roast Calculator Components", () => {
  it("renders the roast calculator", async () => {
    renderWithStore(
      <RoastCalculator roastData={roastData} roastLayout={roastLayout} />
    );
    await waitFor(() => {
      expect(screen.queryByAltText("loader")).not.toBeInTheDocument();
    });
  });
});
