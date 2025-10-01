import React from "react";
import {
  render,
  screen,
  fireEvent,
  act,
} from "@testing-library/react";

// Mock ALL external dependencies first
jest.mock("@dxp-feed/gigya", () => ({
  useGigya: jest.fn(),
}));

jest.mock("@/helpers/shoppingListHelper", () => ({
  fetchAlgoliaProduct: jest.fn(() => Promise.resolve([])),
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppDispatch: jest.fn(),
  useAppSelector: jest.fn(),
  useEffect: jest.fn(),
  useRef: jest.fn(() => ({ current: false })),
  useState: jest.fn(),
}));

jest.mock("@/utils/redux/favouriteProduct/actions", () => ({
  fetchFavouriteProducts: jest.fn(() => ({
    type: "fetchFavouriteProducts/fulfilled",
    payload: []
  })),
}));

jest.mock("@/utils/redux/shoppingList", () => ({
  renameCustomMangementList: jest.fn(() => ({
    type: "renameCustomMangementList",
    payload: {}
  })),
  resetShoppingList: jest.fn(() => ({
    type: "resetShoppingList", 
    payload: {}
  })),
  updateShoppingListByStore: jest.fn(() => ({
    type: "updateShoppingListByStore",
    payload: {}
  })),
}));

jest.mock("@/utils/redux/shoppingList/actions", () => ({
  addOrUpdateListItemsToCart: jest.fn(() => ({
    type: "add_or_update_list_to_cart/fulfilled",
    payload: {}
  })),
  getShoppingCartItems: jest.fn(() => ({
    type: "getShoppingCartItems/fulfilled", 
    payload: {}
  })),
}));

jest.mock("@/utils/redux/favOffers", () => ({
  offersRemovedFromStorage: jest.fn(() => ({
    type: "offersRemovedFromStorage",
    payload: {}
  })),
}));

jest.mock("@/utils/hooks/useStoreDetails", () => ({
  useStoreDetails: jest.fn(),
}));

jest.mock("@/components/Loader", () => {
  return function MockLoader() {
    return <div data-testid="loader">Loader</div>;
  };
});

jest.mock("@/helpers/gigyaCentralSsoHook", () => ({
  useGigyaAccountInfo: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  usePathname: jest.fn(),
  useRouter: jest.fn(),
  useSearchParams: jest.fn(),
}));

jest.mock("@dxp-feed/ui", () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  Button: ({ children, onClick, ...props }: any) => (
    <button onClick={onClick} {...props}>
      {children}
    </button>
  ),
  Text: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

// Mock child components
jest.mock("@/templates/common/CartSidePanel/_components/AvailableOffers", () => {
  return function MockAvailableOffers() {
    return <div data-testid="available-offers">Available Offers</div>;
  };
});

jest.mock("@/templates/common/CartSidePanel/_components/AutomaticAddedOffers", () => {
  return function MockAutomaticAddedOffers() {
    return <div data-testid="automatic-offers">Automatic Offers</div>;
  };
});

jest.mock("@/templates/common/CartSidePanel/_components/CartAddedProducts", () => {
  return function MockCartAddedProducts({ item }: any) {
    return <div data-testid="cart-product">{item?.name || "Product"}</div>;
  };
});

// Import after mocking
import CartSidePanel from "@/templates/common/CartSidePanel";
import { useGigya } from "@dxp-feed/gigya";
import { useRouter, useSearchParams } from "next/navigation";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useRef,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";

describe("CartSidePanel", () => {
  const mockCountHandler = jest.fn();
  const mockSetIsPanelOpen = jest.fn();
  const mockPush = jest.fn();
  const mockDispatch = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    
    // Mock useGigya
    (useGigya as jest.Mock).mockReturnValue({
      gigya: {
        accounts: {
          getAccountInfo: jest.fn(({ callback }) =>
            callback({
              errorCode: 0,
              id_token: "test-token",
              UID: "test-uid",
            })
          ),
        },
      },
      isLoaded: true,
    });

    // Mock useRouter
    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
      pathname: "/",
    });

    // Mock useSearchParams
    const mockSearchParams = {
      keys: jest.fn().mockReturnValue([]),
    };
    (useSearchParams as jest.Mock).mockReturnValue(mockSearchParams);

    // Mock useStoreDetails
    (useStoreDetails as jest.Mock).mockReturnValue({
      storeID: null,
      storeRegion: "test-region",
    });

    // Mock useGigyaAccountInfo
    (useGigyaAccountInfo as jest.Mock).mockReturnValue(() =>
      Promise.resolve({ idToken: "test-token", uid: "test-uid" })
    );

    // Mock useAppDispatch
    (useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);
    mockDispatch.mockImplementation((action: any) => {
      if (typeof action === 'function') {
        return Promise.resolve({ type: 'async/fulfilled', payload: {} });
      }
      return action;
    });

    // Mock useAppSelector
    (useAppSelector as jest.Mock).mockImplementation((selector: any) => {
      const mockState = {
        selectedStore: {
          data: {
            storeNumber: "0333",
            storeId: "0333"
          }
        },
        shoppingListSlice: {
          shoppingListProducts: { products: [], custom: [] },
          isAuthenticated: false,
        },
        gigyaslice: {
          loggedIn: false,
          uid: "test-uid", 
          scene: "test-scene",
        },
        favoirateOffersSlice: {
          favOffers: {
            favouriteOffers: [],
            basketBuilderOffers: [],
          },
          offersToBeAdded: [],
          isLoading: false,
        }
      };
      return selector(mockState);
    });

    // Mock useRef
    (useRef as jest.Mock).mockReturnValue({ current: false });

    // Mock useState
    (useState as jest.Mock).mockImplementation((initialValue: any) => {
      return [initialValue, jest.fn()];
    });

    // Mock useEffect
    (useEffect as jest.Mock).mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("renders the component with list data", async () => {
    (useState as jest.Mock)
      .mockReturnValueOnce([[], jest.fn()]) 
      .mockReturnValueOnce([false, jest.fn()]) 
      .mockReturnValueOnce([[], jest.fn()]) 
      .mockReturnValueOnce([[], jest.fn()]);

    await act(async () => {
      render(
        <CartSidePanel
          productCount={0}
          countHandler={mockCountHandler}
          setIsPanelOpen={mockSetIsPanelOpen}
          sidePanelOpen={true}
        />
      );
    });

    expect(screen.getByText('You currently do not have any products in your shopping list')).toBeInTheDocument();
    expect(screen.getByText("Browse Products")).toBeInTheDocument();
  });

  it("navigates to products when Browse Products button is clicked", async () => {
    (useState as jest.Mock)
      .mockReturnValueOnce([[], jest.fn()]) 
      .mockReturnValueOnce([false, jest.fn()]) 
      .mockReturnValueOnce([[], jest.fn()]) 
      .mockReturnValueOnce([[], jest.fn()]); 

    await act(async () => {
      render(
        <CartSidePanel
          productCount={0}
          countHandler={mockCountHandler}
          sidePanelOpen={true}
          setIsPanelOpen={mockSetIsPanelOpen}
        />
      );
    });

    const browseButton = screen.getByText("Browse Products");
    fireEvent.click(browseButton);

    expect(mockPush).toHaveBeenCalledWith("/products");
    expect(mockSetIsPanelOpen).toHaveBeenCalledWith(false);
  });

  it("navigates to shopping list when View List button is clicked with products", async () => {
    (useState as jest.Mock)
      .mockReturnValueOnce([[{ name: "Test Product" }], jest.fn()]) 
      .mockReturnValueOnce([false, jest.fn()]) 
      .mockReturnValueOnce([[], jest.fn()]) 
      .mockReturnValueOnce([[], jest.fn()]); 

    await act(async () => {
      render(
        <CartSidePanel
          productCount={1}
          countHandler={mockCountHandler}
          sidePanelOpen={true}
          setIsPanelOpen={mockSetIsPanelOpen}
        />
      );
    });

    const editButton = screen.getByText("View List");
    fireEvent.click(editButton);

    expect(mockPush).toHaveBeenCalledWith("/shopping-list");
    expect(mockSetIsPanelOpen).toHaveBeenCalledWith(false);
  });

  it("displays empty state when no products are in the list", async () => {
    (useState as jest.Mock)
      .mockReturnValueOnce([[], jest.fn()]) 
      .mockReturnValueOnce([false, jest.fn()]) 
      .mockReturnValueOnce([[], jest.fn()]) 
      .mockReturnValueOnce([[], jest.fn()]); 

    await act(async () => {
      render(
        <CartSidePanel
          productCount={0}
          countHandler={mockCountHandler}
          setIsPanelOpen={mockSetIsPanelOpen}
          sidePanelOpen={true}
        />
      );
    });

    expect(screen.getByText('You currently do not have any products in your shopping list')).toBeInTheDocument();
  });

  it("handles gigya authentication flow", async () => {
    (useState as jest.Mock)
      .mockReturnValueOnce([[], jest.fn()]) 
      .mockReturnValueOnce([false, jest.fn()]) 
      .mockReturnValueOnce([[], jest.fn()]) 
      .mockReturnValueOnce([[], jest.fn()]); 

    await act(async () => {
      render(
        <CartSidePanel
          productCount={0}
          countHandler={mockCountHandler}
          setIsPanelOpen={mockSetIsPanelOpen}
          sidePanelOpen={true}
        />
      );
    });

    expect(useAppSelector).toHaveBeenCalled();
    expect(useAppDispatch).toHaveBeenCalled();
  });

  it("displays loader when loading", async () => {
    (useState as jest.Mock)
      .mockReturnValueOnce([[], jest.fn()]) 
      .mockReturnValueOnce([true, jest.fn()]) 
      .mockReturnValueOnce([[], jest.fn()]) 
      .mockReturnValueOnce([[], jest.fn()]); 

    await act(async () => {
      render(
        <CartSidePanel
          productCount={0}
          countHandler={mockCountHandler}
          setIsPanelOpen={mockSetIsPanelOpen}
          sidePanelOpen={true}
        />
      );
    });

    expect(screen.getByTestId("loader")).toBeInTheDocument();
  });

  it("renders products when available", async () => {
    const mockProducts = [
      { articleNumber: "123", name: "Milk", quantity: 2 },
      { articleNumber: "456", name: "Bread", quantity: 1 }
    ];

    (useState as jest.Mock)
      .mockReturnValueOnce([mockProducts, jest.fn()]) 
      .mockReturnValueOnce([false, jest.fn()]) 
      .mockReturnValueOnce([[], jest.fn()]) 
      .mockReturnValueOnce([[], jest.fn()]); 

    await act(async () => {
      render(
        <CartSidePanel
          productCount={2}
          countHandler={mockCountHandler}
          sidePanelOpen={true}
          setIsPanelOpen={mockSetIsPanelOpen}
        />
      );
    });

    expect(screen.getByText("View List")).toBeInTheDocument();
  });
});
