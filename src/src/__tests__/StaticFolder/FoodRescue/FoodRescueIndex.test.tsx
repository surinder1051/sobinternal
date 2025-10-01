import { render, screen } from "@testing-library/react";

import { fetchAemContent } from "@/services/aem";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import FoodRescue from "@/templates/foodrescue";

jest.mock("@/components/AEMBreadcrumb", () => () => (
  <div data-testid="breadcrumb">Breadcrumb</div>
));
jest.mock(
  "@/components/Common/PageContainer",
  () =>
    ({ layout, componentMap, props }: any) => (
      <div data-testid="page-container">Page Container</div>
    )
);

jest.mock("@/components/AEMBreadcrumb", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="aem-breadcrumb" />),
}));
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(),
}));

describe("FoodRescue Page", () => {
  it("renders the page with breadcrumb and page container", async () => {
    (fetchAemContent as jest.Mock).mockResolvedValue({ mock: "aemData" });
    (DestructureAEMLayout as jest.Mock).mockReturnValue({
      Items: { mock: "items" },
      ItemsOrder: ["item1", "item2"],
    });

    render(await FoodRescue());
    expect(screen.getByTestId("aem-breadcrumb")).toBeInTheDocument();
    expect(screen.getByTestId("page-container")).toBeInTheDocument();
  });
});


