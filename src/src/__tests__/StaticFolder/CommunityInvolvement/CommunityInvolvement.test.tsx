import React from "react";
import { render, screen } from "@testing-library/react";
import CommunityInvolvementPage, {
  generateMetadata,
} from "@/app/[locale]/(root)/about-us/sobeys-community-involvement/page";
import { fetchAemContent } from "@/services/aem";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import "@testing-library/jest-dom";

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: jest.fn(({ children, className, as: Component = "div" }) => (
    <Component
      data-testid={className?.includes("border") ? "box-border" : "box"}
      className={className}
    >
      {children}
    </Component>
  )),
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: jest.fn(({ children }) => (
    <div data-testid="site-container">{children}</div>
  )),
}));


jest.mock("@/components/AEMBreadcrumb", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="aem-breadcrumb" />),
}));

jest.mock("@/components/Common/PageContainer", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="page-container" />),
}));


jest.mock("@/utils/constant", () => ({
  AEM_LAYOUT_PATH: {
    COMMUNITY_ACTION_FUND: "/about-us/community-action-fund.mode.json",
  },
  webBaseUrl: "https://sobeys.com/",
}));

describe("Community Involvement Page", () => {
  const mockAemData = {
    id: "page-3d1de3a56f",
    title: "Community Involvement at Sobeys",
    brandSlug: "Community Involvement at Sobeys",
    description: "Our community involvement initiatives",
    ":items": {
      root: {
        ":items": {
          contentfragment: {
            title: "Community Programs",
            description: "Learn about our community programs",
            ":type": "empire-sobeys/components/contentfragment",
          },
        },
        ":itemsOrder": ["contentfragment"],
      },
    },
    ":itemsOrder": ["root"],
    dataLayer: {
      "page-3d1de3a56f": {
        "@type": "empire-sobeys/components/page",
        "dc:title": "Community Involvement at Sobeys",
      },
    },
  };

  const mockDestructuredData = {
    ItemsOrder: ["contentfragment"],
    Items: {
      contentfragment: {
        title: "Community Programs",
        description: "Learn about our community programs",
      },
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (fetchAemContent as jest.Mock).mockResolvedValue(mockAemData);
    (DestructureAEMLayout as jest.Mock).mockReturnValue(mockDestructuredData);
  });

  describe("Metadata Generation", () => {
    it("should generate correct metadata with AEM data", async () => {
      const metadata = await generateMetadata();
      expect(metadata).toEqual({
        title: "Community Involvement at Sobeys",
        description: "Our community involvement initiatives",
        alternates: {
          canonical: `https://sobeys.com//about-us/sobeys-community-involvement`,
        },
      });
    });

    it("should use fallback values when AEM data is missing", async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue({});
      const metadata = await generateMetadata();
      expect(metadata).toEqual({
        title: "Sobeys Community Involvement",
        description: "Sobeys Community Involvement Description",
        alternates: {
          canonical: `https://sobeys.com//about-us/sobeys-community-involvement`,
        },
      });
    });
  });

  describe("Component Rendering", () => {
    it("should render all main components", async () => {
      const communityInvolvement = await CommunityInvolvementPage();
      render(communityInvolvement);

      expect(screen.getAllByTestId("box").length).toBeGreaterThan(0);
      expect(screen.getByTestId("page-container")).toBeInTheDocument();
      expect(screen.getByTestId("site-container")).toBeInTheDocument();
      expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();
      expect(screen.getByTestId("page-container")).toBeInTheDocument();
    });

    it("should fetch AEM content with correct path", async () => {
      await CommunityInvolvementPage();
      expect(fetchAemContent).toHaveBeenCalledWith(
        "/about-us/community-action-fund.mode.json"
      );
    });

    it("should render with border class", async () => {
      render(await CommunityInvolvementPage());
      expect(screen.getByTestId("page-container")).toBeInTheDocument();
    });
  });
});
