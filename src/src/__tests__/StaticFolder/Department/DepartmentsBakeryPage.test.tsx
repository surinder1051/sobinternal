import { render, screen } from "@testing-library/react";
import * as PageModule from "@/app/[locale]/(root)/departments/bakery/page";
import { fetchAemContent } from "@/services/aem";

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/templates/bakery", () => (props: any) => (
  <div data-testid="bakery-template">{JSON.stringify(props.data)}</div>
));

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<
  typeof fetchAemContent
>;
jest.mock("@/utils/constant", () => ({
  AEM_LAYOUT_PATH: {
    BAKE_SHOP: "/content/empire/sobeys/en/bake-shop.model.json",
  },
  webBaseUrl: "https://sobeys.com",
}));

describe("Bakery Page", () => {
  const mockAemData = {
    brandSlug: "Delicious Baked Goods",
    description: "Freshly baked every day!",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Page Component", () => {
    it("fetches AEM data and renders the Bakery template", async () => {
      mockFetchAemContent.mockResolvedValue(mockAemData);

      const PageComponent = await PageModule.default();

      render(PageComponent);

      expect(mockFetchAemContent).toHaveBeenCalledWith(
        "/content/empire/sobeys/en/bake-shop.model.json"
      );
      expect(screen.getByTestId("bakery-template")).toBeInTheDocument();
      expect(screen.getByTestId("bakery-template")).toHaveTextContent(
        "Delicious Baked Goods"
      );
    });
  });

  describe("generateMetadata", () => {
    it("returns metadata from AEM content", async () => {
      mockFetchAemContent.mockResolvedValue(mockAemData);

      const metadata = await PageModule.generateMetadata();

      expect(mockFetchAemContent).toHaveBeenCalledWith(
        "/content/empire/sobeys/en/bake-shop.model.json"
      );
      expect(metadata).toEqual({
        title: "Delicious Baked Goods",
        description: "Freshly baked every day!",
        alternates: {
          canonical: `https://sobeys.com/departments/bakery`,
        },
      });
    });

    it("returns fallback metadata when AEM content is missing", async () => {
      mockFetchAemContent.mockResolvedValue({
        title: null,
        description: null,
      });

      const metadata = await PageModule.generateMetadata();

      expect(metadata).toEqual({
        title: "Bake Shop",
        description: "description",
         alternates: {
          canonical: `https://sobeys.com/departments/bakery`,
        },
      });
    });
  });
});
