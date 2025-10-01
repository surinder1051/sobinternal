import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import GrillingGuideSingle from "@/templates/grillingguidesingle/index";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
// Mock subcomponents
jest.mock("@/templates/grillingguidesingle/_components/Banner", () => ({
  __esModule: true,
  default: ({ props }: any) => (
    <div data-testid="banner">Banner: {props?.label}</div>
  ),
}));
 
jest.mock(
  "@/templates/grillingguidesingle/_components/GrillingGuideContent",
  () => ({
    __esModule: true,
    default: ({ props }: any) => (
      <div data-testid="guide-content">Guide Content: {props?.length || 0}</div>
    ),
  })
);
 
jest.mock(
  "@/templates/grillingguidesingle/_components/GrillingGuideContentDescp",
  () => ({
    __esModule: true,
    default: () => <div data-testid="guide-description">Guide Description</div>,
  })
);
 
// Mock UI components
jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, className, as = "div", ...props }: any) =>
    React.createElement(as, { className, ...props }, children),
}));
 
jest.mock("@dxp-feed/ui", () => ({
  Text: ({ children, as = "div", className, ...props }: any) =>
    React.createElement(as, { className, ...props }, children),
}));
 
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="site-container">{children}</div>
  ),
}));
 
jest.mock("@/templates/slider/emblaShopSlider", () => ({
  __esModule: true,
  default: ({ homeProductData, sectionTitle }: any) => (
    <div data-testid="product-slider">
      Products: {homeProductData?.length || 0}, Title: {sectionTitle}
    </div>
  ),
}));
 
// Mock hooks and helpers
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
}));
 
jest.mock("@/utils/hooks/useStoreDetails", () => ({
  useStoreDetails: () => ({ storeID: "store-1", storeRegion: "region-1" }),
}));
 
jest.mock("@/helpers/shoppingListHelper", () => ({
  fetchAlgoliaProduct: jest.fn(),
}));
 
// Import the mocks
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { fetchAlgoliaProduct } from "@/helpers/shoppingListHelper";
 
const mockUseAppSelector = useAppSelector as jest.MockedFunction<
  typeof useAppSelector
>;
const mockFetchAlgoliaProduct = fetchAlgoliaProduct as jest.MockedFunction<
  typeof fetchAlgoliaProduct
>;
 
// Base store creator
const createMockStore = () =>
  configureStore({
    reducer: {
      getGrillingGuideLayoutSlice: () => ({
        selectedCat: "Ribs",
        isLoading: false,
        isError: false,
        layout: {},
        itemOrder: [],
      }),
    },
  });
 
// Mock props
const mockCategory = {
  selectedCategory: "Beef",
};
 
const mockProps = {
  categorieslist: [
    {
      label: "Beef",
      subLinks: [
        {
          label: "Ribs",
          grillingGuideDetails: {
            heading: "Grill Master Picks",
            productIds: ["p1", "p2"],
            guidelist: [{ id: 1 }, { id: 2 }],
          },
        },
      ],
    },
  ],
};
 
describe("GrillingGuideSingle", () => {
  beforeEach(() => {
    jest.clearAllMocks();
 
    // Default mock for useAppSelector
    mockUseAppSelector.mockReturnValue({
      selectedCat: "Ribs",
    });
 
    // Default mock for fetchAlgoliaProduct
    mockFetchAlgoliaProduct.mockResolvedValue([
      { id: "p1", name: "Product 1" },
      { id: "p2", name: "Product 2" },
    ]);
  });
 
  it("renders Banner, GuideContent, and Description components", async () => {
    const store = createMockStore();
 
    render(
      <Provider store={store}>
        <GrillingGuideSingle category={mockCategory} props={mockProps} />
      </Provider>
    );
 
    expect(screen.getByTestId("banner")).toBeInTheDocument();
    expect(screen.getByTestId("guide-description")).toBeInTheDocument();
    expect(screen.getByTestId("guide-content")).toBeInTheDocument();
  });
 
  it("renders product slider when products are available", async () => {
    const store = createMockStore();
 
    render(
      <Provider store={store}>
        <GrillingGuideSingle category={mockCategory} props={mockProps} />
      </Provider>
    );
 
    await waitFor(() => {
      expect(screen.getByTestId("product-slider")).toBeInTheDocument();
      expect(screen.getByText("Grill Master Picks")).toBeInTheDocument();
    });
  });
 
  it("does NOT render product slider when product list is empty", async () => {
    mockFetchAlgoliaProduct.mockResolvedValue([]);
    const store = createMockStore();
 
    render(
      <Provider store={store}>
        <GrillingGuideSingle category={mockCategory} props={mockProps} />
      </Provider>
    );
 
    await waitFor(() => {
      expect(screen.queryByTestId("product-slider")).not.toBeInTheDocument();
      expect(screen.queryByText("Grill Master Picks")).not.toBeInTheDocument();
    });
  });
 
  it("handles missing grillingGuideDetails gracefully", async () => {
    const brokenProps = {
      categorieslist: [
        {
          label: "Beef",
          subLinks: [
            {
              label: "Ribs",
              // No grillingGuideDetails
            },
          ],
        },
      ],
    };
 
    const store = createMockStore();
 
    render(
      <Provider store={store}>
        <GrillingGuideSingle category={mockCategory} props={brokenProps} />
      </Provider>
    );
 
    expect(screen.getByTestId("banner")).toBeInTheDocument();
    expect(screen.getByTestId("guide-content")).toBeInTheDocument();
 
    // Should not render product slider without product data
    await waitFor(() => {
      expect(screen.queryByTestId("product-slider")).not.toBeInTheDocument();
    });
  });
 
  it("handles non-matching subcategory", async () => {
    // Mock selectedCat that doesn't match any subLink
    mockUseAppSelector.mockReturnValue({
      selectedCat: "Chicken",
    });
 
    const store = createMockStore();
 
    render(
      <Provider store={store}>
        <GrillingGuideSingle category={mockCategory} props={mockProps} />
      </Provider>
    );
 
    // Components should still render but with undefined/empty props
    expect(screen.getByTestId("banner")).toBeInTheDocument();
    expect(screen.getByTestId("guide-description")).toBeInTheDocument();
    expect(screen.getByTestId("guide-content")).toBeInTheDocument();
 
    // Should not render product slider
    await waitFor(() => {
      expect(screen.queryByTestId("product-slider")).not.toBeInTheDocument();
    });
  });
 
  it("handles fetchAlgoliaProduct error gracefully", async () => {
    const consoleSpy = jest
      .spyOn(console, "error")
      .mockImplementation(() => {});
    mockFetchAlgoliaProduct.mockRejectedValue(new Error("API Error"));
 
    const store = createMockStore();
 
    render(
      <Provider store={store}>
        <GrillingGuideSingle category={mockCategory} props={mockProps} />
      </Provider>
    );
 
    await waitFor(() => {
      expect(consoleSpy).toHaveBeenCalledWith(
        "Error fetching product data:",
        expect.any(Error)
      );
    });
 
    consoleSpy.mockRestore();
  });
});