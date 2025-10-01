import { render, screen } from "@testing-library/react";
import Provincial, {
  generateMetadata,
} from "@/app/[locale]/(root)/provincial-privacy-offices/page";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(),
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, as, className, ...props }: any) => {
    const Component = as || "span";
    return (
      <Component className={className} {...props}>
        {children}
      </Component>
    );
  },
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, as, className, ...props }: any) => {
    const Component = as || "div";
    return (
      <Component className={className} data-testid="box" {...props}>
        {children}
      </Component>
    );
  },
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children, ...props }: any) => (
    <div data-testid="site-container" {...props}>
      {children}
    </div>
  ),
}));

jest.mock("@dxp-feed/ui/Row", () => ({
  Row: ({ children, ...props }: any) => (
    <div data-testid="row" {...props}>
      {children}
    </div>
  ),
}));

jest.mock("@dxp-feed/ui/Columns", () => ({
  Columns: ({ children, ...props }: any) => (
    <div data-testid="columns" {...props}>
      {children}
    </div>
  ),
}));

jest.mock(
  "@/components/AEMBreadcrumb",
  () =>
    ({ data, breadcrumb }: { data: any; breadcrumb: any }) => (
      <nav data-testid="aem-breadcrumb">
        {breadcrumb.map((item: any, index: number) => (
          <span key={index} data-testid={`breadcrumb-${index}`}>
            {item.text}
          </span>
        ))}
      </nav>
    )
);

jest.mock(
  "@/components/Common/PageContainer",
  () =>
    ({ layout, props, componentMap }: any) => (
      <div data-testid="page-container">
        <div data-testid="layout-data">{JSON.stringify(layout)}</div>
        <div data-testid="props-data">{JSON.stringify(props)}</div>
        <div data-testid="component-map">
          {componentMap ? "ComponentMap Provided" : "No ComponentMap"}
        </div>
      </div>
    )
);

jest.mock(
  "@/templates/provincialPrivacyOffices/_component/ProvincialPrivacyMap",
  () => ({
    __esModule: true,
    default: "ProvincialPrivacyMap",
  })
);

describe("Provincial Privacy Offices Page", () => {
  const mockAemData = {
    brandSlug: "Provincial Privacy Offices",
    description: "Find provincial privacy offices information",
    ":items": {
      root: {
        ":items": {
          container: {
            ":items": {},
          },
        },
      },
    },
  };

  const mockDestructuredData = {
    Items: {
      container: {
        ":itemsOrder": ["item1", "item2"],
        ":items": {
          item1: { type: "text", content: "Test content" },
          item2: { type: "image", src: "test.jpg" },
        },
      },
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (fetchAemContent as jest.Mock).mockResolvedValue(mockAemData);
    (DestructureAEMLayout as jest.Mock).mockReturnValue(mockDestructuredData);
  });

  describe("Component Rendering", () => {
    it("should render the provincial privacy offices page successfully", async () => {
      const component = await Provincial();
      render(component);

      expect(screen.getByTestId("site-container")).toBeInTheDocument();
      expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();
      expect(screen.getByTestId("page-container")).toBeInTheDocument();
    });

    it("should render breadcrumb with correct structure", async () => {
      const component = await Provincial();
      render(component);

      const breadcrumbItems = screen.getAllByTestId(/breadcrumb-/);
      expect(breadcrumbItems).toHaveLength(3);
      expect(breadcrumbItems[0]).toHaveTextContent("Home");
      expect(breadcrumbItems[1]).toHaveTextContent("Services");
      expect(breadcrumbItems[2]).toHaveTextContent(
        "Provincial Privacy Offices"
      );
    });

    it("should apply correct CSS classes to main container", async () => {
      const component = await Provincial();
      render(component);

      const boxes = screen.getAllByTestId("box");
      const mainBox = boxes[0];
      expect(mainBox).toHaveClass("flex", "flex-col", "md:pb-12", "pb-6");
    });

    it("should render PageContainer with correct props", async () => {
      const component = await Provincial();
      render(component);

      expect(screen.getByTestId("layout-data")).toHaveTextContent(
        JSON.stringify(mockDestructuredData.Items.container[":itemsOrder"])
      );
      expect(screen.getByTestId("props-data")).toHaveTextContent(
        JSON.stringify(mockDestructuredData.Items.container[":items"])
      );
      expect(screen.getByTestId("component-map")).toHaveTextContent(
        "ComponentMap Provided"
      );
    });
  });

  describe("Data Fetching", () => {
    it("should fetch AEM content with correct path", async () => {
      await Provincial();

      expect(fetchAemContent).toHaveBeenCalledTimes(1);
      expect(fetchAemContent).toHaveBeenCalledWith(
        AEM_LAYOUT_PATH.PROVINCIAL_PRIVACY_OFFICES
      );
    });

    it("should call DestructureAEMLayout with fetched data", async () => {
      await Provincial();

      expect(DestructureAEMLayout).toHaveBeenCalledTimes(1);
      expect(DestructureAEMLayout).toHaveBeenCalledWith(mockAemData);
    });

    it("should handle successful data fetch and processing", async () => {
      const component = await Provincial();
      render(component);

      expect(screen.getByTestId("page-container")).toBeInTheDocument();
      expect(
        screen.queryByText("Data Not Found From AEM")
      ).not.toBeInTheDocument();
    });
  });

  describe("Component Structure", () => {
    it("should have correct HTML structure", async () => {
      const component = await Provincial();
      render(component);

      const siteContainer = screen.getByTestId("site-container");
      const row = screen.getByTestId("row");
      const columns = screen.getByTestId("columns");
      const breadcrumb = screen.getByTestId("aem-breadcrumb");

      expect(siteContainer).toContainElement(row);
      expect(row).toContainElement(columns);
      expect(columns).toContainElement(breadcrumb);
    });

    it("should render both main sections", async () => {
      const component = await Provincial();
      render(component);

      const boxes = screen.getAllByTestId("box");
      expect(boxes).toHaveLength(2);
    });
  });
});

describe("generateMetadata", () => {
  const mockMetadataData = {
    brandSlug: "Test Privacy Offices",
    description: "Test description for privacy offices",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should generate metadata with brandSlug and description from AEM data", async () => {
    (fetchAemContent as jest.Mock).mockResolvedValue(mockMetadataData);

    const metadata = await generateMetadata();

    expect(fetchAemContent).toHaveBeenCalledWith(
      AEM_LAYOUT_PATH.PROVINCIAL_PRIVACY_OFFICES
    );
    expect(metadata).toEqual({
      title: "Test Privacy Offices",
      description: "Test description for privacy offices",
      alternates: {
        canonical: `${webBaseUrl}/provincial-privacy-offices`,
      },
    });
  });

  it("should use fallback values when AEM data is missing", async () => {
    (fetchAemContent as jest.Mock).mockResolvedValue({});

    const metadata = await generateMetadata();

    expect(metadata).toEqual({
      title: "Provincial privacy offices",
      description: "descriptoin",
      alternates: {
        canonical: `${webBaseUrl}/provincial-privacy-offices`,
      },
    });
  });

  it("should handle null AEM data", async () => {
    (fetchAemContent as jest.Mock).mockResolvedValue(null);

    const metadata = await generateMetadata();

    expect(metadata).toEqual({
      title: "Provincial privacy offices",
      description: "descriptoin",
      alternates: {
        canonical: `${webBaseUrl}/provincial-privacy-offices`,
      },
    });
  });

  it("should construct canonical URL correctly", async () => {
    (fetchAemContent as jest.Mock).mockResolvedValue(mockMetadataData);

    const metadata = await generateMetadata();

    expect(metadata.alternates?.canonical).toBe(
      `${webBaseUrl}/provincial-privacy-offices`
    );
  });

  it("should handle AEM fetch errors", async () => {
    (fetchAemContent as jest.Mock).mockRejectedValue(
      new Error("AEM fetch failed")
    );

    await expect(generateMetadata()).rejects.toThrow("AEM fetch failed");
  });
});

describe("Provincial Privacy Offices Integration", () => {
  it("should handle complete data flow", async () => {
    const complexData = {
      brandSlug: "Complete Privacy Offices",
      description: "Complete description",
      ":items": {
        root: {
          ":items": {
            container: {
              ":items": {
                section1: { type: "hero" },
                section2: { type: "content" },
              },
            },
          },
        },
      },
    };

    const complexDestructured = {
      Items: {
        container: {
          ":itemsOrder": ["section1", "section2", "section3"],
          ":items": {
            section1: {
              type: "hero",
              title: "Privacy Office Hero",
              content: "Hero content",
            },
            section2: {
              type: "content",
              text: "Main content section",
            },
            section3: {
              type: "contact",
              phone: "1-800-123-4567",
              email: "privacy@example.com",
            },
          },
        },
      },
    };

    (fetchAemContent as jest.Mock).mockResolvedValue(complexData);
    (DestructureAEMLayout as jest.Mock).mockReturnValue(complexDestructured);
    const component = await Provincial();
    render(component);
    expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();
    expect(screen.getByTestId("page-container")).toBeInTheDocument();
    const layoutData = screen.getByTestId("layout-data");
    expect(layoutData).toHaveTextContent(
      JSON.stringify(complexDestructured.Items.container[":itemsOrder"])
    );
    const propsData = screen.getByTestId("props-data");
    expect(propsData).toHaveTextContent(
      JSON.stringify(complexDestructured.Items.container[":items"])
    );
  });
});
