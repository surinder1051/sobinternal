/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import SpaceBar from "@/templates/common/SpaceBar";

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, className }: any) => (
    <div data-testid="space-bar" className={className}>
      {children}
    </div>
  ),
}));

describe("SpaceBar", () => {
  it("should render without crashing", () => {
    render(<SpaceBar />);
    const spaceBar = screen.getByTestId("space-bar");
    expect(spaceBar).toBeInTheDocument();
  });

  it("should render with correct class names", () => {
    render(<SpaceBar />);
    const spaceBar = screen.getByTestId("space-bar");
    expect(spaceBar.className).toContain("mt-6");
    expect(spaceBar.className).toContain("lgs:mt-12");
  });

  it("should not render any children by default", () => {
    render(<SpaceBar />);
    const spaceBar = screen.getByTestId("space-bar");
    expect(spaceBar).toBeEmptyDOMElement();
  });
});
