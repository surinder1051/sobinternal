/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import HeadingRecipe from "@/templates/sterlingSilver/_components/HeadingRecipe";

describe("HeadingRecipe Component", () => {
  const defaultProps = {
    heading: "Delicious Recipes",
  };

  it("should render without crashing", () => {
    render(<HeadingRecipe props={defaultProps} />);
    const headingElement = screen.getByText("Delicious Recipes");
    expect(headingElement).toBeInTheDocument();
  });

  it("should render correct heading text", () => {
    render(<HeadingRecipe props={defaultProps} />);
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("Delicious Recipes");
  });

  it("should not render heading when props.heading is missing", () => {
    const { container } = render(<HeadingRecipe props={{}} />);
    expect(container.textContent).toBe("");
  });

  it("should render with correct CSS classes", () => {
    render(<HeadingRecipe props={defaultProps} />);
    const headingElement = screen.getByRole("heading", { level: 3 });
    expect(headingElement).toHaveClass("font-sans");
    expect(headingElement).toHaveClass("text-left");
  });
});
