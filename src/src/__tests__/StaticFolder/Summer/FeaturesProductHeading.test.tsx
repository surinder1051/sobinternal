/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import FeaturesProductHeading from "@/templates/summer/_component/FeaturesProductHeading";

describe("FeaturesProductHeading Component", () => {
  const mockProps = {
    heading: "Featured Recipes",
    ctalink: "/recipes",
    ctatext: "View All",
    ctatarget: "_self",
  };

  it("should render heading and CTA link when valid props are provided", () => {
    render(<FeaturesProductHeading props={mockProps} />);

    // Check heading
    expect(screen.getByRole("heading", { name: /Featured Recipes/i })).toBeInTheDocument();

    // Check CTA link text
    expect(screen.getByRole("link", { name: /View All/i })).toBeInTheDocument();

    // Check CTA link href
    expect(screen.getByRole("link", { name: /View All/i })).toHaveAttribute("href", "/recipes");
  });

  it("should render nothing when props or heading is missing", () => {
    const { container } = render(<FeaturesProductHeading props={{}} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("should render CTA link with default href when ctalink is missing", () => {
    const propsWithoutLink = {
      heading: "Featured Items",
      ctatext: "See More",
    };
    render(<FeaturesProductHeading props={propsWithoutLink} />);

    const link = screen.getByRole("link", { name: /See More/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "#");
  });

  it("should apply correct aria-label and target on the link", () => {
    render(<FeaturesProductHeading props={mockProps} />);

    const link = screen.getByRole("link", { name: /View All/i });
    expect(link).toHaveAttribute("aria-label", "View All");
    expect(link).toHaveAttribute("target", "_self");
  });
});
