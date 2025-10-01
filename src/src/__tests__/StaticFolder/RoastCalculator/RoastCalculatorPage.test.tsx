/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import RoastCalculatorPage, { generateMetadata } from "@/app/[locale]/(root)/roast-calculator/page";
import { fetchAemContent } from "@/services/aem";
import RoastCalculator from "@/templates/roastCalculator/RoastCalculator";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { webBaseUrl } from "@/utils/constant";

// Mock dependencies
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/templates/roastCalculator/RoastCalculator", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="roast-calculator" />),
}));

jest.mock("@/components/AEMBreadcrumb", () => ({
  __esModule: true,
  default: jest.fn(() => <nav data-testid="breadcrumb" />),
}));

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<typeof fetchAemContent>;

describe("RoastCalculatorPage", () => {
  const mockLayoutData = {
    brandSlug: "Roast Master",
    description: "The perfect roast every time",
  };

  const mockRoastData = {
    calories: "350",
    cookTime: "2 hours",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Metadata Generation", () => {
    it("should generate metadata with data from AEM", async () => {
      mockFetchAemContent.mockResolvedValueOnce(mockLayoutData);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Roast Master",
        description: "The perfect roast every time",
        alternates: {
          canonical: `${webBaseUrl}/roast-calculator`,
        },
      });
    });

    it("should fallback to default metadata when AEM data is missing", async () => {
      mockFetchAemContent.mockResolvedValueOnce({});

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Roast Calculator",
        description: "description",
        alternates: {
          canonical: `${webBaseUrl}/roast-calculator`,
        },
      });
    });

    it("should throw an error if AEM fetch fails", async () => {
      mockFetchAemContent.mockRejectedValueOnce(new Error("Fetch failed"));

      await expect(generateMetadata()).rejects.toThrow("Fetch failed");
    });
  });

  describe("Component Rendering", () => {
    it("should render breadcrumb and RoastCalculator", async () => {
      // Mock two fetches: one for layout, one for roast data
      mockFetchAemContent
        .mockResolvedValueOnce(mockLayoutData)  // Layout
        .mockResolvedValueOnce(mockRoastData); // Roast data

      const { findByTestId } = render(await RoastCalculatorPage());

      expect(await findByTestId("breadcrumb")).toBeInTheDocument();
      expect(await findByTestId("roast-calculator")).toBeInTheDocument();

      expect(AEMBreadcrumb).toHaveBeenCalledWith(
        expect.objectContaining({
          breadcrumb: [
            { text: "Home", href: "/" },
            { text: "Roast Calculator", href: null },
          ],
          data: mockLayoutData,
        }),
        expect.anything()
      );

      expect(RoastCalculator).toHaveBeenCalledWith(
        expect.objectContaining({
          roastData: mockRoastData,
          roastLayout: mockLayoutData,
        }),
        expect.anything()
      );
    });
  });
});
