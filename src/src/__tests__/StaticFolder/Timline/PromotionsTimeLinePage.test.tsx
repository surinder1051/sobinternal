import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import { render, screen } from "@testing-library/react";
import Page, { generateMetadata } from "@/app/[locale]/(root)/promotions/timeline/page";
import { fetchAemContent } from "@/services/aem";
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/utils/constant", () => ({
  AEM_LAYOUT_PATH: {
    TIMELINE: "/content/empire/safeway/en/timeline.model.json",
  },
  webBaseUrl: "https://safeway.ca/",
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(() => ({
    ItemsOrder: ["comp1"],
    Items: {
      comp1: { type: "TestComponent", props: {} },
    },
  })),
}));

jest.mock("@/components/AEMBreadcrumb", () => () => (
  <div data-testid="breadcrumb" />
));

jest.mock("@/components/Common/PageContainer", () => () => (
  <div data-testid="page-container" />
));

describe("Timeline Page", () => {
  const mockFetchAemContent = fetchAemContent as jest.MockedFunction<
    typeof fetchAemContent
  >;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders AEM breadcrumb and page container", async () => {
    mockFetchAemContent.mockResolvedValue({
      brandSlug: "Safeway",
      description: "History",
    });

    render(await Page());

    expect(mockFetchAemContent).toHaveBeenCalledWith(
      "/content/empire/safeway/en/timeline.model.json"
    );
    expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
    expect(screen.getByTestId("page-container")).toBeInTheDocument();
  });

  describe("generateMetadata", () => {
    it("generates metadata with AEM content data", async () => {
      const mockAemData = {
        brandSlug: "The History of Canada Safeway Limited",
        description: "Safeway has been serving Western Canadians since 1929",
      };

      mockFetchAemContent.mockResolvedValue(mockAemData);

      const metadata = await generateMetadata();

      expect(mockFetchAemContent).toHaveBeenCalledWith(
        AEM_LAYOUT_PATH.TIMELINE
      );
      expect(metadata).toEqual({
        title: "The History of Canada Safeway Limited",
        description: "Safeway has been serving Western Canadians since 1929",
        alternates: {
          canonical: `${webBaseUrl}/promotions/timeline`,
        },
      });
    });

    it("generates metadata with fallback values when AEM data is empty", async () => {
      const mockAemData = {
        brandSlug: null,
        description: null,
      };

      mockFetchAemContent.mockResolvedValue(mockAemData);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Promtion Timeline", // fix typo here if needed
        description: "Description",
        alternates: {
          canonical: `${webBaseUrl}/promotions/timeline`,
        },
      });
    });
  });
});
