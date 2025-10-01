/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import BakeryPage, { generateMetadata } from "@/app/[locale]/(root)/departments/bakery/page";
import { fetchAemContent } from "@/services/aem";
import { webBaseUrl } from "@/utils/constant";
import Bakery from "@/templates/bakery";

// Mocks
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/templates/bakery", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="bakery-component" />),
}));

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<typeof fetchAemContent>;

describe("BakeryPage", () => {
  const mockAemData = {
    brandSlug: "Delicious Bake Shop",
    description: "All about freshly baked goods",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Metadata Generation", () => {
    it("should generate metadata using AEM data", async () => {
      mockFetchAemContent.mockResolvedValueOnce(mockAemData);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Delicious Bake Shop",
        description: "All about freshly baked goods",
        alternates: {
          canonical: `${webBaseUrl}/departments/bakery`,
        },
      });
    });

    it("should return default metadata when AEM data is missing", async () => {
      mockFetchAemContent.mockResolvedValueOnce({});

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Bake Shop",
        description: "description",
        alternates: {
          canonical: `${webBaseUrl}/departments/bakery`,
        },
      });
    });

    it("should throw an error if AEM fetch fails", async () => {
      mockFetchAemContent.mockRejectedValueOnce(new Error("Fetch failed"));

      await expect(generateMetadata()).rejects.toThrow("Fetch failed");
    });
  });

  describe("Component Rendering", () => {
    it("should render Bakery component with fetched data", async () => {
      mockFetchAemContent.mockResolvedValueOnce(mockAemData);

      const { findByTestId } = render(await BakeryPage());

      expect(await findByTestId("bakery-component")).toBeInTheDocument();

      expect(Bakery).toHaveBeenCalledWith(
        { data: mockAemData },
        expect.anything()
      );
    });
  });
});
