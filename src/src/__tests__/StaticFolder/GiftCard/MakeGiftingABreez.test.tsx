import React from "react";
import { act, render, screen } from "@testing-library/react";
import GiftCardOccassion, {
  generateMetadata,
} from "@/app/[locale]/(root)/gift-cards-every-occasion/make-gifting-a-breeze/page";
import { fetchAemContent } from "@/services/aem";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";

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
  Box: ({ children, "data-testid": testId }: any) => (
    <div data-testid={testId || "box"}>{children}</div>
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

jest.mock("@/templates/giftCardBreeze/_components/GiftCardBreezeMap", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="gift-card-map" />),
}));

describe("Make Gifting a Breeze Page", () => {
  const mockAemData = {
    brandSlug: "Make Gifting a Breeze",
    description: "Easy gift card solutions",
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
        title: "Make Gifting a Breeze",
        description: "Easy gift card solutions",
        alternates: {
          canonical: `${webBaseUrl}/gift-cards-every-occasion/make-gifting-a-breeze`,
        },
      });
    });

    it("should use fallback values when AEM data is missing", async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue(null);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Make gifting a breeze",
        description: "description",
        alternates: {
          canonical: `${webBaseUrl}/gift-cards-every-occasion/make-gifting-a-breeze`,
        },
      });
    });
  });

  describe("Component Rendering", () => {
    it("should render all main components", async () => {
      render(await GiftCardOccassion());

      const boxes = screen.getAllByTestId("box");
      expect(boxes.length).toBe(2);

      expect(screen.getByTestId("site-container")).toBeInTheDocument();
      expect(screen.getByTestId("row")).toBeInTheDocument();
      expect(screen.getByTestId("columns")).toBeInTheDocument();
      expect(screen.getByTestId("breadcrumb")).toBeInTheDocument();
      expect(screen.getByTestId("page-container")).toBeInTheDocument();
    });
  });

  describe("Data Handling", () => {
    it("should fetch AEM content for make gifting a breeze page", async () => {
      render(await GiftCardOccassion());

      expect(fetchAemContent).toHaveBeenCalledWith(
        AEM_LAYOUT_PATH.MAKE_GIFTING_A_BREEZE
      );
    });
  });
});
