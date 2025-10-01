import SeasonalLandingPage, {
  generateMetadata,
} from "@/app/[locale]/(root)/summer/summers-best-grilling-guide/page";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH } from "@/utils/constant";
import { render } from "@testing-library/react";

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/templates/grilling-guide", () => () => (
  <div>Grilling Guide Content</div>
));
describe("generateMetadata", () => {
  it("should return default metadata when AEM content is not available", async () => {
    (fetchAemContent as jest.Mock).mockResolvedValue(null);

    const metadata = await generateMetadata();

    expect(metadata).toEqual({
      title: "Grilling Guide",
      description: "descriptoin",
      alternates: {
        canonical: expect.stringContaining(
          "/summer/summers-best-grilling-guide"
        ),
      },
    });
  });

  it("should return metadata with AEM content when available", async () => {
    const mockData = {
      brandSlug: "Summer Grilling Guide",
      description: "Best grilling tips for summer",
    };
    (fetchAemContent as jest.Mock).mockResolvedValue(mockData);

    const metadata = await generateMetadata();

    expect(metadata).toEqual({
      title: "Summer Grilling Guide",
      description: "Best grilling tips for summer",
      alternates: {
        canonical: expect.stringContaining(
          "/summer/summers-best-grilling-guide"
        ),
      },
    });
  });

  it("should render the complete page with metadata and content", async () => {
    const mockMetadata = {
      title: "Test Grilling Guide",
      description: "Test description",
    };

    (fetchAemContent as jest.Mock).mockImplementation(async (path) => {
      if (path === AEM_LAYOUT_PATH.GRILLING_GUIDE) {
        return {
          brandSlug: "Test Grilling Guide",
          description: "Test description",
        };
      }
      return null;
    });

    const { findByText } = render(<SeasonalLandingPage />);

    expect(await findByText("Grilling Guide Content")).toBeInTheDocument();
  });
});
