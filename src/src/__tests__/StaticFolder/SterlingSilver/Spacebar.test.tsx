/**
 * @jest-environment jsdom
 */

import React from "react";
import { render } from "@testing-library/react";
import SpaceBar from "@/templates/sterlingSilver/_components/spacebar";

describe("SpaceBar Component", () => {
  it("should render without crashing", () => {
    const { container } = render(<SpaceBar />);
    expect(container).toBeInTheDocument();
  });

  it("should render a Box component with correct classes", () => {
    const { container } = render(<SpaceBar />);
    const boxElement = container.querySelector("div");

    expect(boxElement).toBeInTheDocument();
    expect(boxElement).toHaveClass("mt-6");
    expect(boxElement).toHaveClass("lgs:mt-12");
  });
});
