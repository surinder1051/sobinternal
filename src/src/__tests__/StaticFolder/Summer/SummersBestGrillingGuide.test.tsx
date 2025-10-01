/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import SeasonalLandingPage, { generateMetadata } from "@/app/[locale]/(root)/summer/summers-best-grilling-guide/page";
import { fetchAemContent } from "@/services/aem";
import { webBaseUrl } from "@/utils/constant";
import GrillingGuide from "@/templates/grilling-guide";

// Mocks
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/templates/grilling-guide", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="grilling-guide" />),
}));

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<typeof fetchAemContent>;

describe("SeasonalLandingPage", () => {
  const mockAemData = {
    brandSlug: "Summer Grilling Guide",
    description: "Your guide to the best summer grilling recipes",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Metadata Generation", () => {
    it("should generate metadata from AEM data", async () => {
      mockFetchAemContent.mockResolvedValueOnce(mockAemData);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Summer Grilling Guide",
        description: "Your guide to the best summer grilling recipes",
        alternates: {
          canonical: `${webBaseUrl}/summer/summers-best-grilling-guide`,
        },
      });
    });

    it("should use fallback metadata when AEM data is missing", async () => {
      mockFetchAemContent.mockResolvedValueOnce({});

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Grilling Guide",
        description: "descriptoin",
        alternates: {
          canonical: `${webBaseUrl}/summer/summers-best-grilling-guide`,
        },
      });
    });

    it("should throw an error when fetch fails", async () => {
      mockFetchAemContent.mockRejectedValueOnce(new Error("Fetch failed"));

      await expect(generateMetadata()).rejects.toThrow("Fetch failed");
    });
  });

  describe("Component Rendering", () => {
    it("should render GrillingGuide component", () => {
      render(<SeasonalLandingPage />);
      expect(screen.getByTestId("grilling-guide")).toBeInTheDocument();
    });
  });
});
