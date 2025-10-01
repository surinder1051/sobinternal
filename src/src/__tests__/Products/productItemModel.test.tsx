import React, { useState as useStateMock } from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import ProductItemModal from "@/components/ProductItemModal";
import { searchBySingleIndex } from "@/services/algolia";
import { Provider } from "react-redux";
import store from "@/utils/redux/store";
import * as AlgoliaModule from "@/services/algolia";
import { useGigya, useGigyaAccount, useGigyaLogout } from "@dxp-feed/gigya";

jest.mock("@/services/algolia", () => ({
  __esModule: true,
  searchBySingleIndex: jest.fn(),
  algolia: {
    multiIndexSearch: jest.fn(),
  },
}));

jest.mock("@/utils/hooks/useStoreDetails", () => ({
  useStoreDetails: () => ({
    storeID: "123",
    storeRegion: "US",
  }),
}));

jest.mock("@dxp-feed/gigya", () => ({
  // Use jest.fn() to mock the async function and add the desired behavior
  useGigya: jest.fn(),
  useGigyaAccount: jest.fn(),
  useGigyaLogout: jest.fn(),
}));

const mockStore = {
  ...store,
  getState: () => ({
    shoppingListSlice: {
      isLoading: false,
    },
  }),
};
const userId = "sample user ID"
describe("ProductItemModal", () => {
  const mockOnClose = jest.fn();
  const defaultProps = {
    modalHeading: "Test Modal",
    IsSingleIngredient: false,
    isOpen: true,
    onClose: mockOnClose,
    dataItems: "Test Data",
    buttonText: "Confirm",
    listOfProducts: [{ products: { ingredient: "Test Ingredient" } }],
    clickedFrom: "recipepage",
  };

  const mockLocalStorage = {
    getItem: jest.fn(),
  };
  Object.defineProperty(window, "localStorage", {
    value: mockLocalStorage,
    writable: true,
  });

  beforeEach(() => {
    jest.clearAllMocks();
    mockLocalStorage.getItem.mockReturnValue(null);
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
    jest.spyOn(AlgoliaModule.algolia, "multiIndexSearch").mockResolvedValue({
      results: [{ hits: [{ objectID: "1", name: "Product 1" }] }],
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders modal with correct heading when not loading", async () => {
    render(
      <Provider store={store}>
        <ProductItemModal {...defaultProps} />
      </Provider>
    );
    await waitFor(() => {
      expect(screen.getByText("Test Modal")).toBeInTheDocument();
    });
  });

  it("uses localStorage fallback when storeID is not available", async () => {
    mockLocalStorage.getItem.mockReturnValue(
      JSON.stringify({ storeNumber: 456 })
    );

    jest.doMock("@/utils/hooks/useStoreDetails", () => ({
      useStoreDetails: () => ({
        storeID: null,
        storeRegion: "US",
      }),
    }));

    render(
      <Provider store={store}>
        <ProductItemModal {...defaultProps} />
      </Provider>
    );

    await waitFor(() => {
      expect(mockLocalStorage.getItem).toHaveBeenCalledWith("store");
    });
  });

  it("handles localStorage fallback when store data is null", async () => {
    mockLocalStorage.getItem.mockReturnValue(null);

    render(
      <Provider store={store}>
        <ProductItemModal {...defaultProps} />
      </Provider>
    );

    await waitFor(() => {
      expect(mockLocalStorage.getItem).toHaveBeenCalledWith("store");
    });
  });

  it("constructs correct filters for productpage with hierarchical categories", async () => {
    const productPageProps = {
      ...defaultProps,
      clickedFrom: "productpage",
      listOfProducts: [
        {
          objectID: "prod1",
          name: "Test Product",
          hierarchicalCategories: {
            lvl1: ["Beverages > Soda"],
            lvl0: ["Beverages"],
          },
        },
      ],
    };

    render(
      <Provider store={store}>
        <ProductItemModal {...productPageProps} />
      </Provider>
    );

    await waitFor(() => {
      expect(AlgoliaModule.algolia.multiIndexSearch).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({
            filters: expect.stringContaining(
              'hierarchicalCategories.lvl1:"Beverages > Soda"'
            ),
          }),
        ])
      );
    });
  });

  it("falls back to lvl0 when lvl1 is not available in productpage", async () => {
    const productPageProps = {
      ...defaultProps,
      clickedFrom: "productpage",
      listOfProducts: [
        {
          objectID: "prod1",
          name: "Test Product",
          hierarchicalCategories: {
            lvl0: ["Snacks"],
          },
        },
      ],
    };

    render(
      <Provider store={store}>
        <ProductItemModal {...productPageProps} />
      </Provider>
    );

    await waitFor(() => {
      expect(AlgoliaModule.algolia.multiIndexSearch).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({
            filters: expect.stringContaining(
              'hierarchicalCategories.lvl0:"Snacks"'
            ),
          }),
        ])
      );
    });
  });

  it("handles product without hierarchicalCategories", async () => {
    const productPageProps = {
      ...defaultProps,
      clickedFrom: "productpage",
      listOfProducts: [
        {
          objectID: "prod1",
          name: "Test Product",
        },
      ],
    };

    render(
      <Provider store={store}>
        <ProductItemModal {...productPageProps} />
      </Provider>
    );

    await waitFor(() => {
      expect(AlgoliaModule.algolia.multiIndexSearch).toHaveBeenCalled();
    });
  });

  it("sets loading to false after error", async () => {
    const errorMock = new Error("Network error");
    jest
      .spyOn(AlgoliaModule.algolia, "multiIndexSearch")
      .mockRejectedValue(errorMock);

    render(
      <Provider store={store}>
        <ProductItemModal {...defaultProps} />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText("Test Modal")).toBeInTheDocument();
    });

    expect(screen.queryByTestId("loader")).not.toBeInTheDocument();
  });

  it('displays "No products available" for single ingredient with empty results', async () => {
    jest.spyOn(AlgoliaModule.algolia, "multiIndexSearch").mockResolvedValue({
      results: [{ hits: [] }],
    });

    render(
      <Provider store={store}>
        <ProductItemModal {...defaultProps} IsSingleIngredient={true} />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText("No products available")).toBeInTheDocument();
    });
  });

  it("does not fetch data when modal is closed", () => {
    render(
      <Provider store={store}>
        <ProductItemModal {...defaultProps} isOpen={false} />
      </Provider>
    );

    expect(AlgoliaModule.algolia.multiIndexSearch).not.toHaveBeenCalled();
  });

  it("refetches data when listOfProducts changes", async () => {
    const { rerender } = render(
      <Provider store={store}>
        <ProductItemModal {...defaultProps} />
      </Provider>
    );

    await waitFor(() => {
      expect(AlgoliaModule.algolia.multiIndexSearch).toHaveBeenCalledTimes(1);
    });

    const newProps = {
      ...defaultProps,
      listOfProducts: [{ ingredient: "New Ingredient" }],
    };

    rerender(
      <Provider store={store}>
        <ProductItemModal {...newProps} />
      </Provider>
    );

    await waitFor(() => {
      expect(AlgoliaModule.algolia.multiIndexSearch).toHaveBeenCalledTimes(2);
    });
  });

  it("uses ingredient as query for recipe page search", async () => {
    const recipeProps = {
      ...defaultProps,
      clickedFrom: "recipepage",
      listOfProducts: [{ ingredient: "tomato" }],
    };

    render(
      <Provider store={store}>
        <ProductItemModal {...recipeProps} />
      </Provider>
    );

    await waitFor(() => {
      expect(AlgoliaModule.algolia.multiIndexSearch).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({
            query: "tomato",
          }),
        ])
      );
    });
  });

  it("does not render buttonText when not provided", async () => {
    render(
      <Provider store={store}>
        <ProductItemModal {...defaultProps} buttonText="" />
      </Provider>
    );

    await waitFor(() => {
      expect(
        screen.queryByRole("button", { name: /confirmation/i })
      ).not.toBeInTheDocument();
    });
  });

  it("renders confirmation button when buttonText is truthy", async () => {
    render(
      <Provider store={store}>
        <ProductItemModal {...defaultProps} buttonText="Add to Cart" />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText("Add to Cart")).toBeInTheDocument();
    });
  });

  it("handles products with empty hierarchicalCategories object", async () => {
    const productPageProps = {
      ...defaultProps,
      clickedFrom: "productpage",
      listOfProducts: [
        {
          objectID: "prod1",
          name: "Test Product",
          hierarchicalCategories: {},
        },
      ],
    };

    render(
      <Provider store={store}>
        <ProductItemModal {...productPageProps} />
      </Provider>
    );

    await waitFor(() => {
      expect(AlgoliaModule.algolia.multiIndexSearch).toHaveBeenCalled();
    });
  });

  it("handles multiple products with mixed category structures", async () => {
    const mixedProps = {
      ...defaultProps,
      listOfProducts: [
        { ingredient: "tomato" },
        {
          objectID: "prod1",
          hierarchicalCategories: { lvl1: ["Food > Vegetables"] },
        },
        {
          objectID: "prod2",
          hierarchicalCategories: { lvl0: ["Beverages"] },
        },
      ],
    };

    render(
      <Provider store={store}>
        <ProductItemModal {...mixedProps} />
      </Provider>
    );

    await waitFor(() => {
      expect(AlgoliaModule.algolia.multiIndexSearch).toHaveBeenCalledWith(
        expect.arrayContaining([
          expect.objectContaining({ query: "tomato" }),
          expect.any(Object),
          expect.any(Object),
        ])
      );
    });
  });

  it("calls onClose when confirmation button is clicked", async () => {
    render(
      <Provider store={store}>
        <ProductItemModal {...defaultProps} buttonText="Confirm" />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText("Confirm")).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText("Confirm"));
    expect(mockOnClose).toHaveBeenCalled();
  });
});
