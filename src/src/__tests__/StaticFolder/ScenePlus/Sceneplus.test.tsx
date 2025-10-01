import React from "react";
import { render, screen } from "@testing-library/react";
import ScenePlus, {
  generateMetadata,
} from "@/app/[locale]/(root)/sceneplus/page";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH } from "@/utils/constant";
import { webBaseUrl } from "@/utils/constant";

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...props }: any) => (
    <div data-testid="box" {...props}>
      {children}
    </div>
  ),
}));

jest.mock("@/utils/constant", () => ({
  AEM_LAYOUT_PATH: {
    SCENE_PLUS: "sceneplus.model.json",
  },
  webBaseUrl: "https://sobeys.com",
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock("@/components/AEMBreadcrumb", () => ({
  __esModule: true,
  default: ({ breadcrumb, data }: any) => (
    <div data-testid="breadcrumb">{JSON.stringify({ breadcrumb, data })}</div>
  ),
}));

jest.mock("@/components/Common/PageContainer", () => ({
  __esModule: true,
  default: ({ layout, componentMap, props }: any) => (
    <div data-testid="page-container">{JSON.stringify({ layout, props })}</div>
  ),
}));

jest.mock("@/templates/sceneplus/_components/ScenePlusMap", () => ({
  __esModule: true,
  default: () => <div data-testid="sceneplus-map" />,
}));

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn().mockImplementation((data) => ({
    ItemsOrder: data.ItemsOrder,
    Items: data.Items,
  })),
}));

describe("ScenePlus Page Component", () => {
  const mockData = {
    brandSlug: "Test ScenePlus",
    description: "Test description",
    ItemsOrder: ["testComponent1", "testComponent2"],
    Items: {
      testComponent1: { prop1: "value1" },
      testComponent2: { prop2: "value2" },
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    (fetchAemContent as jest.Mock).mockResolvedValue(mockData);
  });

  it("should render without crashing", async () => {
    const Page = await ScenePlus();
    render(Page);
    expect(screen.getByTestId("box")).toBeInTheDocument();
  });

  it("should render breadcrumb with correct props", async () => {
    const Page = await ScenePlus();
    render(Page);
    const breadcrumb = screen.getByTestId("breadcrumb");
    expect(breadcrumb.textContent).toContain("Home");
    expect(breadcrumb.textContent).toContain("Scene plus");
  });

  it("should fetch data from correct AEM path", async () => {
    await ScenePlus();
    expect(fetchAemContent).toHaveBeenCalledWith(AEM_LAYOUT_PATH.SCENE_PLUS);
  });

  describe("generateMetadata", () => {
    it("should generate correct metadata with AEM data", async () => {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const { fetchAemContent } = require("@/services/aem");
      fetchAemContent.mockResolvedValue({
        brandSlug: "Sceneplus Page",
        description: "Sceneplus Page Description",
        alternates: {
          canonical: "/sceneplus",
        },
      });
      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Sceneplus Page",
        description: "Sceneplus Page Description",
        alternates: {
          canonical: `${webBaseUrl}/sceneplus`,
        },
      });
    });

    it("should use fallback values when AEM data is missing", async () => {
      (fetchAemContent as jest.Mock).mockResolvedValue(null);

      const metadata = await generateMetadata();

      expect(metadata).toEqual({
        title: "Sceneplus",
        description: "description",
        alternates: {
          canonical: `${webBaseUrl}/sceneplus`,
        },
      });
    });
  });
});
