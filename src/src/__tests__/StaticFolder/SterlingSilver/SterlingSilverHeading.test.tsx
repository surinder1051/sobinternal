/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import SterlingSilverHeading from "@/templates/sterlingSilver/_components/SterlingSilverHeading";

describe("SterlingSilverHeading Component", () => {
  const defaultProps = {
    text: "<h2>Sterling Silver Title</h2>",
  };

  it("should render the component without crashing", () => {
    const { container } = render(<SterlingSilverHeading props={defaultProps} />);
    expect(container).toBeInTheDocument();
  });

  it("should render the heading text from props", () => {
    render(<SterlingSilverHeading props={defaultProps} />);
    expect(screen.getByText("Sterling Silver Title")).toBeInTheDocument();
  });

  it("should render empty content safely when no text is provided", () => {
    const { container } = render(<SterlingSilverHeading props={{}} />);
    expect(container).toBeInTheDocument();
    expect(container.textContent).toBe("");
  });
});
