import React from "react";
import { render, screen } from "@testing-library/react";
import CommunityActionFund, {
  generateMetadata,
} from "../../../app/[locale]/(root)/about-us/sobeys-community-involvement/page";
// @/app/(root)/about-us/community-involvement/apply-for-support/page
import { fetchAemContent } from "@/services/aem";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";

// Mock dependencies
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(),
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

jest.mock(
  "@/templates/communityActionFund/_components/CommunityFundMap",
  () => ({
    __esModule: true,
    default: jest.fn(),
  })
);

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: jest.fn(({ children }) => <div data-testid="box">{children}</div>),
}));

jest.mock("@/utils/constant", () => ({
  AEM_LAYOUT_PATH: {
    COMMUNITY_ACTION_FUND: "/mock/community-action-fund-path",
  },
  webBaseUrl: "https://mock-base-url.com",
}));

describe("CommunityActionFund Page", () => {
  const mockAemData = {
    id: "page-0bfc2cd6f0",
    title: "Community Action Fund",
    brandSlug: "Safeway Canada Homepage | Safeway",
    description: "Test description",
    ":items": {
      root: {
        ":items": {
          sectionheadinglink: {
            heading: "General Guidelines and Eligibility Criteria",
            description: "<ul><li>Test item</li></ul>",
            ":type": "empire-shared/components/sectionheadinglink",
          },
        },
        ":itemsOrder": ["sectionheadinglink"],
      },
    },
    ":itemsOrder": ["root"],
    dataLayer: {
      "page-0bfc2cd6f0": {
        "@type": "empire-safeway/components/page",
        "dc:title": "Community Action Fund",
      },
    },
  };

  const mockDestructuredData = {
    ItemsOrder: ["sectionheadinglink"],
    Items: {
      sectionheadinglink: {
        heading: "General Guidelines and Eligibility Criteria",
        description: "<ul><li>Test item</li></ul>",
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
        title: "Safeway Canada Homepage | Safeway",
        description: "Test description",
        alternates: {
          canonical:
            "https://mock-base-url.com/about-us/sobeys-community-involvement",
        },
      });
    });

    // it("should use fallback values when AEM data is missing", async () => {
    //   (fetchAemContent as jest.Mock).mockResolvedValue({});

    //   const metadata = await generateMetadata();

    //   expect(metadata).toEqual({
    //     title: "Sobeys Community Involvement",
    //     description: "descriptoin",
    //     alternates: {
    //       canonical:
    //         "https://mock-base-url.com/about-us/sobeys-community-involvement",
    //     },
    //   });
    // });


    it('should use fallback values when AEM data is missing', async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue({});
    
      const metadata = await generateMetadata();
    
      expect(metadata).toEqual({
        title: "Sobeys Community Involvement",
        description: "Sobeys Community Involvement Description", 
        alternates: {
          canonical: "https://mock-base-url.com/about-us/sobeys-community-involvement",
        },
      });
    });
    


    it("should render all main components", async () => {
      render(await CommunityActionFund());

      expect(screen.getByTestId("box")).toBeInTheDocument();
      expect(screen.getByTestId("site-container")).toBeInTheDocument();
      expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();
      expect(screen.getByTestId("page-container")).toBeInTheDocument();
    });

    it("should fetch AEM content with correct path", async () => {
      await CommunityActionFund();
      expect(fetchAemContent).toHaveBeenCalledWith(
        "/mock/community-action-fund-path"
      );
    });

    it("should destructure AEM layout correctly", async () => {
      await CommunityActionFund();
      expect(DestructureAEMLayout).toHaveBeenCalledWith(mockAemData);
    });

    it("should handle empty AEM response gracefully", async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue({});
      (DestructureAEMLayout as jest.Mock).mockReturnValue({
        ItemsOrder: [],
        Items: {},
      });

      render(await CommunityActionFund());

      expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();
      expect(screen.getByTestId("page-container")).toBeInTheDocument();
    });
  });
});
