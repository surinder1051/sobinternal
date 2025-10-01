import React from "react";
import { render, screen } from "@testing-library/react";
import FlyerGridCard from "@/templates/flyer/_components/FlyerGridCard";

jest.mock("@/components/OfferCard", () => ({ item }: any) => (
  <div data-testid="offer-card">{item.objectID}</div>
));

jest.mock("@/helpers/gpt", () => ({ id, className }: any) => (
  <div data-testid="ad-slot" className={className}>
    AdSlot - {id}
  </div>
));

jest.mock("@/utils/hooks/useAlgoliaViewAnalyticsEvent", () => ({
  useAlgoliaViewAnalyticsEvent: () => React.createRef(),
}));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(() => "flyer"),
  useState: React.useState,
  useEffect: React.useEffect,
  useCallback: React.useCallback,
}));

jest.mock("@/utils/hooks/useMediaQuery", () => () => 1440); // Will return 5 columns
jest.mock("@/utils/hooks/useGoogleAdsReload", () => jest.fn());

jest.mock("@/utils/adsTempConstant", () => ({
  adsScript: {
    flyer: {
      leaderboardBottom_A: { id: "ad-123" },
    },
  },
}));

describe("FlyerGridCard", () => {
  const mockItems = Array.from({ length: 15 }, (_, i) => ({
    objectID: `item-${i + 1}`,
  }));

  it("renders OfferCard for each flyer item", () => {
    render(<FlyerGridCard flyerItems={mockItems} />);
    const cards = screen.getAllByTestId("offer-card");
    expect(cards).toHaveLength(mockItems.length);
  });

  it("shows AdSlot after every 15 items on search page when columns = 5", () => {
    render(<FlyerGridCard flyerItems={mockItems} isSearchPage={true} />);
    // columns = 5 → show ad after every 15 items
    const adSlots = screen.getAllByTestId("ad-slot");
    expect(adSlots.length).toBe(1); // 15 items → 1 ad at index 14
    expect(adSlots[0]).toHaveClass("col-span-5");
    expect(adSlots[0]).toHaveTextContent("AdSlot - ad-123");
  });

  it("does not show AdSlot if isSearchPage is false", () => {
    render(<FlyerGridCard flyerItems={mockItems} isSearchPage={false} />);
    expect(screen.queryByTestId("ad-slot")).not.toBeInTheDocument();
  });

  // it("falls back to default grid class if gridClass not provided", () => {
  //   render(<FlyerGridCard flyerItems={mockItems} />);
  //   const container = screen.getByTestId("offer-card").parentElement;
  //   expect(container?.className).toContain("grid-cols-1");
  // });

  // it("uses custom gridClass if provided", () => {
  //   render(<FlyerGridCard flyerItems={mockItems} gridClass="custom-grid" />);
  //   const container = screen.getByTestId("offer-card").parentElement;
  //   expect(container?.className).toContain("custom-grid");
  // });
});
