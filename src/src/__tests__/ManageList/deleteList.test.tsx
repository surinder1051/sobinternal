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
import DeleteManageList from "@/templates/products/_components/managelist/DeleteList";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";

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

describe("DeleteManageList Component", () => {
  const mockRouter = {
    push: jest.fn(),
  };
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
          <DeleteManageList
            onStatusChange={mockOnStatusChange}
            name="Test List"
            listID="123"
            loggedInStatus={true}
            updatedDate="2023-01-01"
            reloadList={true}
          />
        </Provider>
      );
    });
    expect(
      screen.getByText(
        "Are you sure you want to delete the following shopping list?"
      )
    ).toBeInTheDocument();
    expect(screen.getByText("Test List")).toBeInTheDocument();
    expect(screen.getByText("Cancel")).toBeInTheDocument();
    expect(screen.getByText("Yes, I'm sure")).toBeInTheDocument();
    expect(screen.getByText(/Last updated/i)).toBeInTheDocument();
  });

  it("should set onStatusChange.status to false and close modal", () => {
    render(
      <Provider store={store}>
        <DeleteManageList
          onStatusChange={mockOnStatusChange}
          name="Test List"
          listID="123"
          loggedInStatus={true}
          updatedDate="2023-01-01"
          reloadList={true}
        />
      </Provider>
    );
    // Get the close button (could be either the X icon or Cancel button)
    const closeButton =
      screen.getByLabelText("Close modal") || screen.getByText("Cancel");
    fireEvent.click(closeButton);
    expect(mockOnStatusChange.status).toBe(false);
  });

  it("should close modal when clicking the cancel button", async () => {
    const mockOnStatusChange = { status: true };
    await act(async () => {
      render(
        <Provider store={store}>
          <DeleteManageList
            onStatusChange={mockOnStatusChange}
            name="Test List"
            listID="123"
            loggedInStatus={true}
            updatedDate="2023-01-01"
            reloadList={true}
          />
        </Provider>
      );
    });

    const cancelButton =
      screen.getByLabelText("Click here to cancel") ||
      screen.getByText("Cancel");
    fireEvent.click(cancelButton);
    expect(mockOnStatusChange.status).toBe(false);
  });

  it("should call deleteManagementList with correct listID when clicked", async () => {
    const mockOnStatusChange = { status: true };
    await act(async () => {
      render(
        <Provider store={store}>
          <DeleteManageList
            onStatusChange={mockOnStatusChange}
            name="Test List"
            listID="123"
            loggedInStatus={true}
            updatedDate="2023-01-01"
            reloadList={true}
          />
        </Provider>
      );
    });
    const confirmButton = screen.getByText("Yes, I'm sure");
    fireEvent.click(confirmButton);
    await waitFor(() => {
      expect(sendSalesforceInteraction).toHaveBeenCalledWith(
        expect.objectContaining({
          name: "listDeleted",
          listName: "Test List",
        })
      );
    });
  });
});
