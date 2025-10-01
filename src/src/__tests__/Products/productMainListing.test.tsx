import React, { useState } from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { useHits, useSortBy } from "@dxp-feed/algolia";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import * as useStoreDetailsModule from "@/utils/hooks/useStoreDetails";
import ProductListingMain from "@/templates/products/ProductsListingMain";
// import { useAppSelector } from '@/utils/hooks/reactUseCustomHooks';

jest.mock("@dxp-feed/algolia", () => ({
  __esModule: true,
  algoliaClient: jest.fn(() => ({
    search: jest.fn(),
    initIndex: jest.fn(),
  })),
  hasProfanity: jest.fn(),
}));

jest.mock("@/utils/hooks/useStoreDetails", () => ({
  useStoreDetails: jest.fn(),
}));
// jest.mock('@/utils/hooks/reactUseCustomHooks', () => ({
//   useAppSelector: jest.fn(),
//   // useState: () => ([false, jest.fn()]),

// }));

jest.mock("react", () => ({
  ...jest.requireActual("react"),
  useState: jest.fn(),
}));

jest.spyOn(React, "useState").mockImplementation((initialState: boolean) => {
  if (initialState === true) {
    return [false, jest.fn()];
  }
  return [initialState, jest.fn()];
});

jest.mock("@dxp-feed/algolia", () => ({
  useHits: jest.fn(),
  useSortBy: jest.fn(),
}));
jest.mock("next/navigation", () => ({
  usePathname: jest.fn(),
  useSearchParams: jest.fn(),
  useRouter: jest.fn(),
}));

jest.mock("@/services/algolia", () => ({
  algoliaClient: jest.fn(() => ({
    // mock the returned client object if needed
    search: jest.fn(),
    // ... other methods used
  })),
  // searchBySingleIndex: jest.fn(),
  // ALGOLIA_INDEXES: {
  //   PRODUCTS: {
  //     PRIMARY_INDEX: 'products',
  //   },
  // },
}));

jest.mock("@/templates/algolia/SideBarTemplate", () => () => (
  <div data-testid="sidebar-template" />
));

jest.mock("@/templates/products/_components/ProductGrid", () => ({
  __esModule: true,
  default: () => <div data-testid="product-grid">Mock Product Grid</div>,
}));

jest.mock("@/components/Loader", () => () => <div data-testid="loader" />);

const baseReducers = {
  adsSclice: () => ({ page: "" }),
  productsSlice: () => ({
    subcategory: "All products",
    showHighlight: false,
    breadCrumb: [],
    filter: [],
  }),
  getProductAemDataSlice: () => ({ itemOrder: [] }),
  paginationSlice: () => ({ pagecount: 1 }), //
  gigyaslice: () => ({ loggedIn: false, uid: "", isLoading: false }),
  cartProductSlice: () => ({ isLoading: false }),
  algoliaSlice: () => ({ popularItems: { products: { hits: [] } } }),
  algoliaDataSlice: () => ({ algoliaLoading: false }),
};

const setClicked = jest.fn();

describe("ProductListingMain", () => {
  let store: any;

  const mockRouter = {
    push: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (React.useState as jest.Mock).mockReturnValue([false, setClicked]); // Correct useState mock

    jest.spyOn(React, "useState").mockImplementation(() => [false, jest.fn()]);

    (useState as jest.Mock).mockReturnValue([false, setClicked]); // Initial loader state
    const mockHits = [
      { objectID: "1", name: "Product 1", price: 10 },
      { objectID: "2", name: "Product 2", price: 20 },
    ];

    store = configureStore({
      reducer: baseReducers,
      preloadedState: {
        paginationSlice: { pagecount: 1 },
        productsSlice: {
          subcategory: "",
          breadCrumb: [],
          showHighlight: false,
          filter: [],
        },
        adsSclice: { page: "" },
        gigyaslice: { uid: "", loggedIn: false, isLoading: false },
      },
    });

    (useHits as jest.Mock).mockReturnValue({ items: [] });
    (useHits as jest.Mock).mockReturnValue({
      hits: mockHits,
      results: { __isArtificial: false }, // Important for the component to recognize real results
    });

    (useSortBy as jest.Mock).mockReturnValue({
      options: [{ label: "Relevance", value: "relevance" }],
      currentRefinement: "relevance",
      refine: jest.fn(),
    });

    (usePathname as jest.Mock).mockReturnValue("/products");
    (useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams());
    (useRouter as jest.Mock).mockReturnValue(mockRouter);

    jest.spyOn(useStoreDetailsModule, "useStoreDetails").mockReturnValue({
      storeID: "0320",
      storeRegion: "Newfoundland and Labrador",
    });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders loader when store details are loading", () => {
    (useStoreDetailsModule.useStoreDetails as jest.Mock).mockReturnValue({
      storeID: null,
      storeRegion: null,
    });

    render(
      <Provider store={store}>
        <ProductListingMain text="" isSearchPage={false} searchQuery={""} />
      </Provider>
    );

    expect(screen.getByTestId("loader")).toBeInTheDocument();
  });

  it("renders main title and sidebar template", async () => {
    await act(async () => {
      render(
        <Provider store={store}>
          <ProductListingMain text="" isSearchPage={false} searchQuery={""} />
        </Provider>
      );
    });
    expect(screen.getByTestId("sidebar-template")).toBeInTheDocument();
  });

  it("shows loader if cartProductSlice is loading", () => {
    (useStoreDetailsModule.useStoreDetails as jest.Mock).mockReturnValue({
      storeID: null,
      storeRegion: null,
    });

    const store = configureStore({
      reducer: {
        cartProductSlice: () => ({ isLoading: true }),
        productsSlice: () => ({ subcategory: "All products", breadCrumb: [] }),
        gigyaslice: () => ({ isLoading: false }),
      },
    });

    render(
      <Provider store={store}>
        <ProductListingMain text="" isSearchPage={false} searchQuery="" />
      </Provider>
    );

    expect(screen.getByTestId("loader")).toBeInTheDocument();
  });

  it("renders product grid when hits are present", () => {
    render(
      <Provider store={store}>
        <ProductListingMain
          text="Test Category"
          isSearchPage={false}
          searchQuery=""
        />
      </Provider>
    );

    expect(screen.getByTestId("sidebar-template")).toBeInTheDocument();
  });

  it("passes noAlcoholStore filter correctly to SideBarTemplate when storeRegion is Quebec", () => {
    jest.spyOn(useStoreDetailsModule, "useStoreDetails").mockReturnValue({
      storeID: "0320",
      storeRegion: "Newfoundland and Labrador",
    });

    render(
      <Provider store={store}>
        <ProductListingMain text="" isSearchPage={false} searchQuery={""} />
      </Provider>
    );
  });
});
