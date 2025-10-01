import React from "react";
import { render, screen } from "@testing-library/react";
import SeasonalLandingPage, {
  generateMetadata,
} from "@/app/[locale]/(root)/compliments/page";
import Compliments from "@/templates/Compliments";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/templates/Compliments", () =>
  jest.fn(({ data }) => (
    <div data-testid="compliments-template">
      {data?.brandSlug && <h1>{data.brandSlug}</h1>}
      {data?.description && <p>{data.description}</p>}
    </div>
  ))
);

describe("Compliments Page", () => {
  const mockAemData = {
    brandSlug: "Test Compliments",
    description: "Test description for compliments page",
    ":items": {
      root: {
        ":itemsOrder": ["content"],
        ":items": {
          content: { text: "<p>Test content</p>" },
        },
      },
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (fetchAemContent as jest.Mock).mockReset();
  });

  describe("generateMetadata", () => {
    it("should generate correct metadata when data is available", async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue(mockAemData);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Test Compliments",
        description: "Test description for compliments page",
        alternates: {
          canonical: `${webBaseUrl}/compliments`,
        },
      });
    });

    it("should use default values when data is not available", async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue(null);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Compliments",
        description: "description",
        alternates: {
          canonical: `${webBaseUrl}/compliments`,
        },
      });
    });
  });

  describe("SeasonalLandingPage Component", () => {
    it("should render Compliments template with fetched data", async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue(mockAemData);

      render(await SeasonalLandingPage());

      expect(fetchAemContent).toHaveBeenCalledWith(AEM_LAYOUT_PATH.COMPLIMENTS);
      expect(Compliments).toHaveBeenCalledWith(
        { data: mockAemData },
        expect.anything()
      );
      expect(screen.getByTestId("compliments-template")).toBeInTheDocument();
      expect(screen.getByText("Test Compliments")).toBeInTheDocument();
      expect(
        screen.getByText("Test description for compliments page")
      ).toBeInTheDocument();
    });

    it("should handle empty data state", async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue(null);

      render(await SeasonalLandingPage());

      expect(fetchAemContent).toHaveBeenCalledWith(AEM_LAYOUT_PATH.COMPLIMENTS);
      expect(Compliments).toHaveBeenCalledWith(
        { data: null },
        expect.anything()
      );
      expect(screen.getByTestId("compliments-template")).toBeInTheDocument();
    });
  });

  describe("Data Fetching", () => {
    it("should call fetchAemContent with correct path", async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue(mockAemData);

      render(await SeasonalLandingPage());

      expect(fetchAemContent).toHaveBeenCalledWith(AEM_LAYOUT_PATH.COMPLIMENTS);
    });
  });
});
