import { render, screen } from "@testing-library/react";
import SeasonalLandingPage, {
  generateMetadata,
} from "@/app/[locale]/(root)/summer/summers-best-grilling-guide/page";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import "@testing-library/jest-dom";

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/templates/grilling-guide", () => ({
  __esModule: true,
  default: jest.fn(() => (
    <div data-testid="grilling-guide-component">Grilling Guide Component</div>
  )),
}));

describe("SeasonalLandingPage", () => {
  const mockMetadata = {
    brandSlug: "Summer Grilling Guide",
    description: "The best grilling recipes and tips",
  };
  beforeAll(() => {
    jest.spyOn(console, "error").mockImplementation((msg) => {
      if (msg.includes("not wrapped in act")) return;
    });
  });
  beforeEach(() => {
    jest.clearAllMocks();
    (fetchAemContent as jest.Mock).mockResolvedValue(mockMetadata);
  });

  it("renders the GrillingGuide component", async () => {
    const Page = await SeasonalLandingPage();
    render(Page);

    expect(screen.getByTestId("grilling-guide-component")).toBeInTheDocument();
  });

  describe("generateMetadata", () => {
    it("returns metadata with fetched data including canonical URL", async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue(mockMetadata);

      const metadata = await generateMetadata();

      expect(fetchAemContent).toHaveBeenCalledWith(
        AEM_LAYOUT_PATH.GRILLING_GUIDE
      );
      expect(metadata).toEqual({
        title: "Summer Grilling Guide",
        description: "The best grilling recipes and tips",
        alternates: {
          canonical: `${webBaseUrl}/summer/summers-best-grilling-guide`,
        },
      });
    });

    it("returns default metadata when AEM data is empty", async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue({});

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Grilling Guide",
        description: "descriptoin",
        alternates: {
          canonical: `${webBaseUrl}/summer/summers-best-grilling-guide`,
        },
      });
    });

    it("preserves the canonical URL in all scenarios", async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue(null);

      const metadata = await generateMetadata();

      expect(metadata.alternates?.canonical).toBe(
        `${webBaseUrl}/summer/summers-best-grilling-guide`
      );
    });
  });
});
