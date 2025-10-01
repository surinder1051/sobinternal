import React from "react";
import { render, screen } from "@testing-library/react";
import TextHeading from "@/templates/localSupplier/_components/TextHeading";

describe("TextHeading Component", () => {
  const mockProps = {
    heading: "Supplier Diversity",
  };

  it("renders the heading text when provided", () => {
    render(<TextHeading props={mockProps} />);
    const heading = screen.getByRole("heading", { name: /Supplier Diversity/i });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveClass("text-brandBlack");
  });

  it("does not render heading text when not provided", () => {
    render(<TextHeading props={{}} />);
    const heading = screen.getByRole("heading");
    expect(heading).toHaveTextContent("");
  });
  

  it("renders empty heading element when heading prop is missing", () => {
    render(<TextHeading props={{}} />);
    const heading = screen.getByRole("heading");
    expect(heading).toHaveTextContent("");
  });
  
  
  
});
