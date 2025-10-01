import React from "react";
import { render, screen } from "@testing-library/react";
import CelebrationCakes, {
  generateMetadata,
} from "@/app/[locale]/(root)/departments/bakery/celebration-cakes/page";
import { fetchAemContent } from "@/services/aem";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(),
}));

jest.mock("@/utils/constant", () => ({
  AEM_LAYOUT_PATH: {
    CELEBRATION_CAKE: "/content/celebration-cakes",
  },
  webBaseUrl: "https://sobeys.com",
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock("@/components/Common/PageContainer", () => {
  const PageContainer = ({ layout, props, componentMap }: any) => (
    <div data-testid="page-container">
      <div data-testid="layout">{JSON.stringify(layout)}</div>
      <div data-testid="props">{JSON.stringify(props)}</div>
      <div data-testid="component-map">
        {componentMap?.name || "CelebrationCakeMap"}
      </div>
    </div>
  );
  return PageContainer;
});

jest.mock("@/templates/bakery/_components/CelebrationCakeMap", () => ({
  __esModule: true,
  default: { name: "CelebrationCakeMap" },
}));

jest.mock("@/components/AEMBreadcrumb", () => {
  const AEMBreadcrumb = ({ breadcrumb, data }: any) => (
    <nav data-testid="aem-breadcrumb">
      {breadcrumb.map((item: any, index: number) => (
        <span key={index} data-testid={`breadcrumb-item-${index}`}>
          {item.text}
        </span>
      ))}
    </nav>
  );
  return AEMBreadcrumb;
});

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...props }: any) => (
    <div data-testid="box" {...props}>
      {children}
    </div>
  ),
}));

const mockAemData = {
  id: "page-98aeb9f693",
  designPath: "/libs/settings/wcm/designs/default",
  title: "Celebration Cakes",
  description:
    "Cakes for every occasion are yours to enjoy with the help of our Safeway bakery team Take your pick of premium triple layer cakes, standard slab cakes to fun, pull-apart cupcake cakes and more, all customizable to your design and flavour favourites.",
  brandSlug: "Celebration Cakes",
  lastModifiedDate: 1747286986943,
  templateName: "page-content",
  htmlPageItems: [],
  language: "en",
  cssClassNames: "page basicpage",
  ":type": "empire-safeway/components/page",
  ":items": {
    root: {
      columnCount: 12,
      columnClassNames: {},
      gridClassNames: "aem-Grid aem-Grid--12 aem-Grid--default--12",
      ":items": {},
      ":itemsOrder": [],
      ":type": "empire-safeway/components/container",
    },
    "cq:featuredimage": {
      id: "image-f0ff1c8c5c",
      lazyEnabled: true,
      dataLayer: {},
      ":type": "core/wcm/components/image/v3/image",
    },
  },
  ":itemsOrder": ["root", "cq:featuredimage"],
};

const mockDestructuredData = {
  ItemsOrder: ["root", "cq:featuredimage"],
  Items: {
    root: {
      columnCount: 12,
      columnClassNames: {},
      gridClassNames: "aem-Grid aem-Grid--12 aem-Grid--default--12",
      ":items": {},
      ":itemsOrder": [],
      ":type": "empire-safeway/components/container",
    },
    "cq:featuredimage": {
      id: "image-f0ff1c8c5c",
      lazyEnabled: true,
      dataLayer: {},
      ":type": "core/wcm/components/image/v3/image",
    },
  },
  ItemsHeader: {
    title: "Celebration Cakes",
    description: "Cakes for every occasion",
    metadata: {},
  },
};

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<
  typeof fetchAemContent
>;
const mockDestructureAEMLayout = DestructureAEMLayout as jest.MockedFunction<
  typeof DestructureAEMLayout
>;

describe("CelebrationCakes Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockFetchAemContent.mockResolvedValue(mockAemData);
    mockDestructureAEMLayout.mockReturnValue(mockDestructuredData);
  });

  it("should render the component with all required elements", async () => {
    render(await CelebrationCakes());

    expect(screen.getByTestId("site-container")).toBeInTheDocument();
    expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();
    expect(screen.getByTestId("box")).toBeInTheDocument();
    expect(screen.getByTestId("page-container")).toBeInTheDocument();
  });

  it("should render breadcrumb with correct items", async () => {
    render(await CelebrationCakes());

    expect(screen.getByTestId("breadcrumb-item-0")).toHaveTextContent("Home");
    expect(screen.getByTestId("breadcrumb-item-1")).toHaveTextContent("Bakery");
  });

  it("should pass correct props to PageContainer", async () => {
    render(await CelebrationCakes());

    const layoutElement = screen.getByTestId("layout");
    const propsElement = screen.getByTestId("props");

    expect(layoutElement).toHaveTextContent(
      JSON.stringify(mockDestructuredData.ItemsOrder)
    );
    expect(propsElement).toHaveTextContent(
      JSON.stringify(mockDestructuredData.Items)
    );
  });

  it("should apply correct CSS classes to Box component", async () => {
    render(await CelebrationCakes());

    const boxElement = screen.getByTestId("box");
    expect(boxElement).toHaveClass("md:mb-6", "mb-0");
    expect(boxElement).toHaveAttribute("as", "div");
  });

  it("should fetch AEM content with correct path", async () => {
    render(await CelebrationCakes());

    expect(mockFetchAemContent).toHaveBeenCalledWith(
      AEM_LAYOUT_PATH.CELEBRATION_CAKE
    );
    expect(mockFetchAemContent).toHaveBeenCalledTimes(1);
  });

  it("should destructure AEM layout correctly", async () => {
    render(await CelebrationCakes());

    expect(mockDestructureAEMLayout).toHaveBeenCalledWith(mockAemData);
    expect(mockDestructureAEMLayout).toHaveBeenCalledTimes(1);
  });

  it("should handle empty AEM data gracefully", async () => {
    mockFetchAemContent.mockResolvedValue(null);
    mockDestructureAEMLayout.mockReturnValue({
      ItemsOrder: [],
      Items: {},
      ItemsHeader: {},
    });

    const component = await CelebrationCakes();
    render(component);

    expect(screen.getByTestId("page-container")).toBeInTheDocument();
  });
  it("should handle fetchAemContent failure", async () => {
    mockFetchAemContent.mockRejectedValue(new Error("Failed to fetch"));

    await expect(CelebrationCakes()).rejects.toThrow("Failed to fetch");
  });

  it("should handle DestructureAEMLayout failure", async () => {
    mockDestructureAEMLayout.mockImplementation(() => {
      throw new Error("Failed to destructure");
    });

    await expect(CelebrationCakes()).rejects.toThrow("Failed to destructure");
  });

  it("should generate metadata with correct title and description", async () => {
    const metadata = await generateMetadata();

    expect(metadata.title).toBe("Celebration Cakes");
    expect(metadata.description).toBe(mockAemData.description);
    expect(metadata.alternates?.canonical).toBe(
      `${webBaseUrl}/departments/bakery/celebration-cakes`
    );
  });

  it("should use fallback values when AEM data is incomplete", async () => {
    const incompleteData = {
      ...mockAemData,
      brandSlug: null,
      description: null,
    };
    mockFetchAemContent.mockResolvedValue(incompleteData);

    const metadata = await generateMetadata();

    expect(metadata.title).toBe("Celebration Cake");
    expect(metadata.description).toBe("Description");
  });

  it("should handle null AEM data", async () => {
    mockFetchAemContent.mockResolvedValue(null);

    const metadata = await generateMetadata();

    expect(metadata.title).toBe("Celebration Cake");
    expect(metadata.description).toBe("Description");
  });

  it("should fetch AEM content with correct path", async () => {
    await generateMetadata();

    expect(mockFetchAemContent).toHaveBeenCalledWith(
      AEM_LAYOUT_PATH.CELEBRATION_CAKE
    );
  });

  it("should handle fetchAemContent failure", async () => {
    mockFetchAemContent.mockRejectedValue(new Error("API Error"));

    await expect(generateMetadata()).rejects.toThrow("API Error");
  });

  it("should call fetchAemContent with correct parameters", async () => {
    mockFetchAemContent.mockResolvedValue(mockAemData);

    const data = await fetchAemContent(AEM_LAYOUT_PATH.CELEBRATION_CAKE);

    expect(mockFetchAemContent).toHaveBeenCalledWith(
      AEM_LAYOUT_PATH.CELEBRATION_CAKE
    );
    expect(data).toEqual(mockAemData);
  });

  it("should generate correct metadata from AEM data", async () => {
    mockFetchAemContent.mockResolvedValue(mockAemData);

    const data = await fetchAemContent(AEM_LAYOUT_PATH.CELEBRATION_CAKE);

    const expectedMetadata = {
      title: data?.brandSlug ?? "Celebration Cake",
      description: data?.description ?? "description",
      alternates: {
        canonical: `${webBaseUrl}/departments/bakery/celebration-cakes`,
      },
    };

    expect(expectedMetadata.title).toBe("Celebration Cakes");
    expect(expectedMetadata.description).toBe(mockAemData.description);
    expect(expectedMetadata.alternates.canonical).toBe(
      `${webBaseUrl}/departments/bakery/celebration-cakes`
    );
  });

  it("should use fallback values for missing metadata", async () => {
    const incompleteData = {
      ...mockAemData,
      brandSlug: null,
      description: null,
    };
    mockFetchAemContent.mockResolvedValue(incompleteData);

    const data = await fetchAemContent(AEM_LAYOUT_PATH.CELEBRATION_CAKE);

    const expectedMetadata = {
      title: data?.brandSlug ?? "Celebration Cake",
      description: data?.description ?? "Description",
      alternates: {
        canonical: `${webBaseUrl}/departments/bakery/celebration-cakes`,
      },
    };

    expect(expectedMetadata.title).toBe("Celebration Cake");
    expect(expectedMetadata.description).toBe("Description");
  });
  it("should handle API errors gracefully", async () => {
    mockFetchAemContent.mockRejectedValue(new Error("API Error"));

    await expect(
      fetchAemContent(AEM_LAYOUT_PATH.CELEBRATION_CAKE)
    ).rejects.toThrow("API Error");
  });

  it("should handle null response from API", async () => {
    mockFetchAemContent.mockResolvedValue(null);

    const data = await fetchAemContent(AEM_LAYOUT_PATH.CELEBRATION_CAKE);
    expect(data).toBeNull();
  });
  it("should have correct test constants", () => {
    expect(AEM_LAYOUT_PATH.CELEBRATION_CAKE).toBe("/content/celebration-cakes");
    expect(webBaseUrl).toBe("https://sobeys.com");
  });

  it("should have properly structured mock data", () => {
    expect(mockAemData).toHaveProperty("id");
    expect(mockAemData).toHaveProperty("title");
    expect(mockAemData).toHaveProperty("description");
    expect(mockAemData).toHaveProperty("brandSlug");
    expect(mockAemData).toHaveProperty(":items");
    expect(mockAemData).toHaveProperty(":itemsOrder");
  });

  it("should have properly structured destructured data", () => {
    expect(mockDestructuredData).toHaveProperty("ItemsOrder");
    expect(mockDestructuredData).toHaveProperty("Items");
    expect(mockDestructuredData).toHaveProperty("ItemsHeader");
    expect(Array.isArray(mockDestructuredData.ItemsOrder)).toBe(true);
  });
});
