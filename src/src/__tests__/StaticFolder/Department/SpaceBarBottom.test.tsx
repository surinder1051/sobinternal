import React from "react";
import { render } from "@testing-library/react";
import SpaceBarBottom from "@/templates/bakery/_components/SpaceBar";
import SpaceBar from "@/templates/bakery/_components/SpaceBar";

describe("SpaceBar", () => {
  it("renders a Box with the correct class", () => {
    const { container } = render(<SpaceBarBottom />);
    const div = container.querySelector("div");

    expect(div).toBeInTheDocument();
    expect(div).toHaveClass("mt-6 lgs:mt-12");
  });
  it("renders a Box with the correct class", () => {
     render(<SpaceBar />);
  });
});
