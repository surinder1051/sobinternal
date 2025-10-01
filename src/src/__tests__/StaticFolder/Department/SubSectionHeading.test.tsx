import React from "react";
import { render, screen } from "@testing-library/react";
import SectionHeadingLink from "@/templates/bakery/_components/SubSectionHeading";

const mockProps = {
  heading: "What’s New?",
  ctatext: "View All",
  ctalink: "#",
  ctaAriaLabel: "Click to View all",
  headingalignment: "justify-content-between",
  ctatarget: "_self",
};

describe("SectionHeadingLink Component", () => {
  it("renders heading text", () => {
    render(<SectionHeadingLink props={mockProps} />);
    expect(screen.getByRole("heading", { name: "What’s New?" })).toBeInTheDocument();
  });

  it("renders CTA link with correct attributes", () => {
    render(<SectionHeadingLink props={mockProps} />);
    const link = screen.getByRole("link", { name: /view all/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "#");
    expect(link).toHaveTextContent("View All");
  });

  it("does not render link if ctalink is missing", () => {
    const { queryByRole } = render(<SectionHeadingLink props={{ ...mockProps, ctalink: null }} />);
    expect(queryByRole("link")).not.toBeInTheDocument();
  });
});
