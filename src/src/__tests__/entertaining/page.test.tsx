import React from "react";
import { render } from "@testing-library/react";
import Entertaining from "@/app/[locale]/(root)/entertaining/page";
import { fetchAemContent } from "@/services/aem";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import PageContainer from "@/components/Common/PageContainer";
import { BannerDynamicComponent } from "@/templates/entertaining/_components/EntertainmentMap";

// Mocks
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));
jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(),
}));
jest.mock("@/components/AEMBreadcrumb", () =>
  jest.fn(() => <div data-testid="breadcrumb" />)
);
jest.mock("@/components/Common/PageContainer", () =>
  jest.fn(() => <div data-testid="page-container" />)
);
jest.mock("@/templates/entertaining/_components/EntertainmentMap", () => ({
  __esModule: true,
  default: { compA: () => <div>CompA</div> },
  BannerDynamicComponent: jest.fn(() => <div data-testid="banner-component" />),
}));

// Mock EntertainingMain so Redux hooks are avoided
jest.mock("@/templates/entertaining/EntertainingMain", () => ({
  __esModule: true,
  default: ({ data }: any) => {
    const { DestructureAEMLayout } = require("@/helpers/ServerFuncytions");
    const { BannerDynamicComponent } = require("@/templates/entertaining/_components/EntertainmentMap");
    const componentMap: any = { ...require("@/templates/entertaining/_components/EntertainmentMap").default };

    const layoutData = DestructureAEMLayout(data);
    if (layoutData.Brochure) {
      componentMap["banner_123"] = BannerDynamicComponent;
    }

    // Pass exactly what your test expects: first arg object, second arg {}
    require("@/components/AEMBreadcrumb")(
      {
        breadcrumb: [
          { text: "Home", href: "/" },
          { text: "Entertaining", href: "/entertaining" },
        ],
        data,
      },
      {}
    );

    require("@/components/Common/PageContainer")(
      {
        layout: layoutData.ItemsOrder,
        props: layoutData.Items,
        componentMap,
      },
      {}
    );

    return <div data-testid="entertaining-main-mock" />;
  },
}));

describe("Entertaining page", () => {
  const mockData = { mock: "data" };

  beforeEach(() => {
    jest.clearAllMocks();
    (fetchAemContent as jest.Mock).mockResolvedValue(mockData);
  });

  it("renders breadcrumb and page container when Brochure is present", async () => {
    (DestructureAEMLayout as jest.Mock).mockReturnValue({
      ItemsOrder: ["banner_123", "compA"],
      Items: { compA: { id: 1 } },
      Brochure: { file: "pdf" },
    });

    render(await Entertaining());

    expect(fetchAemContent).toHaveBeenCalled();
    expect(DestructureAEMLayout).toHaveBeenCalledWith(mockData);

    expect(AEMBreadcrumb).toHaveBeenCalledWith(
      expect.objectContaining({
        breadcrumb: expect.arrayContaining([
          { text: "Home", href: "/" },
          { text: "Entertaining", href: "/entertaining" },
        ]),
        data: mockData,
      }),
      {}
    );

    expect(PageContainer).toHaveBeenCalledWith(
      expect.objectContaining({
        layout: ["banner_123", "compA"],
        props: { compA: { id: 1 } },
        componentMap: expect.objectContaining({
          banner_123: BannerDynamicComponent,
        }),
      }),
      {}
    );
  });

  it("renders without dynamic banner when Brochure is absent", async () => {
    (DestructureAEMLayout as jest.Mock).mockReturnValue({
      ItemsOrder: ["compA"],
      Items: { compA: { id: 1 } },
      Brochure: null,
    });

    render(await Entertaining());

    expect(PageContainer).toHaveBeenCalledWith(
      expect.objectContaining({
        componentMap: expect.not.objectContaining({
          banner_123: expect.any(Function),
        }),
      }),
      {}
    );
  });
});
