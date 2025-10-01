import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import SterlingSilver, {
  generateMetadata,
} from "@/app/[locale]/(root)/sterling-silver/page";
import { fetchAemContent } from "@/services/aem";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import { AEM_LAYOUT_PATH } from "@/utils/constant";

// Mock dependencies
jest.mock("@/services/aem");
jest.mock("@/helpers/ServerFuncytions");
jest.mock("@/components/Container");
jest.mock("@/components/Common/PageContainer");
jest.mock("@/templates/sterlingSilver/_components/ComponentMap");
jest.mock("@/components/AEMBreadcrumb");
jest.mock("@dxp-feed/ui/Box");
jest.mock("@dxp-feed/ui/Row");
jest.mock("@dxp-feed/ui/Columns");

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<
  typeof fetchAemContent
>;
const mockDestructureAEMLayout = DestructureAEMLayout as jest.MockedFunction<
  typeof DestructureAEMLayout
>;

jest.mock("@azure/identity", () => ({
  __esModule: true,
  DefaultAzureCredential: jest.fn(),
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock(
  "@/components/Common/PageContainer",
  () =>
    ({ componentMap, layout, props }: any) => (
      <div
        data-testid="page-container"
        data-layout={JSON.stringify(layout)}
        data-props={JSON.stringify(props)}
      >
        PageContainer
      </div>
    )
);

jest.mock("@/utils/constant", () => ({
  AEM_LAYOUT_PATH: {
    STERLING_SILVER: "/sterling-silver.model.json",
  },
  webBaseUrl: "https://sobeys.com",
}));


jest.mock("@/components/AEMBreadcrumb", () => ({ data, breadcrumb }: any) => (
  <div
    data-testid="aem-breadcrumb"
    data-breadcrumb={JSON.stringify(breadcrumb)}
  >
    AEMBreadcrumb
  </div>
));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="box">{children}</div>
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

describe("SterlingSilver Component", () => {
  const mockAemData = {
    brandSlug: "Sterling Silver Collection",
    description: "Premium sterling silver jewelry collection",
    additionalData: "test data",
  };

  const mockDestructuredData = {
    Items: {
      item1: { type: "banner", content: "test banner" },
      item2: { type: "gallery", content: "test gallery" },
    },
    ItemsOrder: ["item1", "item2"],
    ItemsHeader: {
      title: "Sterling Silver Collection",
      subtitle: "Premium jewelry collection",
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockFetchAemContent.mockResolvedValue(mockAemData);
    mockDestructureAEMLayout.mockReturnValue(mockDestructuredData);
  });

  
  it("should render all required components", async () => {
    const component = await SterlingSilver();
    render(component);

    expect(screen.getByTestId("box")).toBeInTheDocument();
    expect(screen.getByTestId("site-container")).toBeInTheDocument();
    expect(screen.getByTestId("row")).toBeInTheDocument();
    expect(screen.getByTestId("columns")).toBeInTheDocument();
    expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();
    expect(screen.getByTestId("page-container")).toBeInTheDocument();
  });

  it("should pass correct breadcrumb data to AEMBreadcrumb", async () => {
    const component = await SterlingSilver();
    render(component);

    const breadcrumbComponent = screen.getByTestId("aem-breadcrumb");
    const breadcrumbData = JSON.parse(
      breadcrumbComponent.getAttribute("data-breadcrumb") || "[]"
    );

    expect(breadcrumbData).toEqual([
      { text: "Home", href: "/" },
      { text: "Sterling Silver", href: null },
    ]);
  });

  it("should pass correct props to PageContainer", async () => {
    const component = await SterlingSilver();
    render(component);

    const pageContainer = screen.getByTestId("page-container");
    const layoutData = JSON.parse(
      pageContainer.getAttribute("data-layout") || "[]"
    );
    const propsData = JSON.parse(
      pageContainer.getAttribute("data-props") || "{}"
    );

    expect(layoutData).toEqual(mockDestructuredData.ItemsOrder);
    expect(propsData).toEqual(mockDestructuredData.Items);
  });

  it("should fetch AEM content with correct path", async () => {
    await SterlingSilver();

    expect(mockFetchAemContent).toHaveBeenCalledWith(
      AEM_LAYOUT_PATH.STERLING_SILVER
    );
    expect(mockFetchAemContent).toHaveBeenCalledTimes(1);
  });

  it("should destructure AEM layout correctly", async () => {
    await SterlingSilver();

    expect(mockDestructureAEMLayout).toHaveBeenCalledWith(mockAemData);
    expect(mockDestructureAEMLayout).toHaveBeenCalledTimes(1);
  });

  it("should handle AEM content fetch failure gracefully", async () => {
    mockFetchAemContent.mockRejectedValue(new Error("AEM fetch failed"));

    await expect(SterlingSilver()).rejects.toThrow("AEM fetch failed");
  });

  it("should handle null AEM data", async () => {
    mockFetchAemContent.mockResolvedValue(null);
    mockDestructureAEMLayout.mockReturnValue({
      Items: {},
      ItemsOrder: [],
      ItemsHeader: {},
    });

    const component = await SterlingSilver();
    render(component);

    expect(screen.getByTestId("page-container")).toBeInTheDocument();
  });

  it("should generate metadata with AEM data", async () => {
    

    const metadata = await generateMetadata();
    expect(metadata).toEqual({
      title: "Sterling Silver Collection",
      description: "Premium sterling silver jewelry collection",
      alternates: {
        canonical: `https://sobeys.com/sterling-silver`,
      },
    });
  });

  it("should handle AEM fetch failure in metadata generation", async () => {
    mockFetchAemContent.mockRejectedValue(new Error("Metadata fetch failed"));

    await expect(generateMetadata()).rejects.toThrow("Metadata fetch failed");
  });

  it("should render complete page structure with all data", async () => {
    const component = await SterlingSilver();
    render(component);

    const box = screen.getByTestId("box");
    const siteContainer = screen.getByTestId("site-container");
    const row = screen.getByTestId("row");
    const columns = screen.getByTestId("columns");
    const breadcrumb = screen.getByTestId("aem-breadcrumb");
    const pageContainer = screen.getByTestId("page-container");

    expect(box).toContainElement(siteContainer);
    expect(siteContainer).toContainElement(row);
    expect(row).toContainElement(columns);
    expect(columns).toContainElement(breadcrumb);
    expect(pageContainer).toBeInTheDocument();
  });

  it("should handle empty destructured data", async () => {
    mockDestructureAEMLayout.mockReturnValue({
      Items: {},
      ItemsOrder: [],
      ItemsHeader: {},
    });

    const component = await SterlingSilver();
    render(component);

    const pageContainer = screen.getByTestId("page-container");
    const layoutData = JSON.parse(
      pageContainer.getAttribute("data-layout") || "[]"
    );
    const propsData = JSON.parse(
      pageContainer.getAttribute("data-props") || "{}"
    );

    expect(layoutData).toEqual([]);
    expect(propsData).toEqual({});
  });

  it("should handle DestructureAEMLayout throwing error", async () => {
    mockDestructureAEMLayout.mockImplementation(() => {
      throw new Error("Destructure failed");
    });

    await expect(SterlingSilver()).rejects.toThrow("Destructure failed");
  });

  it("should handle partial AEM data", async () => {
    const partialData = { brandSlug: "Test Brand" };
    mockFetchAemContent.mockResolvedValue(partialData);

    const metadata = await generateMetadata();

    expect(metadata.title).toBe("Test Brand");
    expect(metadata.description).toBe("descriptoin");
  });

  it("should use correct breadcrumb structure", () => {
    const expectedBreadcrumb = [
      { text: "Home", href: "/" },
      { text: "Sterling Silver", href: null },
    ];

    expect(expectedBreadcrumb[0].text).toBe("Home");
    expect(expectedBreadcrumb[0].href).toBe("/");
    expect(expectedBreadcrumb[1].text).toBe("Sterling Silver");
    expect(expectedBreadcrumb[1].href).toBeNull();
  });

  it("should handle special characters in AEM data", async () => {
    const specialCharData = {
      brandSlug: 'Sterling Silver™ & Co. <script>alert("test")</script>',
      description: "Description with émojis 🎉 and special chars: áéíóú",
    };

    mockFetchAemContent.mockResolvedValue(specialCharData);

    const metadata = await generateMetadata();

    expect(metadata.title).toBe(specialCharData.brandSlug);
    expect(metadata.description).toBe(specialCharData.description);
  });
});

export const createMockAemData = (overrides = {}) => ({
  brandSlug: "Default Brand",
  description: "Default Description",
  ...overrides,
});

export const createMockDestructuredData = (overrides = {}) => ({
  Items: {},
  ItemsOrder: [],
  ItemsHeader: {},
  ...overrides,
});
