import {
  fireEvent,
  screen,
  waitFor,
  act,
  render,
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
import { addRecipeToList, mergeRecipeList } from "@/services/recipes";
import MergeRecipeLists from "@/templates/recipes/_components/MergeRecipeLists";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import getMessage from "@/templates/recipes/common/commonRecipeFunctions/getAemMessage";
import { MockData } from "@/utils/tests/aemConstantData";
import "@/utils/tests/mockSetup";
import {
  MockAemFetchedData,
  MockMealMessages,
  MockMessagesSlice,
  recipeToList,
} from "@/utils/tests/ConstantRecipe";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import * as recipeService from "@/services/recipes"; // top of file
import {
  getRecipeListAction,
  mergeRecipeListsAction,
} from "@/utils/redux/recipes/addtolistSlice/actions";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import userEvent from "@testing-library/user-event";

beforeAll(() => {
  global.window.gigya = {
    accounts: {
      getAccountInfo: jest.fn((params) => {
        if (params && params.callback) {
          params.callback({ status: "OK", UID: "test@1234" });
        }
      }),
    },
  };
});
jest.spyOn(console, "warn").mockImplementation((msg) => {
  if (msg.includes("Gigya not ready")) return;
  console.warn(msg);
});
jest.mock("@azure/identity", () => ({
  ClientSecretCredential: jest.fn(),
}));
jest
  .spyOn(recipeService, "mergeRecipeList")
  .mockImplementation(() => Promise.resolve({ payload: { status: 409 } }));
jest
  .spyOn(recipeService, "addRecipeToList")
  .mockImplementation(() => Promise.resolve({ payload: { status: 200 } }));

jest.mock("@/services/recipes", () => ({
  mergeRecipeList: jest.fn(),
  getRecipeList: jest.fn(),
  addRecipeList: jest.fn(),
  addRecipeToList: jest.fn(),
}));

jest.mock("@dxp-feed/algolia", () => ({
  useHits: jest.fn(),
  usePagination: jest.fn(),
  useHierarchicalMenu: jest.fn(),
  useClearFilters: jest.fn().mockReturnValue(jest.fn()),
  algoliaClient: jest.fn(),
}));
jest.mock("@dxp-feed/gigya", () => ({
  useGigya: jest.fn(),
  useGigyaAccount: jest.fn(),
  useGigyaLogout: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  useRouter: () => ({
    push: jest.fn(),
    replace: jest.fn(),
    refresh: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
    prefetch: jest.fn(),
  }),
}));

jest
  .spyOn(recipeService, "mergeRecipeList")
  .mockImplementation(() => Promise.resolve({ payload: { status: 409 } }));
jest
  .spyOn(recipeService, "addRecipeToList")
  .mockImplementation(() => Promise.resolve({ payload: { status: 200 } }));

const mockDispatch = jest.fn();

jest.mock("@/utils/hooks/reactUseCustomHooks", () => {
  const originalModule = jest.requireActual("react");

  return {
    ...jest.requireActual("@/utils/hooks/reactUseCustomHooks"),
    ...originalModule,
    useAppSelector: jest.fn(),
    useAppDispatch: () => mockDispatch, // inject our mockDispatch
  };
});

jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/useNetwork",
  () => ({ __esModule: true, default: jest.fn() })
);

const mockGetAccountInfo = jest.fn().mockResolvedValue({
  idToken: "mock-token",
});
const mockGigyaToken = jest.fn().mockResolvedValue({
  idToken: "mock-token",
});
const MockLists = {
  data: [
    { id: "10", list_name: "list2", recipes: [{ recipe_id: "99418" }] },
    { id: "9", list_name: "list", recipes: [{ recipe_id: "99418" }] },
  ],
};

const aemRecipeModelData = {
  merge: "Merge",
  mergeTitle: "Merge Lists",
  placeholderText: "Enter List Name",
  cancel: "Cancel",
  sureMessage: "Yes, I'm sure",
};
const userId = "test@1234";
jest.mock(
  "@/templates/recipes/common/commonRecipeFunctions/getAemMessage",
  () => jest.fn()
);
beforeEach(() => {
  // (mergeRecipeList as jest.Mock).mockResolvedValue(MockLists);
  // (getMessage as jest.Mock).mockImplementation((key: keyof typeof MockData.successAndErrorMessages) => {
  //   return MockData.successAndErrorMessages[key];
  // });

  (Hooks.useAppSelector as jest.Mock).mockImplementation((selectorFn: any) =>
    selectorFn({
      messageSlice: {
        messages: {
          ERROR_MESSAGE: {
            OFFLINE_ERROR: "You are offline",
          },
          LIST_NAME_EXIST: "List already exists",
          MERGE_SUCCESSFULL: "Lists merged successfully",
        },
      },
      AemModalSlice: aemRecipeModelData,
      RecipeToList: {
        modifiedRecipeList: selectedList,
        originalRecipeList: selectedList,
      },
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
  (useGigyaAccountInfo as jest.Mock).mockReturnValue(mockGigyaToken);
  mockGigyaToken.mockResolvedValue({ idToken: "another-mock-token" });
  mockDispatch.mockClear();
  mockGetAccountInfo.mockClear();
  mockGigyaToken.mockClear();
  store.dispatch(setMessages(MockData.successAndErrorMessages));
  store.dispatch(setAemData(MockData.aemData));
  store.dispatch(setAemDetail(MockData?.aemDetail));
});

afterEach(() => {
  jest.clearAllMocks();
});

const selectedList = [
  { id: 1, list_name: "List 1", recipes: [] },
  { id: 2, list_name: "List 2", recipes: [] },
];
const RecipeToList = {
  originalRecipeList: [
    { id: "1", list_name: "List A", recipes: [] },
    { id: "2", list_name: "List B", recipes: [] },
  ],
  modifiedRecipeList: [
    { id: "1", list_name: "List A", recipes: [] },
    { id: "2", list_name: "List B", recipes: [] },
  ],
  recipeList: [],
  favourite: [],
};

describe("MergeRecipeLists Component", () => {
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
  const setup = (
    selectedList = [
      { id: 1, list_name: "List 1", recipes: [] },
      { id: 2, list_name: "List 2", recipes: [] },
    ]
  ) =>
    renderWithStore(
      <MergeRecipeLists
        selectedList={selectedList}
        resetTheSelectedList={jest.fn()}
        aemRecipeModelData={{
          merge: "Merge",
          mergeTitle: "Merge Title",
          placeholderText: "Enter list name",
          cancel: "Cancel",
          sureMessage: "Yes, Merge",
          RecipeToList: recipeToList,
        }}
      />
    );
  it("renders without crashing", async () => {
    (useNetwork as jest.Mock).mockReturnValue(true);
    renderWithStore(
      <MergeRecipeLists
        selectedList={selectedList}
        resetTheSelectedList={jest.fn()}
        aemRecipeModelData={MockData}
      />
    );
  });

  it("renders merge button", () => {
    setup();
    (useNetwork as jest.Mock).mockReturnValue(true);
    expect(screen.getByRole("button", { name: /merge/i })).toBeInTheDocument();
  });
  it("disables button when less than two lists are selected", () => {
    setup([{ id: 1, list_name: "List 1", recipes: [] }]);
    (useNetwork as jest.Mock).mockReturnValue(true);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("opens the modal when clicking merge button", () => {
    (useNetwork as jest.Mock).mockReturnValue(true);
    setup();
    fireEvent.click(screen.getByRole("button", { name: /merge/i }));
    expect(screen.getByText(/merge title/i)).toBeInTheDocument();
  });
  it("disables submit if input is empty", async () => {
    (useNetwork as jest.Mock).mockReturnValue(true);
    renderWithStore(
      <MergeRecipeLists
        selectedList={selectedList}
        resetTheSelectedList={jest.fn()}
        aemRecipeModelData={aemRecipeModelData}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: /merge/i }));
    expect(
      await screen.findByText(aemRecipeModelData.mergeTitle)
    ).toBeInTheDocument();
    const submitButton = screen.getByRole("button", {
      name: aemRecipeModelData.sureMessage,
    });
    expect(submitButton).toBeDisabled();
  });
  it("click on cancel button", async () => {
    (useNetwork as jest.Mock).mockReturnValue(true);
    renderWithStore(
      <MergeRecipeLists
        selectedList={selectedList}
        resetTheSelectedList={jest.fn()}
        aemRecipeModelData={aemRecipeModelData}
      />
    );
    fireEvent.click(screen.getByRole("button", { name: /merge/i }));
    expect(
      await screen.findByText(aemRecipeModelData.mergeTitle)
    ).toBeInTheDocument();
    const cancelButton = screen.getByText("Cancel");
    fireEvent.click(cancelButton);
  });

  it("click on save button offline", async () => {
    (useNetwork as jest.Mock).mockReturnValue(false);
    renderWithStore(
      <MergeRecipeLists
        selectedList={selectedList}
        resetTheSelectedList={jest.fn()}
        aemRecipeModelData={aemRecipeModelData}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /merge/i }));
    expect(
      await screen.findByText(aemRecipeModelData.mergeTitle)
    ).toBeInTheDocument();

    const input = screen.getByPlaceholderText("Enter List Name...");
    await userEvent.type(input, "My New Recipe List");
    expect(input).toHaveValue("My New Recipe List");

    const mergeButton = screen.getByText("Yes, I'm sure");
    fireEvent.click(mergeButton);
    // screen.debug()
  });
    it("click on save button offline", async () => {
    (useNetwork as jest.Mock).mockReturnValue(false);
    renderWithStore(
      <MergeRecipeLists
        selectedList={selectedList}
        resetTheSelectedList={jest.fn()}
        aemRecipeModelData={aemRecipeModelData}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /merge/i }));
    expect(
      await screen.findByText(aemRecipeModelData.mergeTitle)
    ).toBeInTheDocument();

    const input = screen.getByPlaceholderText("Enter List Name...");
    await userEvent.type(input, "My New Recipe List");
    expect(input).toHaveValue("My New Recipe List");

    const mergeButton = screen.getByText("Yes, I'm sure");
    fireEvent.click(mergeButton);
    // screen.debug()
  });
});
