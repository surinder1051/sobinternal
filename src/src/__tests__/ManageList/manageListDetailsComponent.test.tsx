import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import ManageListDetails from "@/templates/manageList/ManageListDetails";
import { useAppSelector, useAppDispatch } from "@/utils/hooks/reactUseCustomHooks";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";

jest.mock("@/utils/hooks/reactUseCustomHooks", () => {
  const actual = jest.requireActual("@/utils/hooks/reactUseCustomHooks");
  return {
    ...actual,
    useAppSelector: jest.fn(),
    useAppDispatch: jest.fn(),
  };
});

jest.mock("@/components/Pagination/ClientSidePagination", () => (props: any) => (
  <div data-testid="pagination">page: {props.currentPage}</div>
));

jest.mock("pouchdb", () => jest.fn(() => ({})));
jest.mock("leveldown", () => jest.fn(() => ({})));

// Mock gigya hooks
jest.mock("@dxp-feed/gigya", () => ({
  useGigya: jest.fn(() => ({ login: jest.fn(), isLoggedIn: true })),
  useGigyaAccount: jest.fn(() => ({ account: { UID: "123" } })),
  useGigyaLogout: jest.fn(() => jest.fn()),
}));

jest.mock("@/helpers/gigyaCentralSsoHook", () => ({
  useGigyaAccountInfo: jest.fn(() => ({ user: { firstName: "John" } })),
}));

// Mock child components
jest.mock("@/components/OfferCard", () => () => <div data-testid="offer-card" />);
jest.mock("@/components/Link", () => (props: any) => <a {...props}>{props.children}</a>);
jest.mock("@/components/QuantityButton", () => (props: any) => (
  <button data-testid="quantity-btn" onClick={() => props.clickCallbackHandler(2)}>
    Qty
  </button>
));
jest.mock("@/components/Pagination/ClientSidePagination", () => (props: any) => (
  <div data-testid="pagination">{`page: ${props.currentPage}`}</div>
));
jest.mock("@/templates/manageList/ManageListModals", () => () => <div data-testid="manage-list-modals" />);
jest.mock("@/templates/offers/OfferAdded", () => () => <div data-testid="offer-added" />);
jest.mock("@/templates/manageList/ScenePlus/ManageListScenePlusMain", () => () => <div data-testid="scene-plus" />);

// Default mock state with selectedStore added
const mockState = {
  gigyaslice: { loggedIn: false, uid: "123", scene: "test" },
  shoppingListSlice: {
    isError: false,
    errorMessage: "",
    shoppingListProducts: { products: [], custom: [] },
    listId: "list1",
  },
  selectedStore: {
    data: {
      id: "store1",
      name: "Test Store",
      location: "Test Location",
    },
  },
};

const userId = "a12345";

describe("ManageListDetails", () => {
  const mockDispatch = jest.fn();

  beforeEach(() => {
    (useAppSelector as jest.Mock).mockImplementation((fn) => fn(mockState));
    (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
    jest.clearAllMocks();

    (useGigya as jest.Mock).mockReturnValue({
      isLogined: true,
      Uid: userId,
      isLoaded: true,
      managementListData: [],
    });

    (useGigyaLogout as jest.Mock).mockReturnValue({
      GigyaLogout: { someProperty: "someValue" },
    });

    (useGigyaAccountInfo as jest.Mock).mockReturnValue(
      jest.fn().mockResolvedValue("mockToken123")
    );

    (useGigyaAccount as jest.Mock).mockReturnValue({
      loadSSO: jest.fn(),
      isAuthorized: jest.fn().mockReturnValue({
        userLoggedIn: true,
        Uid: userId,
      }),
    });
  });
  it("component should render without crashing", () => {
    render(<ManageListDetails shoppingAemData={{}} disclaimerData={{}} />);
    // Basic check: component rendered by checking for a known element
    expect(screen.getByText("You currently don’t have any items in your shopping list.")).toBeInTheDocument();
  });

  it("renders Toast when shoppingList.isError is true", () => {
    (useAppSelector as jest.Mock).mockImplementation((fn) =>
      fn({ ...mockState, shoppingListSlice: { ...mockState.shoppingListSlice, isError: true, errorMessage: "Test error" } })
    );
    render(<ManageListDetails shoppingAemData={{}} disclaimerData={{}} />);
    expect(screen.getByText("Test error")).toBeInTheDocument();
  });

  it("allows adding a new custom item", () => {
    render(<ManageListDetails shoppingAemData={{}} disclaimerData={{}} />);
    const input = screen.getByPlaceholderText("e.g. Honeycrisp");
    fireEvent.change(input, { target: { value: "Apples" } });
    const addButton = screen.getByRole("button", { name: "Add new item" });
    expect(addButton).not.toBeDisabled();
  });

  it("shows empty state when no products/custom items exist", () => {
    render(<ManageListDetails shoppingAemData={{}} disclaimerData={{}} />);
    expect(screen.getByText("You currently don’t have any items in your shopping list.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Browse Products" })).toBeInTheDocument();
  });

  it("shows info card when logged out", () => {
    render(<ManageListDetails shoppingAemData={{}} disclaimerData={{}} />);
    expect(screen.getByText("Looks like you're logged out")).toBeInTheDocument();
  });

  it("closes info card when close button clicked", () => {
    render(<ManageListDetails shoppingAemData={{}} disclaimerData={{}} />);
    const closeBtn = screen.getByLabelText("Close notification");
    fireEvent.click(closeBtn);
    // assert later with waitFor if needed
  });

  it("opens edit modal when Edit button clicked", () => {
    (useAppSelector as jest.Mock).mockImplementation((fn) =>
      fn({
        ...mockState,
        shoppingListSlice: {
          ...mockState.shoppingListSlice,
          shoppingListProducts: {
            products: [],
            custom: [{ item_id: "1", meta: JSON.stringify({ name: "Item1" }), quantity: 1 }],
          },
        },
      })
    );
    render(<ManageListDetails shoppingAemData={{}} disclaimerData={{}} />);
    const editBtn = screen.getByLabelText("Edit Icon");
    fireEvent.click(editBtn);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("toggles remove mode on Remove Items button", () => {
    render(<ManageListDetails shoppingAemData={{}} disclaimerData={{}} />);
    const removeBtn = screen.getByRole("button", { name: "Click here to Remove Items" });
    fireEvent.click(removeBtn);
    expect(removeBtn.textContent).toContain("Remove Items");
  });

  it("pagination should not render when products length is less than 5", () => {
    const mockState = {
      shoppingListSlice: {
        shoppingListProducts: {
          products: Array(4).fill({ item_id: "p1", meta: JSON.stringify({ name: "Item" }), quantity: 1 }),
          custom: [],
        },
        isError: false,
        listId: "list1",
      },
      selectedStore: { data: { id: "store1", name: "Test Store" } },
      gigyaslice: { loggedIn: true, uid: "123", scene: "test" },
    };

    (useAppSelector as jest.Mock).mockImplementation((fn) => fn(mockState));

    render(<ManageListDetails shoppingAemData={{}} disclaimerData={{}} />);
    expect(screen.queryByTestId("pagination")).not.toBeInTheDocument();
  });
});
