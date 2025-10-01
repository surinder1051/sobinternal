import { render, screen, waitFor } from "@testing-library/react";
import { redirect } from "next/navigation";
import ContestSinglePage, {
  generateMetadata,
} from "@/app/[locale]/(root)/contests/[slug]/page";
import { fetchAemContent } from "@/services/aem";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";

// Mock dependencies
jest.mock("next/navigation", () => ({
  redirect: jest.fn(),
}));

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(),
}));

jest.mock("@/components/AEMBreadcrumb", () => {
  return function MockAEMBreadcrumb({ breadcrumb, data }: any) {
    return (
      <div data-testid="aem-breadcrumb">
        <div data-testid="breadcrumb-data">{JSON.stringify(breadcrumb)}</div>
        <div data-testid="aem-data">{JSON.stringify(data)}</div>
      </div>
    );
  };
});

jest.mock("@/components/Common/PageContainer", () => {
  return function MockPageContainer({ componentMap, props, layout }: any) {
    return (
      <div data-testid="page-container">
        <div data-testid="component-map">
          {componentMap?.name || "ComponentMap"}
        </div>
        <div data-testid="props">{JSON.stringify(props)}</div>
        <div data-testid="layout">{JSON.stringify(layout)}</div>
      </div>
    );
  };
});

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock(
  "@/templates/contests/ContestSingle/_components/ContestDetailMap",
  () => ({
    __esModule: true,
    default: { name: "ContestDetailMap" },
  })
);

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, className, as }: any) => (
    <div data-testid="box" className={className} data-as={as}>
      {children}
    </div>
  ),
}));

describe("ContestSinglePage", () => {
  const mockFetchAemContent = fetchAemContent as jest.MockedFunction<
    typeof fetchAemContent
  >;
  const mockDestructureAEMLayout = DestructureAEMLayout as jest.MockedFunction<
    typeof DestructureAEMLayout
  >;
  const mockRedirect = redirect as jest.MockedFunction<typeof redirect>;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Component Rendering", () => {
    const mockAemData = {
      brandSlug: "Test Contest",
      description: "Test Description",
      title: "Contest Title",
    };

    const mockDestructuredData = {
      ItemsOrder: ["component1", "component2"],
      Items: {
        component1: { type: "hero", data: {} },
        component2: { type: "content", data: {} },
      },
      ItemsHeader: {},
    };

    beforeEach(() => {
      mockFetchAemContent.mockResolvedValue(mockAemData);
      mockDestructureAEMLayout.mockReturnValue(mockDestructuredData);
    });

    it("should render the contest page with correct structure", async () => {
      const params = Promise.resolve({ slug: "test-contest" });

      const component = await ContestSinglePage({ params });
      render(component);

      expect(screen.getAllByTestId("box")).toHaveLength(2); // Main container and breadcrumb container
      expect(screen.getByTestId("site-container")).toBeInTheDocument();
      expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();
      expect(screen.getByTestId("page-container")).toBeInTheDocument();
    });

    it("should fetch AEM content with correct path", async () => {
      const params = Promise.resolve({ slug: "test-contest" });

      await ContestSinglePage({ params });

      expect(mockFetchAemContent).toHaveBeenCalledWith(
        AEM_LAYOUT_PATH.CONTEST_DETAIL + "test-contest" + ".model.json"
      );
    });

    it("should call DestructureAEMLayout with fetched data", async () => {
      const params = Promise.resolve({ slug: "test-contest" });

      await ContestSinglePage({ params });

      expect(mockDestructureAEMLayout).toHaveBeenCalledWith(mockAemData);
    });

    it("should pass correct breadcrumb data", async () => {
      const params = Promise.resolve({ slug: "test-contest" });

      const component = await ContestSinglePage({ params });
      render(component);

      const breadcrumbData = screen.getByTestId("breadcrumb-data");
      const expectedBreadcrumb = [
        { text: "Home", href: "/" },
        { text: "Contests", href: "/contests" },
        { text: "Lunar New Year Contest" },
      ];

      expect(breadcrumbData).toHaveTextContent(
        JSON.stringify(expectedBreadcrumb)
      );
    });

    it("should pass correct props to PageContainer", async () => {
      const params = Promise.resolve({ slug: "test-contest" });

      const component = await ContestSinglePage({ params });
      render(component);

      const propsElement = screen.getByTestId("props");
      const layoutElement = screen.getByTestId("layout");

      expect(propsElement).toHaveTextContent(
        JSON.stringify(mockDestructuredData.Items)
      );
      expect(layoutElement).toHaveTextContent(
        JSON.stringify(mockDestructuredData.ItemsOrder)
      );
    });

    it("should apply correct CSS classes", async () => {
      const params = Promise.resolve({ slug: "test-contest" });

      const component = await ContestSinglePage({ params });
      render(component);

      const mainBox = screen.getAllByTestId("box")[0];
      const breadcrumbBox = screen.getAllByTestId("box")[1];

      expect(mainBox).toHaveClass("contest-detail mx-auto max-w-[1920px]");
      expect(breadcrumbBox).toHaveClass("siteBreadcrumb");
    });
  });

  describe("Error Handling", () => {
    it("should redirect to not-found when data is null", async () => {
      mockFetchAemContent.mockResolvedValue(null);
      mockDestructureAEMLayout.mockReturnValue({
        ItemsOrder: [],
        Items: {},
        ItemsHeader: {},
      });
      const params = Promise.resolve({ slug: "test-contest" });

      await ContestSinglePage({ params });

      expect(mockRedirect).toHaveBeenCalledWith("/not-found");
    });

    it("should redirect to not-found when data is undefined", async () => {
      mockFetchAemContent.mockResolvedValue(undefined);
      mockDestructureAEMLayout.mockReturnValue({
        ItemsOrder: [],
        Items: {},
        ItemsHeader: {},
      });
      const params = Promise.resolve({ slug: "test-contest" });

      await ContestSinglePage({ params });

      expect(mockRedirect).toHaveBeenCalledWith("/not-found");
    });

    it("should handle fetchAemContent rejection", async () => {
      mockFetchAemContent.mockRejectedValue(new Error("AEM fetch failed"));
      const params = Promise.resolve({ slug: "test-contest" });

      await expect(ContestSinglePage({ params })).rejects.toThrow(
        "AEM fetch failed"
      );
    });
  });

  describe("Slug Handling", () => {
    beforeEach(() => {
      // Reset mocks and set up default successful responses
      mockFetchAemContent.mockResolvedValue({ brandSlug: "Test" });
      mockDestructureAEMLayout.mockReturnValue({
        ItemsOrder: [],
        Items: {},
        ItemsHeader: {},
      });
    });

    it("should handle empty slug", async () => {
      const params = Promise.resolve({ slug: "" });

      await ContestSinglePage({ params });

      expect(mockFetchAemContent).toHaveBeenCalledWith(
        AEM_LAYOUT_PATH.CONTEST_DETAIL + "" + ".model.json"
      );
    });

    it("should handle special characters in slug", async () => {
      const params = Promise.resolve({
        slug: "contest-with-special-chars-2024",
      });

      await ContestSinglePage({ params });

      expect(mockFetchAemContent).toHaveBeenCalledWith(
        AEM_LAYOUT_PATH.CONTEST_DETAIL +
          "contest-with-special-chars-2024" +
          ".model.json"
      );
    });
  });
});

describe("generateMetadata", () => {
  const mockFetchAemContent = fetchAemContent as jest.MockedFunction<
    typeof fetchAemContent
  >;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("With valid params", () => {
    it("should generate metadata with AEM data", async () => {
      const mockAemData = {
        brandSlug: "Lunar New Year Contest",
        description:
          "Join our exciting Lunar New Year contest and win amazing prizes!",
      };

      mockFetchAemContent.mockResolvedValue(mockAemData);

      const params = { slug: "lunar-new-year-contest" };
      const metadata = await generateMetadata({ params });

      expect(metadata).toEqual({
        title: "Lunar New Year Contest",
        description:
          "Join our exciting Lunar New Year contest and win amazing prizes!",
        alternates: {
          canonical: `${webBaseUrl}/contests/lunar-new-year-contest`,
        },
      });
    });

    it("should use fallback values when AEM data is incomplete", async () => {
      const mockAemData = {
        brandSlug: null,
        description: null,
      };

      mockFetchAemContent.mockResolvedValue(mockAemData);

      const params = { slug: "test-contest" };
      const metadata = await generateMetadata({ params });

      expect(metadata).toEqual({
        title: "Contests",
        description: "Description",
        alternates: {
          canonical: `${webBaseUrl}/contests/test-contest`,
        },
      });
    });

    it("should handle undefined AEM data", async () => {
      mockFetchAemContent.mockResolvedValue(undefined);

      const params = { slug: "test-contest" };
      const metadata = await generateMetadata({ params });

      expect(metadata).toEqual({
        title: "Contests",
        description: "Description",
        alternates: {
          canonical: `${webBaseUrl}/contests/test-contest`,
        },
      });
    });

    it("should fetch AEM content with correct path", async () => {
      mockFetchAemContent.mockResolvedValue({});

      const params = { slug: "summer-contest" };
      await generateMetadata({ params });

      expect(mockFetchAemContent).toHaveBeenCalledWith(
        AEM_LAYOUT_PATH.CONTEST_DETAIL + "summer-contest" + ".model.json"
      );
    });
  });

  describe("Without valid params", () => {
    it("should return default metadata when slug is missing", async () => {
      const params = {};
      const metadata = await generateMetadata({ params });

      expect(metadata).toEqual({
        title: "Contests",
        description: "Description",
      });
      expect(mockFetchAemContent).not.toHaveBeenCalled();
    });

    it("should return default metadata when slug is null", async () => {
      const params = { slug: null };
      const metadata = await generateMetadata({ params });

      expect(metadata).toEqual({
        title: "Contests",
        description: "Description",
      });
      expect(mockFetchAemContent).not.toHaveBeenCalled();
    });

    it("should return default metadata when slug is undefined", async () => {
      const params = { slug: undefined };
      const metadata = await generateMetadata({ params });

      expect(metadata).toEqual({
        title: "Contests",
        description: "Description",
      });
      expect(mockFetchAemContent).not.toHaveBeenCalled();
    });

    it("should return default metadata when slug is empty string", async () => {
      const params = { slug: "" };
      const metadata = await generateMetadata({ params });

      expect(metadata).toEqual({
        title: "Contests",
        description: "Description",
      });
      expect(mockFetchAemContent).not.toHaveBeenCalled();
    });
  });

  describe("Error Handling", () => {
    it("should handle AEM fetch errors gracefully", async () => {
      mockFetchAemContent.mockRejectedValue(new Error("Network error"));

      const params = { slug: "test-contest" };

      await expect(generateMetadata({ params })).rejects.toThrow(
        "Network error"
      );
    });
  });
});

describe("Integration Tests", () => {
  const mockFetchAemContent = fetchAemContent as jest.MockedFunction<
    typeof fetchAemContent
  >;
  const mockDestructureAEMLayout = DestructureAEMLayout as jest.MockedFunction<
    typeof DestructureAEMLayout
  >;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should handle complete flow from params to render", async () => {
    const mockAemData = {
      brandSlug: "Integration Test Contest",
      description: "Test Description",
    };

    const mockDestructuredData = {
      ItemsOrder: ["hero", "content"],
      Items: {
        hero: { type: "hero", title: "Hero Section" },
        content: { type: "content", body: "Content Body" },
      },
      ItemsHeader: {},
    };

    mockFetchAemContent.mockResolvedValue(mockAemData);
    mockDestructureAEMLayout.mockReturnValue(mockDestructuredData);

    const params = Promise.resolve({ slug: "integration-test" });
    const component = await ContestSinglePage({ params });
    render(component);

    // Verify the complete rendering chain
    expect(screen.getAllByTestId("box")).toHaveLength(2);
    expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();
    expect(screen.getByTestId("page-container")).toBeInTheDocument();

    // Verify data flow
    expect(mockFetchAemContent).toHaveBeenCalledWith(
      AEM_LAYOUT_PATH.CONTEST_DETAIL + "integration-test" + ".model.json"
    );
    expect(mockDestructureAEMLayout).toHaveBeenCalledWith(mockAemData);
  });

  it("should handle metadata generation and page rendering with same data", async () => {
    const mockAemData = {
      brandSlug: "Consistent Contest",
      description: "Consistent Description",
    };

    const mockDestructuredData = {
      ItemsOrder: ["section1"],
      Items: { section1: { type: "section" } },
      ItemsHeader: {},
    };

    mockFetchAemContent.mockResolvedValue(mockAemData);
    mockDestructureAEMLayout.mockReturnValue(mockDestructuredData);

    const params = { slug: "consistent-contest" };
    const paramsPromise = Promise.resolve(params);

    // Test metadata generation
    const metadata = await generateMetadata({ params });
    expect(metadata.title).toBe("Consistent Contest");
    expect(metadata.description).toBe("Consistent Description");

    // Test page rendering
    const component = await ContestSinglePage({ params: paramsPromise });
    render(component);

    expect(screen.getByTestId("page-container")).toBeInTheDocument();
  });
});

describe("Accessibility Tests", () => {
  const mockFetchAemContent = fetchAemContent as jest.MockedFunction<
    typeof fetchAemContent
  >;
  const mockDestructureAEMLayout = DestructureAEMLayout as jest.MockedFunction<
    typeof DestructureAEMLayout
  >;

  beforeEach(() => {
    jest.clearAllMocks();
    mockFetchAemContent.mockResolvedValue({ brandSlug: "Test" });
    mockDestructureAEMLayout.mockReturnValue({
      ItemsOrder: [],
      Items: {},
      ItemsHeader: {},
    });
  });

  it("should render with proper semantic HTML structure", async () => {
    const params = Promise.resolve({ slug: "accessible-contest" });
    const component = await ContestSinglePage({ params });
    render(component);

    const allBoxes = screen.getAllByTestId("box");
    expect(allBoxes).toHaveLength(2);

    const mainContainer = allBoxes[0];
    const breadcrumbContainer = allBoxes[1];

    expect(mainContainer).toHaveAttribute("data-as", "div");
    expect(breadcrumbContainer).toHaveAttribute("data-as", "div");
  });

  it("should provide meaningful test IDs for testing tools", async () => {
    const params = Promise.resolve({ slug: "test-contest" });
    const component = await ContestSinglePage({ params });
    render(component);

    expect(screen.getByTestId("site-container")).toBeInTheDocument();
    expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();
    expect(screen.getByTestId("page-container")).toBeInTheDocument();
  });
});
