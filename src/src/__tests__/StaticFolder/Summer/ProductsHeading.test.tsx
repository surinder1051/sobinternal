/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import ProductsHeading from "@/templates/summer/_component/ProductsHeading";

describe("ProductsHeading Component", () => {
  const mockProps = {
    heading: "Our Products",
    ctalink: "/products",
    ctatext: "View All Products",
    ctatarget: "_blank",
  };

  it("should render heading and CTA link when valid props are provided", () => {
    render(<ProductsHeading props={mockProps} />);

    // Heading check
    const heading = screen.getByRole("heading", { name: /Our Products/i });
    expect(heading).toBeInTheDocument();

    // Link check
    const link = screen.getByRole("link", { name: /View All Products/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/products");
    expect(link).toHaveAttribute("aria-label", "View All Products");
    expect(link).toHaveAttribute("target", "_blank");
  });

  it("should render nothing when heading is missing", () => {
    const { container } = render(<ProductsHeading props={{}} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("should fallback to default link when ctalink is missing", () => {
    const partialProps = {
      heading: "Products",
      ctatext: "Explore",
    };
    render(<ProductsHeading props={partialProps} />);

    const link = screen.getByRole("link", { name: /Explore/i });
    expect(link).toHaveAttribute("href", "#");
  });

  it("should apply correct section-name attribute to the heading", () => {
    render(<ProductsHeading props={mockProps} />);

    const heading = screen.getByRole("heading", { name: /Our Products/i });
    expect(heading).toHaveAttribute("section-name", "Our Products");
  });
});
