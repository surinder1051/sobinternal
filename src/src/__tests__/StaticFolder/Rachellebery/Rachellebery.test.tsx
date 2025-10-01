import React from "react";
import { render, screen } from "@testing-library/react";
import rachelleberyPage, {generateMetadata,} from "@/app/[locale]/(root)/rachellebery/page";
import { fetchAemContent } from "@/services/aem";

const MOCK_AEM_DATA = {
  brandSlug: "Rachelle Béry",
  description: "Test description for Rachelle Béry page",
  Items: { testComponent: { value: "test" } },
  ItemsOrder: ["testComponent"],
};

const MOCK_EMPTY_AEM_DATA = {};

const mockDestructureAEMLayout = jest.fn((data) => ({
  ItemsOrder: data?.ItemsOrder || [],
  Items: data?.Items || {},
}));
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/components/Common/PageContainer", () => ({
  __esModule: true,
  default: jest.fn(({ layout, props }) => (
    <div data-testid="page-container">{JSON.stringify({ layout, props })}</div>
  )),
}));

jest.mock("@/components/AEMBreadcrumb", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="breadcrumb" />),
}));

jest.mock("@/utils/constant", () => ({
  AEM_LAYOUT_PATH: {
    RACHELLEBERY: "/mock/rachellebery-path",
  },
  webBaseUrl: "https://mock-base-url.com",
  DEFAULT_METADATA: {
    RACHELLEBERY: {
      title: "RACHELLEBERY",
      description: "description",
    },
  },
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn((data) => mockDestructureAEMLayout(data)),
}));

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<typeof fetchAemContent>;

describe("RachelleBery Page Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockFetchAemContent.mockResolvedValue(MOCK_AEM_DATA);
    mockDestructureAEMLayout.mockImplementation((data) => ({
      ItemsOrder: data?.ItemsOrder || [],
      Items: data?.Items || {},
    }));
  });

  describe("Metadata Generation", () => {
    it("should generate correct metadata with AEM data", async () => {
      const metadata = await generateMetadata();
      expect(metadata).toEqual({
        title: MOCK_AEM_DATA.brandSlug,
        description: MOCK_AEM_DATA.description,
        alternates: {
          canonical: "https://mock-base-url.com/rachellebery",
        },
      });
    });

    it("should use fallback metadata when AEM data is missing", async () => {
      mockFetchAemContent.mockResolvedValue(MOCK_EMPTY_AEM_DATA);
      const metadata = await generateMetadata();
      expect(metadata).toEqual({
        title: "RACHELLEBERY",
        description: "description",
        alternates: {
          canonical: "https://mock-base-url.com/rachellebery",
        },
      });
    });
  });

  describe("Page Rendering", () => {
    const renderPage = async () => {
      const Page = await rachelleberyPage();
      render(Page);
      return { container: screen.getByTestId("page-container") };
    };

    it("should render page with AEM data", async () => {
      const { container } = await renderPage();
      
      expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
      expect(container).toBeInTheDocument();

      const containerContent = JSON.parse(container.textContent || "{}");
      expect(containerContent).toEqual({
        layout: MOCK_AEM_DATA.ItemsOrder,
        props: MOCK_AEM_DATA.Items
      });
    });

    it("should handle empty AEM data", async () => {
      mockFetchAemContent.mockResolvedValue(MOCK_EMPTY_AEM_DATA);
      const { container } = await renderPage();
      expect(container.textContent).toBe('{"layout":[],"props":{}}');
    });

    it("should handle AEM data without ItemsOrder gracefully", async () => {
      const partialData = {
        ...MOCK_AEM_DATA,
        ItemsOrder: undefined,
      };
      mockFetchAemContent.mockResolvedValue(partialData);
    
      const { container } = await renderPage();
      expect(container.textContent).toBe(
        JSON.stringify({
          layout: [],
          props: MOCK_AEM_DATA.Items
        })
      );
    });
  });

  describe("Data Fetching", () => {
    it("should call fetchAemContent with correct parameters", async () => {
      await rachelleberyPage();
      expect(mockFetchAemContent).toHaveBeenCalledTimes(1);
      expect(mockFetchAemContent).toHaveBeenCalledWith("/mock/rachellebery-path");
    });
  });

  describe("Component Structure", () => {
    it("should verify canonical URL structure", async () => {
      const metadata = await generateMetadata();
      expect(metadata.alternates?.canonical).toBe(
        "https://mock-base-url.com/rachellebery"
      );
    });
  });
});