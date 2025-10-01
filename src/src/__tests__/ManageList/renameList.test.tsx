import * as React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import store from "@/utils/redux/store";
import { Provider } from "react-redux";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";
import { configureStore } from "@reduxjs/toolkit";
import gigyaslice from "@/utils/redux/gigya";
import { useRouter } from "next/navigation";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import RenameManageList from "@/templates/products/_components/managelist/RenameList";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";

jest.mock("@dxp-feed/algolia", () => ({
  __esModule: true,
  algoliaClient: jest.fn(() => ({
    search: jest.fn(),
    initIndex: jest.fn(),
  })),
  hasProfanity: jest.fn(),
}));

// Mocking the function with Jest
jest.mock("@dxp-feed/gigya", () => ({
  // Use jest.fn() to mock the async function and add the desired behavior
  useGigya: jest.fn(),
  useGigyaAccount: jest.fn(),
  useGigyaLogout: jest.fn(),
}));
const mockRouter = {
  replace: jest.fn(),
  push: jest.fn(),
  refresh: jest.fn(),
  // Add other methods you need
};
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.setTimeout(10000);

jest.mock("@/services/config"); // Mocking axiosInstance
jest.mock("@/services/products/index"); // Mocking axiosInstance
jest.mock("@/helpers/cdnSdk");
jest.mock("@/helpers/gigyaCentralSsoHook");

// Mock useState implementation
jest.spyOn(React, "useState").mockImplementation((initialValue) => {
  let value =
    typeof initialValue === "function" ? initialValue() : initialValue;
  return [value, jest.fn()];
});

const userId = "a12345";

const mockManageListData = {
  itemsList: [
    {
      id: "1",
      name: "Test List 1",
      updatedAt: "2023-01-01",
      items: [{ item_id: "123" }],
      sorting: "byDepartment",
    },
    {
      id: "2",
      name: "Favourites",
      updatedAt: "2023-01-02",
      items: [{ item_id: "456" }],
      sorting: "byDepartment",
    },
  ],
};
let mockLists: any;
const gigyaMock = {
  accounts: {
    getAccountInfo: jest.fn((params: { callback: (response: any) => void }) => {
      params.callback({
        Uid: userId,
        profile: { firstName: "Test", lastName: "User" },
      });
    }),
  },
  isLoaded: true,
  gigya: true,
};
beforeEach(async () => {
  jest.clearAllMocks();
  // Explicitly mock the resolved value for the function
  (useGigya as jest.Mock).mockReturnValue({
    isLogined: true,
    Uid: userId,
    gigya: gigyaMock,
    isLoaded: true,
    managementListData: [],
  });
  (useGigyaLogout as jest.Mock).mockReturnValue({
    GigyaLogout: { someProperty: "someValue" },
  });

  (useGigyaAccountInfo as jest.Mock).mockReturnValue(
    jest.fn().mockResolvedValue("er123456")
  );

  const mockGigya = {
    isAuthorized: jest.fn().mockReturnValue({
      userLoggedIn: true,
      Uid: userId,
    }),
  }; // Mock the gigya object

  // Mock the return value of the useGigyaAccount hook
  (useGigyaAccount as jest.Mock).mockReturnValue({
    loadSSO: jest.fn(),
    isAuthorized: mockGigya.isAuthorized,
  });

  const lists = (listInitialVal: any, userInitialVal: any) => {
    return configureStore({
      reducer: {
        gigyaslice: gigyaslice,
      },
      preloadedState: {
        gigyaslice: userInitialVal,
      },
    });
  };
  const initialStateA = {
    managementListData: mockManageListData,
    productsData: [],
    loading: false,
  };

  const initialStateB = {
    isLogined: true,
    Uid: userId,
  };
  mockLists = lists(initialStateA, initialStateB);

  const gigyaToken = useGigyaAccountInfo();
  const token = await gigyaToken();
});

describe("Rename ManageList Component", () => {
  const mockRouter = {
    replace: jest.fn(),
    push: jest.fn(),
  };
  const mockDispatch = jest.fn();

  const mockOnStatusChange = { status: true };

  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    (sendSalesforceInteraction as jest.Mock).mockResolvedValue({});
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders the dialog when onStatusChange.status is true", async () => {
    await act(async () => {
      render(
        <Provider store={store}>
          <RenameManageList
            onStatusChange={mockOnStatusChange}
            name="Test List"
            listID="123"
            loggedInStatus={true}
            userID={userId}
          />
        </Provider>
      );
    });
    expect(screen.getByText("Rename this shopping list?")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Test List")).toBeInTheDocument();
  });

  it("closes the dialog when cancel button is clicked", async () => {
    await act(async () => {
      render(
        <Provider store={store}>
          <RenameManageList
            onStatusChange={mockOnStatusChange}
            name="Test List"
            listID="123"
            loggedInStatus={true}
            userID={userId}
          />
        </Provider>
      );
    });
    fireEvent.click(screen.getByText("Cancel"));
    expect(mockOnStatusChange.status).toBe(false);
  });

  it("updates list name on input change", async () => {
    const mockOnStatusChange = { status: true };
    await act(async () => {
      render(
        <Provider store={store}>
          <RenameManageList
            onStatusChange={mockOnStatusChange}
            name="Test List"
            listID="123"
            loggedInStatus={true}
            userID={userId}
          />
        </Provider>
      );
    });
    const input = screen.getByPlaceholderText("Enter your list name");
    fireEvent.change(input, { target: { value: "New List Name" } });
    expect(input).toHaveValue("New List Name");
  });

  it("updates list name on input change", async () => {
    const mockOnStatusChange = { status: true };
    await act(async () => {
      render(
        <Provider store={store}>
          <RenameManageList
            onStatusChange={mockOnStatusChange}
            name="Test List"
            listID="123"
            loggedInStatus={true}
            userID={userId}
          />
        </Provider>
      );
    });
    const newName = "Updated List Name";
    const input = screen.getByPlaceholderText("Enter your list name");
    fireEvent.change(input, { target: { value: newName } });
    fireEvent.click(screen.getByText("Rename"));
  });

  it("calls renameMangementList for anonymous user", async () => {
    const mockOnStatusChange = { status: true };
    await act(async () => {
      render(
        <Provider store={store}>
          <RenameManageList
            onStatusChange={mockOnStatusChange}
            name="Test List"
            listID="123"
            loggedInStatus={false}
            userID={userId}
          />
        </Provider>
      );
    });

    const newName = "Updated List Name";
    const input = screen.getByPlaceholderText("Enter your list name");
    fireEvent.change(input, { target: { value: newName } });
    fireEvent.click(screen.getByText("Rename"));
  });
});
