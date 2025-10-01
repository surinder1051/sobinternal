import * as React from "react";

import { render } from "@testing-library/react";
import store from "@/utils/redux/store";
import { Provider } from "react-redux";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";
import { configureStore } from "@reduxjs/toolkit";
import { productSliceReducer } from "@/utils/redux/productsListing";
import gigyaslice from "@/utils/redux/gigya";
import PrintManageList from "@/templates/products/_components/managelist/PrintList";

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

const mockAddList = {
  id: "1",
  user_id: userId,
  name: "My List",
  createdAt: "2025-01-27T04:56:17.943Z",
  updatedAt: "2025-01-27T04:56:17.943Z",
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

describe("Print ManageList Component", () => {
  const mockOnStatusChange = { status: true };
  const mockProducts = [{ id: "1", name: "Product 1" }];
  const mockCustom = [{ id: "c1", name: "Custom Item" }];
  const mockResetProductsData = jest.fn();
  const mockShoppingList = { items: [] };
  const mockContentRef = { current: document.createElement("div") };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders hidden ProductPrint component", async () => {
    // const { container } = await act(async () => {
    const { container } = render(
      <Provider store={store}>
        <PrintManageList
          onStatusChange={mockOnStatusChange}
          name="Test List"
          products={mockProducts}
          custom={mockCustom}
          resetProductsData={mockResetProductsData}
        />
      </Provider>
    );
    // });
    expect(container.firstChild).toHaveStyle("display: none");
  });
});
