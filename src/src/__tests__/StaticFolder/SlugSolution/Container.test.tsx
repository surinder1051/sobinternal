/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import Container from "@/templates/slugSolution/_components/Container";

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("log")) return;
  });
});

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children, ...rest }: any) => (
    <div data-testid="site-container" {...rest}>
      {children}
    </div>
  ),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...rest }: any) => (
    <div data-testid="box" {...rest}>
      {children}
    </div>
  ),
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, ...rest }: any) => (
    <p data-testid="text" {...rest}>
      {children}
    </p>
  ),
}));

jest.mock("@/templates/slugSolution/_components/PageWrapper", () => ({
  __esModule: true,
  default: ({ layout, props, componentMap }: any) => (
    <div data-testid="page-wrapper">
      {JSON.stringify({
        layout,
        props,
        mapSize: Object.keys(componentMap || {}).length,
      })}
    </div>
  ),
}));

jest.mock("@/templates/slugSolution/_components/slugMap", () => ({
  getComponentBySlug: {
    sample: () => <div>Sample</div>,
  },
}));

describe("Container", () => {
  const mockProps = {
    ":itemsOrder": ["sample"],
    ":items": {
      sample: { type: "text", value: "Hello World" },
    },
  };

  it("renders SiteContainer with proper children", () => {
    render(<Container props={mockProps} />);
    expect(screen.getByTestId("site-container")).toBeInTheDocument();
  });

  it("renders PageWrapper with expected layout and props", () => {
    render(<Container props={mockProps} />);
    const wrapper = screen.getByTestId("page-wrapper");
    expect(wrapper.textContent).toContain("sample");
    expect(wrapper.textContent).toContain("mapSize");
  });

  it("handles missing props without crashing", () => {
    render(<Container props={undefined} />);
    expect(screen.getByTestId("page-wrapper")).toBeInTheDocument();
  });
});
