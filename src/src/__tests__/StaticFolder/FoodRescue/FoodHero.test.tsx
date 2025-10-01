import React from "react";
import { render, screen } from "@testing-library/react";
import FoodHero from "@/app/[locale]/(root)/foodhero/page";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import { generateMetadata } from "@/app/[locale]/(root)/foodhero/page";

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, as, className }: any) =>
    React.createElement(
      as || "div",
      { className, "data-testid": "box" },
      children
    ),
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock(
  "@/components/Common/PageContainer",
  () =>
    ({ layout, props, componentMap }: any) => (
      <div data-testid="page-container">
        <span data-testid="layout">{JSON.stringify(layout)}</span>
        <span data-testid="props">{JSON.stringify(props)}</span>
      </div>
    )
);

jest.mock("@/components/AEMBreadcrumb", () => ({ breadcrumb, data }: any) => (
  <div data-testid="aem-breadcrumb">
    <span data-testid="breadcrumb-data">{JSON.stringify(data)}</span>
    <span data-testid="breadcrumb-links">{JSON.stringify(breadcrumb)}</span>
  </div>
));

describe("FoodHero Page", () => {
  const mockFetchAemContent = fetchAemContent as jest.MockedFunction<
    typeof fetchAemContent
  >;
  const mockDestructureAEMLayout = DestructureAEMLayout as jest.MockedFunction<
    typeof DestructureAEMLayout
  >;

  describe("FoodHero Page", () => {
    const mockAemData = {
      brandSlug: "Test Food Hero",
      description: "Test description for Food Hero",
      ":items": {
        root: {
          ":itemsOrder": ["hero", "content"],
          ":items": {
            hero: { title: "Hero Banner" },
            content: { text: "Content Block" },
          },
        },
      },
    };

    const mockDestructuredData = {
      ItemsOrder: ["hero", "content"],
      Items: {
        hero: { title: "Hero Banner" },
        content: { text: "Content Block" },
      },
      ItemsHeader: {
        title: "Food Hero",
        description: "Header description",
      },
    };

    beforeEach(() => {
      jest.clearAllMocks();
      mockFetchAemContent.mockResolvedValue(mockAemData);
      mockDestructureAEMLayout.mockReturnValue(mockDestructuredData);
    });

    describe("Component Rendering", () => {
      it("renders all main components", async () => {
        const Component = await FoodHero();
        render(Component);

        expect(screen.getAllByTestId("box").length).toBeGreaterThan(0);
        expect(screen.getByTestId("site-container")).toBeInTheDocument();
        expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();
        expect(screen.getByTestId("page-container")).toBeInTheDocument();
      });

      it("applies correct className to main Box", async () => {
        const Component = await FoodHero();
        render(Component);

        const boxes = screen.getAllByTestId("box");
        const mainBox = boxes.find((box) =>
          box.className.includes("flex flex-col")
        );
        expect(mainBox).toBeInTheDocument();
        expect(mainBox).toHaveClass("flex flex-col");
      });
    });

    describe("Data Flow", () => {
      it("fetches data from correct AEM path", async () => {
        await FoodHero();
        expect(mockFetchAemContent).toHaveBeenCalledWith(
          AEM_LAYOUT_PATH.FOOD_HERO
        );
      });

      it("processes AEM data with DestructureAEMLayout", async () => {
        await FoodHero();
        expect(mockDestructureAEMLayout).toHaveBeenCalledWith(mockAemData);
      });

      it("passes correct props to PageContainer", async () => {
        const Component = await FoodHero();
        render(Component);

        const layout = JSON.parse(
          screen.getByTestId("layout").textContent || "[]"
        );
        const props = JSON.parse(
          screen.getByTestId("props").textContent || "{}"
        );

        expect(layout).toEqual(mockDestructuredData.ItemsOrder);
        expect(props).toEqual(mockDestructuredData.Items);
      });

      it("passes correct breadcrumb data", async () => {
        const Component = await FoodHero();
        render(Component);

        const breadcrumbLinks = JSON.parse(
          screen.getByTestId("breadcrumb-links").textContent || "[]"
        );
        expect(breadcrumbLinks).toEqual([
          { text: "Home", href: "/" },
          { text: "Food Hero", href: null },
        ]);
      });

      it("passes AEM data to breadcrumb", async () => {
        const Component = await FoodHero();
        render(Component);

        const breadcrumbData = JSON.parse(
          screen.getByTestId("breadcrumb-data").textContent || "{}"
        );
        expect(breadcrumbData).toEqual(mockAemData);
      });
    });

    describe("Error Handling", () => {
      it("handles fetch errors gracefully", async () => {
        mockFetchAemContent.mockRejectedValue(new Error("Network error"));

        const consoleSpy = jest
          .spyOn(console, "error")
          .mockImplementation(() => {});

        await expect(FoodHero()).rejects.toThrow("Network error");
        consoleSpy.mockRestore();
      });

      it("handles malformed AEM data gracefully", async () => {
        mockDestructureAEMLayout.mockImplementation(() => {
          throw new Error("Invalid data structure");
        });

        const consoleSpy = jest
          .spyOn(console, "error")
          .mockImplementation(() => {});

        await expect(FoodHero()).rejects.toThrow("Invalid data structure");
        consoleSpy.mockRestore();
      });

      it("handles empty AEM response", async () => {
        mockFetchAemContent.mockResolvedValue(null);
        mockDestructureAEMLayout.mockReturnValue({
          ItemsOrder: [],
          Items: {},
          ItemsHeader: {},
        });

        const Component = await FoodHero();
        expect(() => render(Component)).not.toThrow();
      });
    });

    describe("generateMetadata", () => {
      it("generates correct metadata", async () => {
        const metadata = await generateMetadata();

        expect(metadata).toEqual({
          title: "Test Food Hero",
          description: "Test description for Food Hero",
          alternates: {
            canonical: `${webBaseUrl}/foodhero`,
          },
        });
      });

      it("uses default values when AEM data is missing", async () => {
        mockFetchAemContent.mockResolvedValue({});
        const metadata = await generateMetadata();

        expect(metadata).toEqual({
          title: "Food Hero",
          description: "description",
          alternates: {
            canonical: `${webBaseUrl}/foodhero`,
          },
        });
      });
    });

    describe("Integration", () => {
      it("metadata and component use same data source", async () => {
        const metadata = await generateMetadata();
        expect(metadata.title).toBe("Test Food Hero");

        const Component = await FoodHero();
        render(Component);
        expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();

        expect(mockFetchAemContent).toHaveBeenCalledTimes(2);
        expect(mockFetchAemContent).toHaveBeenCalledWith(
          AEM_LAYOUT_PATH.FOOD_HERO
        );
      });
    });
  });
});
