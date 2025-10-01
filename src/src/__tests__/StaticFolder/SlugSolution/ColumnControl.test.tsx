/**
 * @jest-environment jsdom
 */
import "@/utils/tests/mockSetup";
import React from "react";
import { render, screen } from "@testing-library/react";
import ColumnControl from "@/templates/slugSolution/_components/columnControl";

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...rest }: any) => (
    <div data-testid="box" {...rest}>
      {children}
    </div>
  ),
}));

jest.mock("@/templates/slugSolution/_components/PageWrapper", () => ({
  __esModule: true,
  default: ({ layout, props, componentMap }: any) => (
    <div data-testid="page-wrapper">
      {JSON.stringify({
        layout,
        props,
        map: Object.keys(componentMap || {}).length,
      })}
    </div>
  ),
}));

jest.mock("@/templates/slugSolution/_components/slugMap", () => ({
  getComponentBySlug: {
    sample: () => <div>Sample</div>,
  },
}));

describe("ColumnControl", () => {
  const mockProps = {
    ":itemsOrder": ["sample"],
    ":items": {
      sample: { type: "text", value: "Hello" },
    },
  };

  it("renders SiteContainer and Box", () => {
    render(<ColumnControl props={mockProps} />);
    expect(screen.getByTestId("site-container")).toBeInTheDocument();
    expect(screen.getByTestId("box")).toBeInTheDocument();
  });

  it("passes correct props to PageWrapper", () => {
    render(<ColumnControl props={mockProps} />);
    const wrapper = screen.getByTestId("page-wrapper");
    expect(wrapper).toHaveTextContent("sample");
    expect(wrapper.textContent).toContain("map");
  });

  it("handles missing props gracefully", () => {
    render(<ColumnControl props={undefined} />);
    expect(screen.getByTestId("page-wrapper")).toBeInTheDocument();
  });
});
