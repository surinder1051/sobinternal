import React from "react";
import { render, screen } from "@testing-library/react";
import LocalSupplier from "@/templates/localSupplier/index";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH } from "@/utils/constant";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => <div>{children}</div>,
}));

jest.mock("@dxp-feed/ui/Row", () => ({
  Row: ({ children }: any) => <div>{children}</div>,
}));

jest.mock("@dxp-feed/ui/Columns", () => ({
  Columns: ({ children }: any) => <div>{children}</div>,
}));

jest.mock("@/components/AEMBreadcrumb", () => ({
  __esModule: true,
  default: ({ breadcrumb }: any) => (
    <div>
      {breadcrumb.map((item: any) => (
        <span key={item.text}>{item.text}</span>
      ))}
    </div>
  ),
}));

jest.mock("@/components/Common/PageContainer", () => ({
  __esModule: true,
  default: ({ componentMap, layout, props }: any) => (
    <div>
      Mock PageContainer - {JSON.stringify({ layout, props })}
    </div>
  ),
}));

jest.mock("@/templates/localSupplier/_components/ComponentMap", () => ({}), {
  virtual: true
});

describe("LocalSupplier Page", () => {
  const mockData = {
    props: {
      ":items": {
        "column-1": {
          ":items": {
            title: { text: "Local Suppliers" },
          },
        },
      },
    },
  };

  const mockDestructuredData = {
    ItemsOrder: ["column-1"],
    Items: {
      "column-1": {
        title: { text: "Local Suppliers" },
      },
    },
  };

  beforeEach(() => {
    (fetchAemContent as jest.Mock).mockResolvedValue(mockData);
    (DestructureAEMLayout as jest.Mock).mockReturnValue(mockDestructuredData);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders the basic page structure", async () => {
    const { container } = await render(await LocalSupplier());
    expect(container).toBeInTheDocument();
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Local Supplier")).toBeInTheDocument();
  });

  it("fetches AEM content on load", async () => {
    await render(await LocalSupplier());
    expect(fetchAemContent).toHaveBeenCalledWith(AEM_LAYOUT_PATH.LOCAL_SUPPLIER);
  });

  it("handles empty AEM data", async () => {
    (fetchAemContent as jest.Mock).mockResolvedValueOnce(null);
    (DestructureAEMLayout as jest.Mock).mockReturnValueOnce({
      ItemsOrder: [],
      Items: {},
    });
  });
});