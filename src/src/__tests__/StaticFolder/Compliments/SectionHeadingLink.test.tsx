import { render, screen } from "@testing-library/react";
import SectionHeadingLink from "@/templates/Compliments/_component/SectionHeadingLink";

const mockProps = {
  heading: "What’s New?",
  ctatext: "View All",
  ctalink: "/products/brand/compliments",
  ctaAriaLabel: "View All",
  headingalignment: "justify-content-between",
  ctatarget: "_self",
};

describe("SectionHeadingLink Component", () => {
  it("renders heading correctly", () => {
    render(<SectionHeadingLink props={mockProps} />);
    const heading = screen.getByRole("heading", { name: "What’s New?" });
    expect(heading).toBeInTheDocument();
  });

  it("renders CTA link with correct text and href", () => {
    render(<SectionHeadingLink props={mockProps} />);
    const link = screen.getByRole("link", { name: "View All" });

    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/products/brand/compliments");
  });

  it("does not render CTA link if ctalink is missing", () => {
    const modifiedProps = { ...mockProps, ctalink: null };
    render(<SectionHeadingLink props={modifiedProps} />);

    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
