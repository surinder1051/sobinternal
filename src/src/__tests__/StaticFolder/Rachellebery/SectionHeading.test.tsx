import React from "react";
import { render, screen } from "@testing-library/react";
import SectionHeading from "@/templates/rachellebery/_component/SectionHeading";

describe("SectionHeading Component", () => {
  const headingText = "Welcome to the Page";

  it("renders heading text when props.heading is provided", () => {
    render(<SectionHeading props={{ heading: headingText }} />);
    const heading = screen.getByRole("heading", { name: headingText });
    expect(heading).toBeInTheDocument();
    expect(heading).toHaveTextContent(headingText);
  });

  it("applies text-left class when headingalignment is 'text-left'", () => {
    render(
      <SectionHeading
        props={{ heading: headingText, headingalignment: "text-left" }}
      />
    );
    const heading = screen.getByRole("heading", { name: headingText });
    expect(heading).toHaveClass("text-left");
  });

  it("applies text-right class when headingalignment is 'text-right'", () => {
    render(
      <SectionHeading
        props={{ heading: headingText, headingalignment: "text-right" }}
      />
    );
    const heading = screen.getByRole("heading", { name: headingText });
    expect(heading).toHaveClass("text-right");
  });

  it("defaults to text-center when headingalignment is not provided", () => {
    render(<SectionHeading props={{ heading: headingText }} />);
    const heading = screen.getByRole("heading", { name: headingText });
    expect(heading).toHaveClass("text-center");
  });

  it("does not render heading if props.heading is missing", () => {
    render(<SectionHeading props={{}} />);
    const heading = screen.queryByRole("heading");
    expect(heading).not.toBeInTheDocument();
  });
  

  it("renders with correct wrapper structure", () => {
    render(<SectionHeading props={{ heading: headingText }} />);
    const heading = screen.getByRole("heading");
    expect(heading.parentElement?.className).toContain("pt-6");
  });
});
