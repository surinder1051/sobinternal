import * as React from "react";

import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import store from "@/utils/redux/store";
import { Provider } from "react-redux";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";
import { configureStore } from "@reduxjs/toolkit";
import { productSliceReducer } from "@/utils/redux/productsListing";
import gigyaslice from "@/utils/redux/gigya";
import { useRouter } from "next/navigation";
import DuplicateManageList from "@/templates/products/_components/managelist/DuplicateList";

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

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.setTimeout(10000);

jest.mock("@/services/config"); // Mocking axiosInstance
jest.mock("@/services/products/index"); // Mocking axiosInstance
jest.mock("@/helpers/cdnSdk");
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
        productSlice: productSliceReducer,
        gigyaslice: gigyaslice,
      },
      preloadedState: {
        productSlice: listInitialVal,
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
});

describe("Duplicate ManageList Component", () => {
  const mockRouter = {
    push: jest.fn(),
  };
  jest.mock("@/helpers/shoppingListHelper", () => ({
    formatDate: jest.fn().mockReturnValue("formatted date"),
    listSlug: jest.fn().mockReturnValue("slugified-name_123"),
  }));
  const mockDispatch = jest.fn();

  const mockOnStatusChange = { status: true };
  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders the dialog when onStatusChange.status is true", async () => {
    await act(async () => {
      render(
        <Provider store={store}>
          <DuplicateManageList
            onStatusChange={mockOnStatusChange}
            name="Test List"
            listID="123"
            loggedInStatus={true}
            updatedDate={"2025-03-01"}
            userID={userId}
          />
        </Provider>
      );
    });
    expect(
      screen.getByText("Duplicate this shopping list?")
    ).toBeInTheDocument();
    expect(screen.getByText("Test List")).toBeInTheDocument();
    expect(screen.getByText("Cancel")).toBeInTheDocument();
    expect(screen.getByText("Duplicate")).toBeInTheDocument();
    expect(screen.getByText(/Last updated/i)).toBeInTheDocument();
  });

  it("closes the dialog when cancel button is clicked", async () => {
    await act(async () => {
      render(
        <Provider store={store}>
          <DuplicateManageList
            onStatusChange={mockOnStatusChange}
            name="Test List"
            listID="123"
            loggedInStatus={true}
            updatedDate={"2025-03-01"}
            userID={userId}
          />
        </Provider>
      );
    });
    fireEvent.click(screen.getByText("Cancel"));
    expect(mockOnStatusChange.status).toBe(false);
  });

  it("closes the dialog when close icon is clicked", async () => {
    const mockOnStatusChange = { status: true };
    await act(async () => {
      render(
        <Provider store={store}>
          <DuplicateManageList
            onStatusChange={mockOnStatusChange}
            name="Test List"
            listID="123"
            loggedInStatus={true}
            updatedDate={"2025-03-01"}
            userID={userId}
          />
        </Provider>
      );
    });
    fireEvent.click(screen.getByLabelText("Close modal"));
    expect(mockOnStatusChange.status).toBe(false);
  });

  it("truncates long list names with ellipsis", async () => {
    const mockOnStatusChange = { status: true };
    const longName =
      "This is a very long list name that should be truncated when it exceeds fifty characters in length";
    await act(async () => {
      render(
        <Provider store={store}>
          <DuplicateManageList
            onStatusChange={mockOnStatusChange}
            name={longName}
            listID="123"
            loggedInStatus={true}
            updatedDate={"2025-03-01"}
            userID={userId}
          />
        </Provider>
      );
    });
    expect(
      screen.getByText("This is a very long list name that should be trunc...")
    ).toBeInTheDocument();
  });

  it("handles logged-in user duplication", async () => {
    const mockOnStatusChange = { status: true };
    await act(async () => {
      render(
        <Provider store={store}>
          <DuplicateManageList
            onStatusChange={mockOnStatusChange}
            name={"Test List"}
            listID="123"
            loggedInStatus={true}
            updatedDate={"2025-03-01"}
            userID={userId}
          />
        </Provider>
      );
    });
    fireEvent.click(screen.getByText("Duplicate"));
  });
  it("handles logged-out user duplication", async () => {
    const mockOnStatusChange = { status: true };
    await act(async () => {
      render(
        <Provider store={store}>
          <DuplicateManageList
            onStatusChange={mockOnStatusChange}
            name={"Test List"}
            listID="123"
            loggedInStatus={false}
            updatedDate={"2025-03-01"}
            userID={userId}
          />
        </Provider>
      );
    });
    fireEvent.click(screen.getByText("Duplicate"));
  });
});
