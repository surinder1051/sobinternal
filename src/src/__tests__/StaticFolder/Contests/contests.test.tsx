jest.mock("@azure/identity", () => ({
  DefaultAzureCredential: jest.fn(() => ({
    getToken: jest.fn().mockResolvedValue({ token: "mock-token" }),
  })),
  __esModule: true,
}));

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/templates/contests", () => ({
  __esModule: true,
  default: jest.fn(() => (
    <div data-testid="contests-component">Contests Component</div>
  )),
}));

import { render, screen } from "@testing-library/react";
import ContestsLandingPage, {
  generateMetadata,
} from "@/app/[locale]/(root)/contests/page";
import { fetchAemContent } from "@/services/aem";
import { webBaseUrl } from "@/utils/constant";

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<
  typeof fetchAemContent
>;

describe("Contests Page", () => {
  const mockAemData = {
    id: "page-866a11e5ba",
    title: "Contests",
    description:
      "Join Safeway contests for a chance to win amazing prizes. Enter now!",
    brandSlug: "Safeway Contests | Win Exciting Prizes",
    ":items": {
      root: {
        ":itemsOrder": ["hero"],
        ":items": { hero: { ":type": "hero-component" } },
      },
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockFetchAemContent.mockResolvedValue(mockAemData);
  });

  describe("Metadata Generation", () => {
    it("should generate correct metadata with AEM data", async () => {
      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Safeway Contests | Win Exciting Prizes",
        description:
          "Join Safeway contests for a chance to win amazing prizes. Enter now!",
        alternates: {
          canonical: `${webBaseUrl}/contests`,
        },
      });
    });

    it("should use fallback values when AEM data is incomplete", async () => {
      mockFetchAemContent.mockResolvedValue({});

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Contests",
        description: "descriptoin",
        alternates: {
          canonical: `${webBaseUrl}/contests`,
        },
      });
    });

    it("should handle AEM fetch errors gracefully", async () => {
      mockFetchAemContent.mockRejectedValue(new Error("Fetch failed"));

      await expect(generateMetadata()).rejects.toThrow("Fetch failed");
    });
    it("should render the Contests template", async () => {
      render(<ContestsLandingPage />);

      expect(screen.getByTestId("contests-component")).toBeInTheDocument();
    });

    it("should pass empty props when no AEM data is available", async () => {
      mockFetchAemContent.mockResolvedValue(null);

      render(<ContestsLandingPage />);

      expect(screen.getByTestId("contests-component")).toBeInTheDocument();
    });

    it("should handle network errors gracefully", async () => {
      mockFetchAemContent.mockRejectedValue(new Error("Network error"));

      render(<ContestsLandingPage />);
      expect(screen.getByTestId("contests-component")).toBeInTheDocument();
    });
  });

  describe("Canonical URL", () => {
    it("should always generate correct canonical URL", async () => {
      const metadata = await generateMetadata();

      expect(metadata.alternates?.canonical).toBe(`${webBaseUrl}/contests`);
    });
  });
});
