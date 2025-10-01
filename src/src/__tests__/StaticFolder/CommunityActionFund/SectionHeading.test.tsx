import { render, screen } from "@testing-library/react";
import SectionHeading from "@/templates/communityActionFund/_components/SectionHeading";
import "@testing-library/jest-dom";

describe("SectionHeading Component", () => {
  const mockProps = {
    heading: "Community Action Fund Donation Requests",
    description: `
      <p>Safeway has been proudly serving communities...</p>
      <ul>
        <li>Healthy Bodies</li>
        <li>Healthy Minds</li>
      </ul>
    `,
    ctatext: "Apply Here",
    ctalink: "#",
    ctaAriaLabel: "Apply Here",
    headingalignment: "text-left",
    ctatarget: "_self",
  };

  it("renders the heading", () => {
    render(<SectionHeading props={mockProps} />);
    const heading = screen.getByRole("heading", {
      name: /Community Action Fund Donation Requests/i,
    });
    expect(heading).toBeInTheDocument();
  });

  it("renders description HTML content", () => {
    render(<SectionHeading props={mockProps} />);
    expect(
      screen.getByText(/Safeway has been proudly serving/i)
    ).toBeInTheDocument();
    expect(screen.getByText("Healthy Bodies")).toBeInTheDocument();
    expect(screen.getByText("Healthy Minds")).toBeInTheDocument();
  });

  it("renders CTA button with correct label and href", () => {
    render(<SectionHeading props={mockProps} />);
    const link = screen.getByRole("link", { name: /Apply Here/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "#");
    expect(link).toHaveAttribute("target", "_self");
  });
  it("renders CTA button without target", () => {
    const mockProps = {
      heading: "Community Action Fund Donation Requests",
      description: `
      <p>Safeway has been proudly serving communities...</p>
      <ul>
        <li>Healthy Bodies</li>
        <li>Healthy Minds</li>
      </ul>
    `,
      ctatext: "Apply Here",
      ctalink: "#",
      ctaAriaLabel: "Apply Here",
      headingalignment: "text-left",
    };

    render(<SectionHeading props={mockProps} />);
    const link = screen.getByRole("link", { name: /Apply Here/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("target", "_self");
  });
});
