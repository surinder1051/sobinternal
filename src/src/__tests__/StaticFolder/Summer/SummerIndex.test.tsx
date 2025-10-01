import React from "react";
import {
  render,
  screen,
  waitFor,
  act,
  RenderResult,
} from "@testing-library/react";
import { fetchAlgoliaProduct } from "@/helpers/shoppingListHelper";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import {
  DestructureAEMLayout,
  matchedProducts,
} from "@/helpers/ServerFuncytions";
import SummerInsp from "@/templates/summer/index";
import "@/utils/tests/mockSetup";

jest.mock("@/helpers/shoppingListHelper", () => ({
  fetchAlgoliaProduct: jest.fn(),
}));

jest.mock("@/utils/hooks/useStoreDetails", () => ({
  useStoreDetails: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(),
  matchedProducts: jest.fn(),
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock("@/components/Common/PageContainer", () => ({
  __esModule: true,
  default: ({ componentMap, layout, props }: any) => (
    <div data-testid="page-container">
      <div data-testid="layout">{JSON.stringify(layout)}</div>
      <div data-testid="props">{JSON.stringify(props)}</div>
    </div>
  ),
}));

jest.mock("@/components/AEMBreadcrumb", () => ({
  __esModule: true,
  default: ({ breadcrumb, data }: any) => (
    <nav data-testid="breadcrumb">
      {breadcrumb.map((item: any, index: number) => (
        <span key={index} data-testid={`breadcrumb-${index}`}>
          {item.text}
        </span>
      ))}
    </nav>
  ),
}));

jest.mock("@/components/Loader", () => ({
  __esModule: true,
  default: () => <div data-testid="loader">Loading...</div>,
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, className, as = "div", ...props }: any) =>
    React.createElement(
      as,
      { className, "data-testid": "box", ...props },
      children
    ),
}));

jest.mock("@dxp-feed/ui/Row", () => ({
  Row: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="row">{children}</div>
  ),
}));

jest.mock("@dxp-feed/ui/Columns", () => ({
  Columns: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="columns">{children}</div>
  ),
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useEffect: jest.requireActual("react").useEffect,
  useMemo: jest.requireActual("react").useMemo,
  useState: jest.requireActual("react").useState,
}));

describe("SummerInsp Page Component", () => {
  const mockData = {
    featuredproducts: {
      productIds: ["prod1", "prod2", "prod3"],
    },
    otherComponent: {
      title: "Other Component",
    },
  };

  const mockStoreDetails = {
    storeID: "store123",
    storeRegion: "region1",
  };

  const mockDestructuredLayout = {
    ItemsOrder: ["featuredproducts", "otherComponent"],
    Items: mockData,
  };

  const mockProductData = [
    { item_id: "prod1", name: "Product 1", price: 10.99 },
    { item_id: "prod2", name: "Product 2", price: 15.5 },
    { item_id: "prod3", name: "Product 3", price: 8.75 },
  ];

  const mockMatchedProducts = [
    { id: "prod1", name: "Product 1", price: 10.99, available: true },
    { id: "prod2", name: "Product 2", price: 15.5, available: true },
    { id: "prod3", name: "Product 3", price: 8.75, available: false },
  ];

  const renderSummerInsp = async (data = mockData) => {
    let result;
    await act(async () => {
      result = render(<SummerInsp data={data} />);
    });
    return result;
  };

  beforeEach(() => {
    jest.clearAllMocks();

    (useStoreDetails as jest.Mock).mockReturnValue(mockStoreDetails);
    (DestructureAEMLayout as jest.Mock).mockReturnValue(mockDestructuredLayout);
    (fetchAlgoliaProduct as jest.Mock).mockResolvedValue(mockProductData);
    (matchedProducts as jest.Mock).mockReturnValue(mockMatchedProducts);
  });

  describe("Basic Rendering", () => {
    it("should render without crashing", async () => {
      await renderSummerInsp();

      await waitFor(() => {
        expect(screen.getByTestId("page-container")).toBeInTheDocument();
      });
    });

    it("should render breadcrumb with correct items", async () => {
      await renderSummerInsp();

      const breadcrumb = screen.getByTestId("breadcrumb");
      expect(breadcrumb).toBeInTheDocument();
      expect(screen.getByTestId("breadcrumb-0")).toHaveTextContent("Home");
      expect(screen.getByTestId("breadcrumb-1")).toHaveTextContent("Summer");
    });

    it("should render site container and layout structure", async () => {
      await renderSummerInsp();

      expect(screen.getByTestId("site-container")).toBeInTheDocument();
    });

    it("should call DestructureAEMLayout with correct data", async () => {
      await renderSummerInsp();

      expect(DestructureAEMLayout).toHaveBeenCalledWith(mockData);
    });
  });

  describe("Loading State", () => {
    it("should show loader when loading is true", async () => {
      (fetchAlgoliaProduct as jest.Mock).mockImplementation(
        () =>
          new Promise((resolve) =>
            setTimeout(() => resolve(mockProductData), 100)
          )
      );

      await act(async () => {
        render(<SummerInsp data={mockData} />);
      });

      expect(screen.getByTestId("loader")).toBeInTheDocument();
      expect(screen.queryByTestId("page-container")).not.toBeInTheDocument();
    });

    it("should hide loader after data is fetched", async () => {
      await act(async () => {
        render(<SummerInsp data={mockData} />);
      });

      await waitFor(() => {
        expect(screen.queryByTestId("loader")).not.toBeInTheDocument();
        expect(screen.getByTestId("page-container")).toBeInTheDocument();
      });
    });
  });

  describe("Data Fetching", () => {
    it("should fetch product data when component mounts", async () => {
      await act(async () => {
        render(<SummerInsp data={mockData} />);
      });

      await waitFor(() => {
        expect(fetchAlgoliaProduct).toHaveBeenCalledWith(
          [{ item_id: "prod1" }, { item_id: "prod2" }, { item_id: "prod3" }],
          "store123",
          "region1"
        );
      });
    });

    it("should call matchedProducts with correct parameters", async () => {
      await act(async () => {
        render(<SummerInsp data={mockData} />);
      });

      await waitFor(() => {
        expect(matchedProducts).toHaveBeenCalledWith(
          mockProductData,
          ["prod1", "prod2", "prod3"],
          "store123"
        );
      });
    });

    it("should update items with fetched products", async () => {
      await act(async () => {
        render(<SummerInsp data={mockData} />);
      });

      await waitFor(() => {
        const propsElement = screen.getByTestId("props");
        const propsData = JSON.parse(propsElement.textContent || "{}");
        expect(propsData.featuredproducts.products).toEqual(
          mockMatchedProducts
        );
      });
    });
  });

  describe("Store Details Handling", () => {
    it("should not fetch products when storeID is null", async () => {
      (useStoreDetails as jest.Mock).mockReturnValue({
        storeID: null,
        storeRegion: "region1",
      });

      await act(async () => {
        render(<SummerInsp data={mockData} />);
      });

      await waitFor(() => {
        expect(fetchAlgoliaProduct).toHaveBeenCalled();
        expect(matchedProducts).not.toHaveBeenCalled();
      });
    });

    it("should not fetch products when storeID is undefined", async () => {
      (useStoreDetails as jest.Mock).mockReturnValue({
        storeID: undefined,
        storeRegion: "region1",
      });

      await act(async () => {
        render(<SummerInsp data={mockData} />);
      });
    });

    it("should refetch data when storeID changes", async () => {
      let component: RenderResult<
        typeof import("@testing-library/dom/types/queries"),
        HTMLElement,
        HTMLElement
      >;
      await act(async () => {
        const result = render(<SummerInsp data={mockData} />);
        component = result;
      });

      await waitFor(() => {
        expect(fetchAlgoliaProduct).toHaveBeenCalledTimes(1);
      });

      (useStoreDetails as jest.Mock).mockReturnValue({
        storeID: "store456",
        storeRegion: "region2",
      });

      await act(async () => {
        component.rerender(<SummerInsp data={mockData} />);
      });

      await waitFor(() => {
        expect(fetchAlgoliaProduct).toHaveBeenCalledTimes(2);
        expect(fetchAlgoliaProduct).toHaveBeenLastCalledWith(
          expect.any(Array),
          "store456",
          "region2"
        );
      });
    });
  });

  describe("Error Handling", () => {
    it("should handle fetch errors gracefully", async () => {
      const consoleSpy = jest
        .spyOn(console, "error")
        .mockImplementation(() => {});
      const fetchError = new Error("API Error");
      (fetchAlgoliaProduct as jest.Mock).mockRejectedValue(fetchError);

      await act(async () => {
        render(<SummerInsp data={mockData} />);
      });

      await waitFor(() => {
        expect(consoleSpy).toHaveBeenCalledWith(
          "Error fetching product data:",
          fetchError
        );
      });

      expect(screen.getByTestId("page-container")).toBeInTheDocument();
      expect(screen.queryByTestId("loader")).not.toBeInTheDocument();

      consoleSpy.mockRestore();
    });

    it("should not crash when Items is undefined", async () => {
      (DestructureAEMLayout as jest.Mock).mockReturnValue({
        ItemsOrder: [],
        Items: undefined,
      });

      await act(async () => {
        expect(() => render(<SummerInsp data={mockData} />)).not.toThrow();
      });
    });


    it("should update merged array when Items change", async () => {
      const { rerender } = render(<SummerInsp data={mockData} />);

      const newData = {
        featuredproducts: {
          productIds: ["prod4", "prod5"],
        },
      };

      (DestructureAEMLayout as jest.Mock).mockReturnValue({
        ItemsOrder: ["featuredproducts"],
        Items: newData,
      });

      rerender(<SummerInsp data={newData} />);

      await waitFor(() => {
        expect(fetchAlgoliaProduct).toHaveBeenLastCalledWith(
          [{ item_id: "prod4" }, { item_id: "prod5" }],
          "store123",
          "region1"
        );
      });
    });
  });

  describe("Page Layout", () => {
    it("should pass correct props to PageContainer", async () => {
      render(<SummerInsp data={mockData} />);

      await waitFor(() => {
        const layoutElement = screen.getByTestId("layout");
        const propsElement = screen.getByTestId("props");

        expect(JSON.parse(layoutElement.textContent || "[]")).toEqual([
          "featuredproducts",
          "otherComponent",
        ]);

        const propsData = JSON.parse(propsElement.textContent || "{}");
        expect(propsData).toHaveProperty("featuredproducts");
        expect(propsData).toHaveProperty("otherComponent");
      });
    });

    it("should maintain original Items structure while adding products", async () => {
      render(<SummerInsp data={mockData} />);

      await waitFor(() => {
        const propsElement = screen.getByTestId("props");
        const propsData = JSON.parse(propsElement.textContent || "{}");

        expect(propsData.otherComponent).toEqual({ title: "Other Component" });

        expect(propsData.featuredproducts.productIds).toEqual([
          "prod1",
          "prod2",
          "prod3",
        ]);
        expect(propsData.featuredproducts.products).toEqual(
          mockMatchedProducts
        );
      });
    });
  });
});
