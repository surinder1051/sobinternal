import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import EntertainingMain from "@/templates/entertaining/EntertainingMain";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { setEntertainingData } from "@/utils/redux/entertaining";

jest.mock("@/components/Loader", () => () => (
  <div data-testid="loader">Loading...</div>
));
jest.mock("@/components/Common/PageContainer", () => () => (
  <div data-testid="page-container">Page Content</div>
));
jest.mock("@dxp-feed/ui", () => ({
  Text: ({ children }: any) => <span>{children}</span>,
  Box: ({ children }: any) => <div>{children}</div>,
  BreadcrumbProvider: ({ children }: any) => <div>{children}</div>,
  Breadcrumb: ({ children }: any) => <nav>{children}</nav>,
  BreadcrumbList: ({ children }: any) => <ul>{children}</ul>,
  BreadcrumbItem: ({ children }: any) => <li>{children}</li>,
  BreadcrumbLink: ({ children }: any) => <a>{children}</a>,
  BreadcrumbSeparator: () => <span>/</span>,
  BreadcrumbPage: ({ children }: any) => <span>{children}</span>,
  Container: ({ children }: any) => <div>{children}</div>,
}));

const mockDispatch = jest.fn();
jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppDispatch: () => mockDispatch,
  useAppSelector: jest.fn(),
  useEffect: React.useEffect,
}));

describe("EntertainingMain", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render content after loading", async () => {
    const mockData = { someKey: "someValue" };

    (useAppSelector as jest.Mock).mockImplementation((cb: any) =>
      cb({
        entertainingDataSlice: {
          isLoading: false,
          itemOrder: ["component_1"],
          breadcrumps: {
            items: [{ title: "Home" }, { title: "Entertaining" }],
          },
          Brochure: null,
        },
      })
    );

    render(<EntertainingMain data={mockData} />);

    await waitFor(() => {
      expect(screen.getByText("Home")).toBeInTheDocument();
      expect(screen.getByText("Entertaining")).toBeInTheDocument();
      expect(screen.getByTestId("page-container")).toBeInTheDocument();
    });

    expect(mockDispatch).toHaveBeenCalledWith(setEntertainingData(mockData));
  });

  it("should not break when breadcrumbs are null or empty", () => {
    const mockData = { someKey: "someValue" };

    (useAppSelector as jest.Mock).mockImplementation((cb: any) =>
      cb({
        entertainingDataSlice: {
          isLoading: false,
          itemOrder: ["component_1"],
          breadcrumps: null,
          Brochure: null,
        },
      })
    );

    render(<EntertainingMain data={mockData} />);
    expect(screen.getByTestId("page-container")).toBeInTheDocument();
  });

  it("should render without components if itemOrder is empty", () => {
    const mockData = { someKey: "someValue" };

    (useAppSelector as jest.Mock).mockImplementation((cb: any) =>
      cb({
        entertainingDataSlice: {
          isLoading: false,
          itemOrder: [],
          breadcrumps: {
            items: [{ title: "Home" }],
          },
          Brochure: null,
        },
      })
    );

    render(<EntertainingMain data={mockData} />);
    expect(screen.getByText("Home")).toBeInTheDocument();
  });

  it("should handle Brochure data when present", () => {
    const mockData = { someKey: "someValue" };

    (useAppSelector as jest.Mock).mockImplementation((cb: any) =>
      cb({
        entertainingDataSlice: {
          isLoading: false,
          itemOrder: ["component_1"],
          breadcrumps: {
            items: [{ title: "Home" }],
          },
          Brochure: { title: "Brochure Title" },
        },
      })
    );

    render(<EntertainingMain data={mockData} />);
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByTestId("page-container")).toBeInTheDocument();
  });
});
