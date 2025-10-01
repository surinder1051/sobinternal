/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import SummerPage from "@/templates/summer";
// import SummerLandingPage, { generateMetadata } from "@/app/[locale]/(root)/summer/page";
import { fetchAemContent } from "@/services/aem";
import { webBaseUrl } from "@/utils/constant";
import SummerLandingPage, { generateMetadata } from "@/app/[locale]/(root)/summer/summer-inspiration/page";

// Mocks
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/templates/summer", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="summer-page" />),
}));

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<typeof fetchAemContent>;

describe("SummerLandingPage", () => {
  const mockAemData = {
    brandSlug: "Summer Fun",
    description: "Summer celebration guide",
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockFetchAemContent.mockResolvedValue(mockAemData);
  });

  describe("Component Rendering", () => {
    it("should render the SummerPage component", async () => {
      const Component = await SummerLandingPage();
      render(Component);

      expect(screen.getByTestId("summer-page")).toBeInTheDocument();
      expect(SummerPage).toHaveBeenCalledWith(
        { data: mockAemData },
        {}
      );
    });
  });

  describe("Metadata Generation", () => {
    it("should generate metadata with AEM data", async () => {
      const metadata = await generateMetadata();
      expect(metadata).toEqual({
        title: "Summer Fun",
        description: "Summer celebration guide",
        alternates: {
          canonical: `${webBaseUrl}/summer`,
        },
      });
    });

    it("should generate metadata with fallback values when AEM data is missing", async () => {
      mockFetchAemContent.mockResolvedValue({});
      const metadata = await generateMetadata();
      expect(metadata).toEqual({
        title: "Summer",
        description: "descriptoin",
        alternates: {
          canonical: `${webBaseUrl}/summer`,
        },
      });
    });

    it("should throw an error when fetchAemContent fails", async () => {
      mockFetchAemContent.mockRejectedValue(new Error("AEM error"));
      await expect(generateMetadata()).rejects.toThrow("AEM error");
    });
  });
});
