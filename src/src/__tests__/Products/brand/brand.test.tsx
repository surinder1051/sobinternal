import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { useRouter } from "next/navigation";
import Brand from "@/app/[locale]/(root)/products/brand/[brand]/brand";
import { setSubcategory, clearFilters } from "@/utils/redux/productsListing";
import { setPagecount } from "@/utils/redux/common/pagination";
import { setCurrentPage } from "@/utils/redux/ads";
// Mock the next/navigation module
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
  useParams: jest.fn(),
}));

// Mock the custom hooks and components
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppDispatch: jest.fn(),
  useAppSelector: jest.fn(),
  useCallback: jest.fn((cb) => cb),
  useEffect: jest.fn((cb) => cb()),
  useState: jest.fn(),
}));

jest.mock("@/utils/hooks/useStoreDetails", () => ({
  useStoreDetails: jest.fn(),
}));

jest.mock("@/templates/algolia/SideBarTemplate", () => ({
  __esModule: true,
  default: ({ children }) => <div>{children}</div>,
}));

jest.mock("@/templates/products/_components/ProductGrid", () => ({
  __esModule: true,
  ProductGrid: ({ toggleFilter, toggleCategory, toggleSort }) => (
    <div>
      <button onClick={toggleFilter}>Toggle Filter</button>
      <button onClick={toggleCategory}>Toggle Category</button>
      <button onClick={toggleSort}>Toggle Sort</button>
    </div>
  ),
}));

jest.mock("@/components/Loader", () => ({
  __esModule: true,
  default: () => <div>Loading...</div>,
}));

describe("Brand Component", () => {
  let mockDispatch: jest.Mock<any, any, any>,
    mockRouter,
    mockUseParams,
    mockUseSelector,
    mockUseState;

  beforeEach(() => {
    mockDispatch = jest.fn();
    mockRouter = {
      push: jest.fn(),
    };
    mockUseParams = {
      brand: "test-brand",
    };

    mockUseSelector = jest
      .fn()
      .mockReturnValueOnce({}) // productsSlice
      .mockReturnValueOnce({}) // cartProductSlice
      .mockReturnValueOnce({ isLoading: false }); // getProductAemDataSlice

    mockUseState = jest
      .fn()
      .mockImplementationOnce((init) => [init, jest.fn()]) // isFilterVisible
      .mockImplementationOnce((init) => [init, jest.fn()]) // isCatVisible
      .mockImplementationOnce((init) => [init, jest.fn()]) // isSortVisible
      .mockImplementationOnce((init) => [init, jest.fn()]) // isFirstRender
      .mockImplementationOnce((init) => [init, jest.fn()]); // clicked

    // Setup mocks
    useRouter.mockReturnValue(mockRouter);
    jest
      .requireMock("next/navigation")
      .useParams.mockReturnValue(mockUseParams);
    jest
      .requireMock("@/utils/hooks/reactUseCustomHooks")
      .useAppDispatch.mockReturnValue(mockDispatch);
    jest
      .requireMock("@/utils/hooks/reactUseCustomHooks")
      .useAppSelector.mockImplementation(mockUseSelector);
    jest
      .requireMock("@/utils/hooks/reactUseCustomHooks")
      .useState.mockImplementation(mockUseState);
    jest
      .requireMock("@/utils/hooks/useStoreDetails")
      .useStoreDetails.mockReturnValue({
        storeID: "test-store",
        storeRegion: "test-region",
      });
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders without crashing", () => {
    render(
      <Provider store={configureStore({ reducer: {} })}>
        <Brand />
      </Provider>
    );

    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("displays loader when storeID is not available", () => {
    jest
      .requireMock("@/utils/hooks/useStoreDetails")
      .useStoreDetails.mockReturnValue({
        storeID: null,
        storeRegion: null,
      });

    render(
      <Provider store={configureStore({ reducer: {} })}>
        <Brand />
      </Provider>
    );

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("dispatches initial actions on mount", () => {
    render(
      <Provider store={configureStore({ reducer: {} })}>
        <Brand />
      </Provider>
    );

    expect(mockDispatch).toHaveBeenCalledWith(setSubcategory("test-brand"));
    expect(mockDispatch).toHaveBeenCalledWith(setPagecount(15));
    expect(mockDispatch).toHaveBeenCalledWith(clearFilters());
  });

  it("handles filter toggles correctly", async () => {
    const setIsFilterVisible = jest.fn();
    const setIsCatVisible = jest.fn();
    const setIsSortVisible = jest.fn();

    mockUseState = jest
      .fn()
      .mockImplementationOnce((init) => [init, setIsFilterVisible])
      .mockImplementationOnce((init) => [init, setIsCatVisible])
      .mockImplementationOnce((init) => [init, setIsSortVisible])
      .mockImplementationOnce((init) => [init, jest.fn()])
      .mockImplementationOnce((init) => [init, jest.fn()]);

    jest
      .requireMock("@/utils/hooks/reactUseCustomHooks")
      .useState.mockImplementation(mockUseState);

    render(
      <Provider store={configureStore({ reducer: {} })}>
        <Brand />
      </Provider>
    );

    fireEvent.click(screen.getByText("Toggle Filter"));
    expect(setIsFilterVisible).toHaveBeenCalledWith(expect.any(Function));

    fireEvent.click(screen.getByText("Toggle Category"));
    expect(setIsCatVisible).toHaveBeenCalledWith(expect.any(Function));

    fireEvent.click(screen.getByText("Toggle Sort"));
    expect(setIsSortVisible).toHaveBeenCalledWith(expect.any(Function));
  });

  it("handles brand prop correctly", () => {
    render(
      <Provider store={configureStore({ reducer: {} })}>
        <Brand brand="prop-brand" />
      </Provider>
    );

    expect(mockDispatch).toHaveBeenCalledWith(setSubcategory("prop-brand"));
  });
});
