/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import SubHeading from "@/templates/sterlingSilver/_components/SubHeading";

describe("SubHeading Component", () => {
  const defaultProps = {
    heading: "Our Subheading Title",
  };

  it("should render the component without crashing", () => {
    const { container } = render(<SubHeading props={defaultProps} />);
    expect(container).toBeInTheDocument();
  });

  it("should display the heading text when provided", () => {
    render(<SubHeading props={defaultProps} />);
    expect(screen.getByText("Our Subheading Title")).toBeInTheDocument();
  });

  it("should render empty when no heading is provided", () => {
    const { container } = render(<SubHeading props={{}} />);
    expect(container.textContent).toBe("");
  });
});
