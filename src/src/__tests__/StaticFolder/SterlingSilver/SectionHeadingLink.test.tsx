/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import SectionHeadingLink from "@/templates/sterlingSilver/_components/SectionHeadingLink";

describe("SectionHeadingLink Component", () => {
  const defaultProps = {
    heading: "Our Featured Recipes",
    description: "<p>Discover our hand-picked recipes for every occasion.</p>",
  };

  it("should render the heading text correctly", () => {
    render(<SectionHeadingLink props={defaultProps} />);
    const headingElement = screen.getByRole("heading", { level: 2 });
    expect(headingElement).toBeInTheDocument();
    expect(headingElement).toHaveTextContent("Our Featured Recipes");
  });

  it("should render the description as HTML content", () => {
    render(<SectionHeadingLink props={defaultProps} />);
    const descriptionElement = screen.getByText("Discover our hand-picked recipes for every occasion.");
    expect(descriptionElement).toBeInTheDocument();
  });

  it("should not break if props are missing", () => {
    const { container } = render(<SectionHeadingLink props={{}} />);
    expect(container).toBeInTheDocument();
    expect(container.textContent?.trim()).toBe("");
  });

  it("should apply correct CSS classes", () => {
    render(<SectionHeadingLink props={defaultProps} />);
    const headingElement = screen.getByRole("heading", { level: 2 });
    expect(headingElement).toHaveClass("font-sans");
    expect(headingElement).toHaveClass("text-2xl");
  });
});
