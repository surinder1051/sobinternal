import React from "react";
import { render, screen } from "@testing-library/react";
import SectionHeading from "@/templates/rachellebery/_component/SectionHeadingBottom";

describe("SectionHeading Component", () => {
  it("renders the heading text correctly", () => {
    render(<SectionHeading props={{ heading: "Rachelle Béry Locations" }} />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Rachelle Béry Locations"
    );
  });

  it("applies the correct text alignment class", () => {
    const { container } = render(
      <SectionHeading
        props={{ heading: "Test", headingalignment: "text-right" }}
      />
    );
    const heading = container.querySelector("h2");
    expect(heading).toHaveClass("text-right");
  });

  it("renders nothing when heading is missing", () => {
    const { container } = render(<SectionHeading props={{}} />);
    expect(container).toBeEmptyDOMElement();
  });
});
