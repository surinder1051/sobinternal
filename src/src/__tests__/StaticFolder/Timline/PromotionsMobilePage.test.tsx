import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import { render, screen } from "@testing-library/react";
import Page, { generateMetadata } from "@/app/[locale]/(root)/promotions/mobile/page";
import { fetchAemContent } from "@/services/aem";
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/utils/constant", () => ({
  AEM_LAYOUT_PATH: {
    PROMOTION_MOBILE: "/content/empire/safeway/en/mobile-app.model.json",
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
      "/content/empire/safeway/en/mobile-app.model.json"
    );
    expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
    expect(screen.getByTestId("page-container")).toBeInTheDocument();
  });

  describe("generateMetadata", () => {
    it("generates metadata with AEM content data", async () => {
      const mockAemData = {
        brandSlug: "Safeway Mobile App - A Fresh Way To Find Savings",
        description: "Safeway's mobile app is a way for Western Canadians to find the latest savings",
      };

      mockFetchAemContent.mockResolvedValue(mockAemData);

      const metadata = await generateMetadata();

      expect(mockFetchAemContent).toHaveBeenCalledWith(
        AEM_LAYOUT_PATH.PROMOTION_MOBILE
      );
      expect(metadata).toEqual({
        title: "Safeway Mobile App - A Fresh Way To Find Savings",
        description: "Safeway's mobile app is a way for Western Canadians to find the latest savings",
        alternates: {
          canonical: `${webBaseUrl}/promotions/mobile`,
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
        title: "Promotion Mobile",
        description: "Description",
        alternates: {
          canonical: `${webBaseUrl}/promotions/mobile`,
        },
      });
    });
  });
});
