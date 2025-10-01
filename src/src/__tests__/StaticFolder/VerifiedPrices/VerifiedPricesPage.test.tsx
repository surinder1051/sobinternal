/**
 * @jest-environment jsdom
 */
import React from "react";
import { render } from "@testing-library/react";
import VerifiedPrices, {
  generateMetadata,
} from "@/app/[locale]/(root)/verified-prices/page";
import { fetchAemContent } from "@/services/aem";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(),
}));

jest.mock("@/utils/constant", () => ({
  AEM_LAYOUT_PATH: {
    VERIFIED_PRICES: "/verified-prices.model.json",
  },
  webBaseUrl: "https://sobeys.com",
}));

jest.mock("@/components/AEMBreadcrumb", () => () => (
  <div data-testid="breadcrumb" />
));
jest.mock("@/components/Common/PageContainer", () => ({
  __esModule: true,
  default: ({ layout, props }: any) => (
    <div data-testid="page-container">{JSON.stringify({ layout, props })}</div>
  ),
}));

describe("VerifiedPrices Page", () => {
  const mockData = {
    brandSlug: "Weekly Deals Inside - Verified Prices | Sobeys Inc.",
    description: "Find verified prices at Sobeys Inc.",
  };

  const mockItems = {
    banner: { heading: "Mock Banner" },
  };

  const mockItemsOrder = ["banner"];

  beforeEach(() => {
    (fetchAemContent as jest.Mock).mockResolvedValue(mockData);
    (DestructureAEMLayout as jest.Mock).mockReturnValue({
      ItemsOrder: mockItemsOrder,
      Items: mockItems,
    });
  });

  it("should render the VerifiedPrices page with layout and breadcrumb", async () => {
    const { findByTestId } = render(await VerifiedPrices());

    const breadcrumb = await findByTestId("breadcrumb");
    const container = await findByTestId("page-container");

    expect(breadcrumb).toBeInTheDocument();
    expect(container).toBeInTheDocument();

    expect(container.textContent).toContain("Mock Banner");
    expect(fetchAemContent).toHaveBeenCalledWith("/verified-prices.model.json");
  });

  it("generateMetadata returns expected metadata", async () => {
    const metadata = await generateMetadata();

    expect(metadata).toEqual({
      title: "Weekly Deals Inside - Verified Prices | Sobeys Inc.",
      description: "Find verified prices at Sobeys Inc.",
      alternates: {
        canonical: "https://sobeys.com/verified-prices",
      },
    });
  });

  it("generateMetadata falls back to defaults if AEM content is missing", async () => {
    (fetchAemContent as jest.Mock).mockResolvedValueOnce(null);

    const metadata = await generateMetadata();

    expect(metadata).toEqual({
      title: "Verified Prices",
      description: "Description",
      alternates: {
        canonical: "https://sobeys.com/verified-prices",
      },
    });
  });
});
