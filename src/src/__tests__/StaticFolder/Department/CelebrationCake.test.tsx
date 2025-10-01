/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import CelebrationCakes, { generateMetadata } from "@/app/[locale]/(root)/departments/bakery/celebration-cakes/page";
import { fetchAemContent } from "@/services/aem";
import { webBaseUrl } from "@/utils/constant";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import PageContainer from "@/components/Common/PageContainer";

// Mocks
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(() => ({
    ItemsOrder: ["component-1"],
    Items: { "component-1": { title: "Mock Component" } },
  })),
}));

jest.mock("@/components/AEMBreadcrumb", () => ({
  __esModule: true,
  default: jest.fn(() => <nav data-testid="breadcrumb" />),
}));

jest.mock("@/components/Common/PageContainer", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="page-container" />),
}));

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<typeof fetchAemContent>;

describe("CelebrationCakes Page", () => {
  const mockAemData = {
    brandSlug: "Bakery Celebration",
    description: "Delicious celebration cakes for all occasions",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Metadata Generation", () => {
    it("should generate metadata using fetched AEM data", async () => {
      mockFetchAemContent.mockResolvedValueOnce(mockAemData);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Bakery Celebration",
        description: "Delicious celebration cakes for all occasions",
        alternates: {
          canonical: `${webBaseUrl}/departments/bakery/celebration-cakes`,
        },
      });
    });

    it("should fallback to default metadata when data is missing", async () => {
      mockFetchAemContent.mockResolvedValueOnce({});

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Celebration Cake",
        description: "Description",
        alternates: {
          canonical: `${webBaseUrl}/departments/bakery/celebration-cakes`,
        },
      });
    });

    it("should throw an error if metadata fetch fails", async () => {
      mockFetchAemContent.mockRejectedValueOnce(new Error("Fetch failed"));

      await expect(generateMetadata()).rejects.toThrow("Fetch failed");
    });
  });

  describe("Component Rendering", () => {
    it("should render breadcrumb and page container correctly", async () => {
      mockFetchAemContent.mockResolvedValue({});

      const { findByTestId } = render(await CelebrationCakes());

      expect(await findByTestId("breadcrumb")).toBeInTheDocument();
      expect(await findByTestId("page-container")).toBeInTheDocument();

      expect(AEMBreadcrumb).toHaveBeenCalledWith(
        expect.objectContaining({
          breadcrumb: [
            { text: "Home", href: "/" },
            { text: "Bakery", href: null },
          ],
          data: {},
        }),
        expect.anything()
      );

      expect(PageContainer).toHaveBeenCalledWith(
        expect.objectContaining({
          componentMap: expect.anything(),
          layout: ["component-1"],
          props: { "component-1": { title: "Mock Component" } },
        }),
        expect.anything()
      );
    });
  });
});
