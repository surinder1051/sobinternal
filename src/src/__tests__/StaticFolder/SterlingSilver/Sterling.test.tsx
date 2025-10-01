/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import SterlingSilver, { generateMetadata } from "@/app/[locale]/(root)/sterling-silver/page";
import { fetchAemContent } from "@/services/aem";
import { webBaseUrl } from "@/utils/constant";
import PageContainer from "@/components/Common/PageContainer";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";

// Mocks
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/components/Common/PageContainer", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="page-container" />),
}));

jest.mock("@/components/AEMBreadcrumb", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="breadcrumb" />),
}));

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<typeof fetchAemContent>;

describe("SterlingSilver Page", () => {
  const mockAemData = {
    brandSlug: "Sterling Silver Brand",
    description: "Sterling Silver Description",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Metadata Generation", () => {
    it("should generate metadata from AEM data", async () => {
      mockFetchAemContent.mockResolvedValueOnce(mockAemData);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Sterling Silver Brand",
        description: "Sterling Silver Description",
        alternates: {
          canonical: `${webBaseUrl}/sterling-silver`,
        },
      });
    });

    it("should use fallback metadata when AEM data is missing", async () => {
      mockFetchAemContent.mockResolvedValueOnce({});

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Sterling Silver",
        description: "descriptoin",
        alternates: {
          canonical: `${webBaseUrl}/sterling-silver`,
        },
      });
    });

    it("should throw an error if AEM fetch fails", async () => {
      mockFetchAemContent.mockRejectedValueOnce(new Error("Fetch failed"));

      await expect(generateMetadata()).rejects.toThrow("Fetch failed");
    });
  });

  describe("Component Rendering", () => {
    it("should render AEMBreadcrumb and PageContainer components", async () => {
        mockFetchAemContent.mockResolvedValueOnce({});
      
        const Component = await SterlingSilver(); // Await the component
        render(Component);
      
        expect(await screen.findByTestId("breadcrumb")).toBeInTheDocument();
        expect(await screen.findByTestId("page-container")).toBeInTheDocument();
      });
      
  });
});
