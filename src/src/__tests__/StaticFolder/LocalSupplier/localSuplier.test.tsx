import { render, screen } from "@testing-library/react";
import Page, {
  generateMetadata,
} from "@/app/[locale]/(root)/local-supplier/page";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
jest.mock("@/templates/localSupplier", () => {
  return function MockLocalSupplier() {
    return (
      <div data-testid="local-supplier-template">Local Supplier Template</div>
    );
  };
});

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/utils/constant", () => ({
  AEM_LAYOUT_PATH: {
    LOCAL_SUPPLIER: "/content/local-supplier",
  },
  webBaseUrl: "https://sobeys.com/",
}));

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<
  typeof fetchAemContent
>;

describe("Local Supplier Page", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Page Component", () => {
    it("renders the LocalSupplier template", () => {
      render(<Page />);

      expect(screen.getByTestId("local-supplier-template")).toBeInTheDocument();
      expect(screen.getByText("Local Supplier Template")).toBeInTheDocument();
    });
  });

  describe("generateMetadata", () => {
    it("generates metadata with AEM content data", async () => {
      const mockAemData = {
        brandSlug: "Fresh Local Suppliers",
        description: "Find the best local suppliers in your area",
      };

      mockFetchAemContent.mockResolvedValue(mockAemData);

      const metadata = await generateMetadata();

      expect(mockFetchAemContent).toHaveBeenCalledWith(
        AEM_LAYOUT_PATH.LOCAL_SUPPLIER
      );
      expect(metadata).toEqual({
        title: "Fresh Local Suppliers",
        description: "Find the best local suppliers in your area",
        alternates: {
          canonical: `${webBaseUrl}/local-supplier`,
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
        title: "Local Supplier",
        description: "descriptoin",
        alternates: {
          canonical: `${webBaseUrl}/local-supplier`,
        },
      });
    });
  });
});
