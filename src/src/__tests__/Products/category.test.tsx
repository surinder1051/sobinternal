import React, { Dispatch, SetStateAction } from "react";
import { act, render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import Category from "@/app/[locale]/(root)/products/category/[category]/category";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { ProductGrid } from "@/templates/products/_components/ProductGrid";

// Type for our useState mock
type UseStateMock<T> = [T, Dispatch<SetStateAction<T>>];

// Mock all necessary modules
jest.mock("@/utils/hooks/useStoreDetails", () => ({
  useStoreDetails: jest.fn(),
}));

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
  useParams: jest.fn(),
  useSearchParams: jest.fn(),
}));

jest.mock("@/templates/algolia/SideBarTemplate", () => () => (
  <div data-testid="sidebar-template" />
));

jest.mock("@/templates/products/_components/ProductGrid", () => () => (
  <div data-testid="product-grid" />
));

jest.mock("@/components/Loader", () => () => <div data-testid="loader" />);

jest.mock("@dxp-feed/ui", () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  Row: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  Columns: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  Text: ({ children, ...props }: any) => <span {...props}>{children}</span>,
}));

describe("Category Page", () => {
  let store: ReturnType<typeof configureStore>;
  const mockRouter = {
    push: jest.fn(),
  };

  // Properly typed useState mock
  const mockSetState = jest.fn();
  const mockUseState = <T,>(initialValue: T): UseStateMock<T> => [
    initialValue,
    mockSetState,
  ];

  beforeEach(() => {
    // Create store with simple reducers
    store = configureStore({
      reducer: {
        productsSlice: (state = { subcategory: "test-category" }) => state,
        cartProductSlice: (state = {}) => state,
        getProductAemDataSlice: (state = { isLoading: false }) => state,
        common: (state = { pagination: 15 }) => state,
        productsListing: (state = {}) => state,
        ads: (state = {}) => state,
      },
    });

    // Mock router
    (useRouter as jest.Mock).mockReturnValue(mockRouter);
    (useParams as jest.Mock).mockReturnValue({ category: "test-category" });
    (useSearchParams as jest.Mock).mockReturnValue(new URLSearchParams());

    // Mock React hooks with proper typing
    // jest.spyOn(React, 'useState').mockImplementation(mockUseState as any);
    jest.spyOn(React, "useEffect").mockImplementation((f) => f());
    jest.spyOn(React, "useCallback").mockImplementation((f) => f);
    // Mock all useState hooks with values that will show main content
    jest
      .spyOn(React, "useState")
      .mockImplementationOnce(() => [false, jest.fn()]) // isFilterVisible
      .mockImplementationOnce(() => [false, jest.fn()]) // isCatVisible
      .mockImplementationOnce(() => [false, jest.fn()]) // isSortVisible
      .mockImplementationOnce(() => [true, jest.fn()]) // isInitialized (true)
      .mockImplementationOnce(() => [false, jest.fn()]); // clicked (false)

    // Clear all mocks
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("renders loader when store details are loading", () => {
    (useStoreDetails as jest.Mock).mockReturnValue({
      storeID: null,
      storeRegion: null,
    });

    render(
      <Provider store={store}>
        <Category />
      </Provider>
    );

    expect(screen.getByTestId("loader")).toBeInTheDocument();
  });

  it("renders main content when data is loaded", async () => {
    (useStoreDetails as jest.Mock).mockReturnValue({
      storeID: "0320",
      storeRegion: "Newfoundland and Labrador",
    });

    await act(async () => {
      render(
        <Provider store={store}>
          <Category />
        </Provider>
      );
    });

    expect(screen.getByTestId("sidebar-template")).toBeInTheDocument();
    // expect(screen.getByTestId('product-grid')).toBeInTheDocument();
  });
  it("renders main title and sidebar template", async () => {
    await act(async () => {
      render(
        <Provider store={store}>
          <Category />
        </Provider>
      );
    });
    // expect(screen.getByText('Products')).toBeInTheDocument();
    expect(screen.getByTestId("sidebar-template")).toBeInTheDocument();
  });
});
