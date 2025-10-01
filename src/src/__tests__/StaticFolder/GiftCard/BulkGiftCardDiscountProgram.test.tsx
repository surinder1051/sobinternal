import React from "react";
import { render, screen } from "@testing-library/react";
import GiftCardOccassion, {
  generateMetadata,
} from "@/app/[locale]/(root)/gift-cards-every-occasion/make-gifting-a-breeze/bulk-gift-card-discount-program/page";
import { fetchAemContent } from "@/services/aem";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import { act } from "@testing-library/react";
// Mock dependencies
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(),
}));

jest.mock("@/components/AEMBreadcrumb", () => ({
  __esModule: true,
  default: jest.fn(({ breadcrumb }) => (
    <div data-testid="breadcrumb">
      {breadcrumb.map((item: any) => (
        <span key={item.text}>{item.text}</span>
      ))}
    </div>
  )),
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock("@/components/Common/PageContainer", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="page-container" />),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="box">{children}</div>
  ),
}));

jest.mock("@dxp-feed/ui/Row", () => ({
  Row: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="row">{children}</div>
  ),
}));

jest.mock("@dxp-feed/ui/Columns", () => ({
  Columns: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="columns">{children}</div>
  ),
}));

jest.mock("@/templates/giftCardBulk/_components/BulkGiftCardMap", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="bulk-gift-card-map" />),
}));

describe("Bulk Gift Card Program Page", () => {
  const mockAemData = {
    brandSlug: "Bulk Gift Card Program",
    description: "Discount program for bulk gift cards",
    ":items": {
      root: {
        ":itemsOrder": ["hero", "content"],
        ":items": {
          hero: { ":type": "components/hero" },
          content: { ":type": "components/content" },
        },
      },
    },
  };

  const mockDestructuredData = {
    ItemsOrder: ["hero", "content"],
    Items: {
      hero: { ":type": "components/hero" },
      content: { ":type": "components/content" },
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (fetchAemContent as jest.Mock).mockResolvedValue(mockAemData);
    (DestructureAEMLayout as jest.Mock).mockReturnValue(mockDestructuredData);
  });

  describe("generateMetadata", () => {
    it("should generate correct metadata with AEM data", async () => {
      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Bulk Gift Card Program",
        description: "Discount program for bulk gift cards",
        alternates: {
          canonical: `${webBaseUrl}/gift-cards-every-occasion/make-gifting-a-breeze/bulk-gift-card-discount-program`,
        },
      });
    });

    it("should use fallback values when AEM data is missing", async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue(null);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Bulk Gift Catd",
        description: "description",
        alternates: {
          canonical: `${webBaseUrl}/gift-cards-every-occasion/make-gifting-a-breeze/bulk-gift-card-discount-program`,
        },
      });
    });
  });

  describe("Component Rendering", () => {
    it("should render all main components with correct structure", async () => {
      render(await GiftCardOccassion());

      expect(screen.getAllByTestId("box").length).toBe(2);
      expect(screen.getByTestId("site-container")).toBeInTheDocument();
      expect(screen.getByTestId("row")).toBeInTheDocument();
      expect(screen.getByTestId("columns")).toBeInTheDocument();
      expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
      expect(screen.getByTestId("page-container")).toBeInTheDocument();
    });

    it("should render breadcrumb with correct items", async () => {
      render(await GiftCardOccassion());

      expect(screen.getByText("Home")).toBeInTheDocument();
      expect(screen.getByText("Gift Card")).toBeInTheDocument();
    });
  });

  describe("Data Handling", () => {
    it("should fetch AEM content for bulk gift card program", async () => {
      render(await GiftCardOccassion());

      expect(fetchAemContent).toHaveBeenCalledWith(
        AEM_LAYOUT_PATH.BULK_GIFT_CARD_PROGRAM
      );
      expect(DestructureAEMLayout).toHaveBeenCalledWith(mockAemData);
    });
  });

});
