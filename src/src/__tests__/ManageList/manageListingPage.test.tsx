import * as React from "react";

import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import ManageList from "@/templates/products/ManageList";
import store from "@/utils/redux/store";
import { Provider } from "react-redux";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";
import { configureStore } from "@reduxjs/toolkit";

import { productSliceReducer } from "@/utils/redux/productsListing";
import * as interceptor from "@/services/products/index";
import gigyaslice from "@/utils/redux/gigya";

import { useRouter } from "next/navigation";
import DeleteManageList from "@/templates/products/_components/managelist/DeleteList";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import DuplicateManageList from "@/templates/products/_components/managelist/DuplicateList";
import PrintManageList from "@/templates/products/_components/managelist/PrintList";
import {
  MOCK_AEM_DISCLAIMER_DATA,
  MOCK_CART_LIST_DATA,
  MOCK_EMAIL_SLICE_DATA,
  MOCK_MANAGEMENT_LIST_DATA,
  MOCK_SHOPPING_LIST_AEM_DATA,
} from "../../utils/tests/managelistMockData";
import { MockSelectedStore } from "@/utils/tests/aemConstantData";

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

describe("Manage Listing Page", () => {
  beforeEach(async () => {
    (interceptor.fetchManagementList as jest.Mock).mockReturnValue(
      mockManageListData
    );
    window.scrollTo = jest.fn();
  });
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should display the managelist data", async () => {
    const mockStore = configureStore({
      reducer: {
        getShoppingListDataSlice: () => ({
          ...MOCK_SHOPPING_LIST_AEM_DATA,
        }),
        manageListSlice: () => ({
          ...MOCK_MANAGEMENT_LIST_DATA
        }),
        EmailSlice: () => ({
          ...MOCK_EMAIL_SLICE_DATA
        }),
        cartProductSlice: () => ({
          ...MOCK_CART_LIST_DATA
        }),
        gigyaslice: () => ({
          loggedIn: false,
          uid: "test-uid",
          isLoading: false,
        }),
        selectedStore: () => MockSelectedStore
      }

    });
    await act(async () => {
      render(
        <Provider store={mockStore}>
          <ManageList disclaimerData={MOCK_AEM_DISCLAIMER_DATA} />
        </Provider>
      );
    });

    const expectedText =
      MOCK_AEM_DISCLAIMER_DATA.data.shoppingListModelList.items[0].newList || "Add new";

    // Wait for the button to appear
    const button = await screen.findByRole("button", {
      name: new RegExp(expectedText, "i"),
    });

    expect(button).toBeInTheDocument();

    const elements = screen.getAllByText("Manage Lists");
    elements.forEach((element) => {
      expect(element).toBeInTheDocument();
    });

    fireEvent.click(button);
  });

  it("should display the Empty List message", async () => {
    const mockStore = configureStore({
      reducer: {
        getShoppingListDataSlice: () => ({
          ...MOCK_SHOPPING_LIST_AEM_DATA,
        }),
        manageListSlice: () => ({
          ...MOCK_MANAGEMENT_LIST_DATA,
          itemsList: [],
        }),
        EmailSlice: () => ({
          ...MOCK_EMAIL_SLICE_DATA
        }),
        cartProductSlice: () => ({
          ...MOCK_CART_LIST_DATA
        }),
        gigyaslice: () => ({
          loggedIn: false,
          uid: "test-uid",
          isLoading: false,
        }),
        selectedStore: () => MockSelectedStore
      },
    });
    await act(async () => {
      render(
        <Provider store={mockStore}>
          <ManageList disclaimerData={MOCK_AEM_DISCLAIMER_DATA} />
        </Provider>
      );
    });

    const expectedText =
      MOCK_AEM_DISCLAIMER_DATA.data.shoppingListModelList.items[0].newList || "Add new";

    // Wait for the button to appear
    const button = await screen.findByRole("button", {
      name: new RegExp(expectedText, "i"),
    });

    expect(button).toBeInTheDocument();

    const elements = screen.getAllByText("Manage Lists");
    elements.forEach((element) => {
      expect(element).toBeInTheDocument();
    });

    const emptyStateMessage = screen.getByText(
      /you currently don’t have any lists saved/i
    );
    expect(emptyStateMessage).toBeInTheDocument();

    fireEvent.click(button);
  });

  it("renders list actions dropdown", async () => {
    const mockStore = configureStore({
      reducer: {
        getShoppingListDataSlice: () => ({
          ...MOCK_SHOPPING_LIST_AEM_DATA,
        }),
        manageListSlice: () => ({
          ...MOCK_MANAGEMENT_LIST_DATA
        }),
        EmailSlice: () => ({
          ...MOCK_EMAIL_SLICE_DATA
        }),
        cartProductSlice: () => ({
          ...MOCK_CART_LIST_DATA
        }),
        gigyaslice: () => ({
          loggedIn: false,
          uid: "test-uid",
          isLoading: false,
        }),
        selectedStore: () => MockSelectedStore
      }

    });
    // store = mockStore(emptyState);
    await act(async () => {
      render(
        <Provider store={mockStore}>
          <ManageList disclaimerData={MOCK_AEM_DISCLAIMER_DATA} />
        </Provider>
      );
    });
  });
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

// describe("Rename ManageList Component", () => {
//   const mockRouter = {
//     push: jest.fn(),
//   };
//   const mockDispatch = jest.fn();
//   const mockReplace = jest.fn();

//   const mockOnStatusChange = { status: true };
//   beforeEach(() => {
//     (useRouter as jest.Mock).mockReturnValue(mockRouter);
//     (sendSalesforceInteraction as jest.Mock).mockResolvedValue({});

//     (useRouter as jest.Mock).mockReturnValue({
//       replace: mockReplace,
//       // push: jest.fn(),
//       // pathname: '/',
//       // query: {},
//       // asPath: '/'
//     });
//   });

//   afterEach(() => {
//     jest.clearAllMocks();
//   });

//   it("renders the dialog when onStatusChange.status is true", async () => {
//     await act(async () => {
//       render(
//         <Provider store={store}>
//           <RenameManageList
//             onStatusChange={mockOnStatusChange}
//             name="Test List"
//             listID="123"
//             loggedInStatus={true}
//             userID={userId}
//           />
//         </Provider>
//       );
//     });
//     expect(screen.getByText("Rename this shopping list?")).toBeInTheDocument();
//     expect(screen.getByDisplayValue("Test List")).toBeInTheDocument();
//   });

//   it("closes the dialog when cancel button is clicked", async () => {
//     await act(async () => {
//       render(
//         <Provider store={store}>
//           <RenameManageList
//             onStatusChange={mockOnStatusChange}
//             name="Test List"
//             listID="123"
//             loggedInStatus={true}
//             userID={userId}
//           />
//         </Provider>
//       );
//     });
//     fireEvent.click(screen.getByText("Cancel"));
//     expect(mockOnStatusChange.status).toBe(false);
//   });

//   it("updates list name on input change", async () => {
//     const mockOnStatusChange = { status: true };
//     await act(async () => {
//       render(
//         <Provider store={store}>
//           <RenameManageList
//             onStatusChange={mockOnStatusChange}
//             name="Test List"
//             listID="123"
//             loggedInStatus={true}
//             userID={userId}
//           />
//         </Provider>
//       );
//     });
//     const input = screen.getByPlaceholderText("Enter your list name");
//     fireEvent.change(input, { target: { value: "New List Name" } });
//     expect(input).toHaveValue("New List Name");
//   });

//   it("updates list name on input change", async () => {
//     const mockOnStatusChange = { status: true };
//     await act(async () => {
//       render(
//         <Provider store={store}>
//           <RenameManageList
//             onStatusChange={mockOnStatusChange}
//             name="Test List"
//             listID="123"
//             loggedInStatus={true}
//             userID={userId}
//           />
//         </Provider>
//       );
//     });
//     const newName = "Updated List Name";
//     const input = screen.getByPlaceholderText("Enter your list name");
//     fireEvent.change(input, { target: { value: newName } });
//     fireEvent.click(screen.getByText("Rename"));
//   });

//   // it("calls renameMangementList for anonymous user", async () => {
//   //   const mockOnStatusChange = { status: true };
//   //   await act(async () => {
//   //     render(
//   //       <Provider store={store}>
//   //         <RenameManageList
//   //           onStatusChange={mockOnStatusChange}
//   //           name="Test List"
//   //           listID="123"
//   //           loggedInStatus={false}
//   //           userID={userId}
//   //         />
//   //       </Provider>
//   //     );
//   //   });

//   //   const newName = "Updated List Name";
//   //   const input = screen.getByPlaceholderText("Enter your list name");
//   //   fireEvent.change(input, { target: { value: newName } });
//   //   fireEvent.click(screen.getByText("Rename"));
//   // });
// });

describe("Duplicate ManageList Component", () => {

  const mockRouter = {
    push: jest.fn(),
    replace: jest.fn(),
  };
  const mockReplace = jest.fn();
  jest.mock("@/helpers/shoppingListHelper", () => ({
    formatDate: jest.fn().mockReturnValue("formatted date"),
    listSlug: jest.fn().mockReturnValue("slugified-name_123"),
  }));
  const mockDispatch = jest.fn();
  (useRouter as jest.Mock).mockReturnValue({ replace: mockReplace });

  const mockOnStatusChange = { status: true };
  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    (useRouter as jest.Mock).mockReturnValue({
      replace: mockReplace
    });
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
            redirectList={true}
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

  // it("closes the dialog when cancel button is clicked", async () => {
  //   const mockOnStatusChange = { status: true };

  //   await act(async () => {
  //     render(
  //       <Provider store={store}>
  //         <DuplicateManageList
  //           onStatusChange={mockOnStatusChange}
  //           name="Test List"
  //           listID="123"
  //           loggedInStatus={true}
  //           updatedDate={"2025-03-01"}
  //           userID={userId}
  //           reloadList={true}
  //         />
  //       </Provider>
  //     );
  //   });
  //   fireEvent.click(screen.getByText("Cancel"));
  //   expect(mockOnStatusChange.status).toBe(false);
  // });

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

// describe.skip("Share ManageList Component", () => {
//   const mockDispatch = jest.fn();
//   const mockOnStatusChange = { status: true };
//   const mockProducts = [{ id: "1", name: "Product 1" }];
//   const mockCustom = [{ id: "c1", name: "Custom Item" }];
//   const mockResetProductsData = jest.fn();
//   beforeEach(() => {
//     (React.useState as jest.Mock)
//       .mockImplementationOnce(() => [true, jest.fn()]) // isModalOpen
//       .mockImplementationOnce(() => [false, jest.fn()]) // error
//       .mockImplementationOnce(() => ["", jest.fn()]) // recipientMail
//       .mockImplementationOnce(() => ["pdf-content", jest.fn()]); // emailPdfContent
//   });

//   afterEach(() => {
//     jest.clearAllMocks();
//   });

//   it("renders the dialog when onStatusChange.status is true", async () => {
//     await act(async () => {
//       render(
//         <Provider store={store}>
//           <ShareManageList
//             onStatusChange={mockOnStatusChange}
//             name="Test List"
//             products={mockProducts}
//             custom={mockCustom}
//             resetProductsData={mockResetProductsData}
//           />
//         </Provider>
//       );
//     });

//     expect(screen.getByText("Email your shopping list")).toBeInTheDocument();
//     expect(
//       screen.getByPlaceholderText("Enter your recipient email")
//     ).toBeInTheDocument();
//   });

//   it("closes the dialog when cancel button is clicked", async () => {
//     await act(async () => {
//       render(
//         <Provider store={store}>
//           <ShareManageList
//             onStatusChange={mockOnStatusChange}
//             name="Test List"
//             products={mockProducts}
//             custom={mockCustom}
//             resetProductsData={mockResetProductsData}
//           />
//         </Provider>
//       );
//     });

//     fireEvent.click(screen.getByText("Cancel"));
//     expect(mockOnStatusChange.status).toBe(false);
//   });

//   // it("updates recipient email and validates input", async () => {
//   //   const mockOnStatusChange = { status: true };

//   //   await act(async () => {
//   //     render(
//   //       <Provider store={store}>
//   //         <ShareManageList
//   //           onStatusChange={mockOnStatusChange}
//   //           name="Test List"
//   //           products={mockProducts}
//   //           custom={mockCustom}
//   //           resetProductsData={mockResetProductsData}
//   //         />
//   //       </Provider>
//   //     );
//   //   });

//   //   const input = screen.getByPlaceholderText("Enter your recipient email");

//   //   // Test invalid email
//   //   fireEvent.change(input, { target: { value: "invalid-email" } });
//   //   expect(screen.getByText("Invalid email format!")).toBeInTheDocument();
//   //   expect(screen.getByText("Send")).toBeDisabled();

//   //   // Test valid email
//   //   fireEvent.change(input, { target: { value: "valid@example.com" } });
//   //   expect(screen.queryByText("Invalid email format!")).not.toBeInTheDocument();
//   //   expect(screen.getByText("Send")).not.toBeDisabled();
//   // });
// });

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
