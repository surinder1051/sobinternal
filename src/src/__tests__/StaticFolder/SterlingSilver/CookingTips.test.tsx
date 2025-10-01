/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import CookingTips from "@/templates/sterlingSilver/_components/CookingTips";

describe("CookingTips Component", () => {
  const defaultProps = {
    heading: "Top Cooking Tips",
    description: "<p>Always preheat your oven before baking.</p><ul><li><h3>Tip 1</h3><p>Use fresh ingredients.</p></li></ul>",
  };

  it("renders the heading when provided", () => {
    render(<CookingTips props={defaultProps} />);

    const heading = screen.getByRole("heading", { name: "Top Cooking Tips" });
    expect(heading).toBeInTheDocument();
  });

  it("renders the description HTML content", () => {
    render(<CookingTips props={defaultProps} />);

    expect(screen.getByText("Always preheat your oven before baking.")).toBeInTheDocument();
    expect(screen.getByText("Tip 1")).toBeInTheDocument();
    expect(screen.getByText("Use fresh ingredients.")).toBeInTheDocument();
  });

  it("renders nothing if no heading and description provided", () => {
    const { container } = render(<CookingTips props={{}} />);
    
    expect(container).toBeInTheDocument();
    expect(container).toHaveTextContent(""); // ensures no visible text
  });
});
