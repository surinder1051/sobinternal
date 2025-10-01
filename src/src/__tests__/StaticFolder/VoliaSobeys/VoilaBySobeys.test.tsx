import React from "react";
import { render, screen } from "@testing-library/react";
import VerifiedPrices from "@/app/[locale]/(root)/voila-by-sobeys/page";
import { fetchAemContent } from "@/services/aem";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import { AEM_LAYOUT_PATH } from "@/utils/constant";
// Mocks
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(),
}));

jest.mock("@/components/AEMBreadcrumb", () => ({
  __esModule: true,
  default: ({ breadcrumb }: any) => (
    <div data-testid="breadcrumb">{breadcrumb[1].text}</div>
  ),
}));

jest.mock("@/components/Common/PageContainer", () => ({
  __esModule: true,
  default: ({ layout, componentMap, props }: any) => (
    <div data-testid="page-container">
      Layout Keys: {layout.join(", ")}
      Props Keys: {Object.keys(props).join(", ")}
    </div>
  ),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children }: any) => <div>{children}</div>,
}));
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => <div>{children}</div>,
}));
describe("VerifiedPrices Page", () => {
  const mockAemData = {
    brandSlug: "voila-by-sobeys",
    description: "Grocery delivery",
  };

  const mockItems = {
    text: { content: "Sample text" },
    banner: { image: "/banner.jpg" },
  };

  const mockItemsOrder = ["text", "banner"];

  beforeEach(() => {
    (fetchAemContent as jest.Mock).mockResolvedValue(mockAemData);
    (DestructureAEMLayout as jest.Mock).mockReturnValue({
      Items: mockItems,
      ItemsOrder: mockItemsOrder,
    });
  });

  it("renders breadcrumb and page layout correctly", async () => {
    const { findByTestId } = render(await VerifiedPrices());

    expect(await findByTestId("breadcrumb")).toHaveTextContent(
      "Voila by Sobeys Grocery Delivery"
    );

    const container = await findByTestId("page-container");
    expect(container).toHaveTextContent("Layout Keys: text, banner");
    expect(container).toHaveTextContent("Props Keys: text, banner");
  });

    it("calls fetchAemContent with the correct layout path", async () => {
      await VerifiedPrices();
      expect(fetchAemContent).toHaveBeenCalledWith(
        AEM_LAYOUT_PATH.VOILA_SOBEYS_DELIVERY
      );
    });
});