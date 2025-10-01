/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import SpaceBar from "@/templates/slugSolution/_components/Spacebar";

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: (props: any) => <div data-testid="box" {...props} />,
}));

describe("SpaceBar Component", () => {
  it("renders Box with correct height classes", () => {
    render(<SpaceBar />);
    const box = screen.getByTestId("box");

    expect(box).toBeInTheDocument();
    expect(box).toHaveClass("h-3 lg:h-6");
  });

  it("renders as a div element", () => {
    render(<SpaceBar />);
    const box = screen.getByTestId("box");

    // Ensuring the component is rendered as a 'div'
    expect(box.tagName.toLowerCase()).toBe("div");
  });
});
