// At the top of your test file
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  __esModule: true,
  ...jest.requireActual("@/utils/hooks/reactUseCustomHooks"),
  useAppDispatch: () => jest.fn(), //  mock dispatcher
}));
jest.mock("@/helpers/productsFilterHelper", () => ({}));
jest.mock("@/lib/indexedDb/product", () => ({}));
jest.mock("@/helpers/shoppingListHelper", () => ({}));

// 2) Mock the redux hook wrapper so we control dispatch cleanly (optional but safe)
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  __esModule: true,
  ...jest.requireActual("@/utils/hooks/reactUseCustomHooks"),
  useAppDispatch: () => jest.fn(),
}));

// 3) Mock useStoreDetails so components don’t try to read state.selectedStore.data
jest.mock("@/utils/hooks/useStoreDetails", () => ({
  useStoreDetails: () => ({ storeID: "store-1", storeRegion: "region-1" }),
}));

// 4) Mock the async thunk module so if anything still references it, it’s harmless
//    (We avoid the addCase(undefined) crash by providing a thunk-like shape.)
jest.mock("@/utils/redux/grillingGuideLayuout/actions", () => {
  const typePrefix = "grilling/getLayout";
  const fakeThunk = Object.assign(
    () => ({ type: typePrefix }),
    {
      typePrefix,
      pending: { type: `${typePrefix}/pending` },
      fulfilled: { type: `${typePrefix}/fulfilled` },
      rejected: { type: `${typePrefix}/rejected` },
    }
  );
  return { getGrillingGuideLayout: fakeThunk };
});

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import GrillingCategories from "@/templates/grilling-guide/index";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import * as reduxHooks from "@/utils/hooks/reactUseCustomHooks";

// Mock modules
jest.mock("@/components/ImageWrapper", () => () => <div>Image</div>);
jest.mock("@/components/Loader", () => () => <div>Loader</div>);
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => <div>{children}</div>,
}));
jest.mock("@/utils/redux/grillingGuideLayuout/actions", () => ({
  getGrillingGuideLayout: () => ({ type: "MOCK_GET_LAYOUT" }),
}));

describe("GrillingCategories", () => {
  const layoutMock = {
    title: "Grilling Guides",
    heading: "Pick a Category",
    backtogrilling: "Back to Categories",
    description: "<p>Some description</p>",
    categorieslist: [
      {
        label: "Beef",
        image: "/beef.jpg",
        subLinks: [
          { label: "Ribs", image: "/ribs.jpg" },
          { label: "Steak", image: "/steak.jpg" },
        ],
      },
    ],
  };

  const initialState = {
    layout: layoutMock,
    isLoading: false,
    isError: false,
    itemOrder: [],
    selectedCat: "",
  };

  const createMockStore = () =>
    configureStore({
      reducer: {
        // Provide only the necessary reducer for this slice
        getGrillingGuideLayoutSlice: (
          state = initialState,
          action: any
        ) => state,
      },
    });

  beforeEach(() => {
    jest.clearAllMocks();
    // useAppDispatch is usually just dispatch function

  });

  it("renders and allows selecting a category", () => {
    const store = createMockStore();

    render(
      <Provider store={store}>
        <GrillingCategories />
      </Provider>
    );

    // Main content
    expect(screen.getByText("Grilling Guides")).toBeInTheDocument();
    expect(screen.getByText("Pick a Category")).toBeInTheDocument();
    expect(screen.getByText("Beef")).toBeInTheDocument();

    // Click category
    fireEvent.click(screen.getByText("Beef"));

    // Subcategory content
    expect(screen.getByText("Some description")).toBeInTheDocument();
    expect(screen.getByText("Ribs")).toBeInTheDocument();
    expect(screen.getByText("Steak")).toBeInTheDocument();
  });

  it("navigates back to category list when 'Back to Categories' is clicked", () => {
  const store = createMockStore();

  render(
    <Provider store={store}>
      <GrillingCategories />
    </Provider>
  );

  // Step 1: Click category "Beef"
  const beefCategory = screen.getByText("Beef");
  fireEvent.click(beefCategory);

  // Step 2: Subcategories should show up
  expect(screen.getByText("Ribs")).toBeInTheDocument();
  expect(screen.getByText("Steak")).toBeInTheDocument();

  // Step 3: Click "Back to Categories"
  const backButton = screen.getByText("Back to Categories");
  fireEvent.click(backButton);

  // Step 4: Subcategories should be gone, categories list should return
  expect(screen.queryByText("Ribs")).not.toBeInTheDocument();
  expect(screen.queryByText("Steak")).not.toBeInTheDocument();
  expect(screen.getByText("Beef")).toBeInTheDocument(); // category list is back
});

});
