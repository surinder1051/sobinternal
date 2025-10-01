import React from "react";
import { render, screen } from "@testing-library/react";
import GiftCardOccassion from "@/app/[locale]/(root)/gift-cards-every-occasion/page";
import { fetchAemContent } from "@/services/aem";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";

jest.mock('@/services/aem', () => ({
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

describe("GiftCardOccassion Page", () => {
  const mockAemData = {
    brandSlug: "Gift Cards for Every Occasion",
    description: "Find the perfect gift card",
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

  describe('Component Rendering', () => {
    it('should render all main components', async () => {
        render(await GiftCardOccassion());
        
        const boxes = screen.getAllByTestId('box');
        expect(boxes.length).toBe(2);
        
        expect(screen.getByTestId('site-container')).toBeInTheDocument();
        expect(screen.getByTestId('row')).toBeInTheDocument();
        expect(screen.getByTestId('columns')).toBeInTheDocument();
        expect(screen.getByTestId('breadcrumb')).toBeInTheDocument();
        expect(screen.getByTestId('page-container')).toBeInTheDocument();
      });

    it('should render breadcrumb with correct items', async () => {
      render(await GiftCardOccassion());

      // Use getAllByTestId since there are multiple boxes
      const boxes = screen.getAllByTestId("box");
      expect(boxes.length).toBe(2); // Verify expected number of boxes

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
    it("should fetch AEM content for gift cards page", async () => {
      render(await GiftCardOccassion());

      expect(fetchAemContent).toHaveBeenCalledWith(
        AEM_LAYOUT_PATH.GIFT_CARD_EVERY_OCCASSION
      );
    });
  });
});
