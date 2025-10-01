import React from "react";
import { render, screen } from "@testing-library/react";
import FoodRescuePage, {
  generateMetadata,
} from "@/app/[locale]/(root)/foodrescue/page";
import FoodRescue from "@/templates/foodrescue";
import { fetchAemContent } from "@/services/aem";
import { webBaseUrl } from "@/utils/constant";

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/templates/foodrescue", () =>
  jest.fn(() => (
    <div data-testid="foodrescue-template">FoodRescue Component</div>
  ))
);

describe("FoodRescue Page", () => {
  const mockAemData = {
    brandSlug: "Food Rescue Program",
    description: "Learn about our food rescue initiative",
    ":items": {},
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("generateMetadata", () => {
    it("should generate correct metadata with AEM data", async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue(mockAemData);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Food Rescue Program",
        description: "Learn about our food rescue initiative",
        alternates: {
          canonical: `${webBaseUrl}/foodrescue`,
        },
      });
    });

    it("should use fallback values when AEM data is missing", async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue(null);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Food rescue",
        description: "description",
        alternates: {
          canonical: `${webBaseUrl}/foodrescue`,
        },
      });
    });
  });

  describe("FoodRescuePage Component", () => {
    it("should render the FoodRescue template", () => {
      render(<FoodRescuePage />);

      expect(screen.getByTestId("foodrescue-template")).toBeInTheDocument();
      expect(FoodRescue).toHaveBeenCalled();
    });

    it("should not fetch AEM data in component", () => {
      render(<FoodRescuePage />);

      expect(fetchAemContent).not.toHaveBeenCalled();
    });
  });
});
