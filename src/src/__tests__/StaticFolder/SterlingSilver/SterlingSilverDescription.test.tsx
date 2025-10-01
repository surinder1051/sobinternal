/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import SterlingSilverDescription from "@/templates/sterlingSilver/_components/SterlingSilverDescription";

describe("SterlingSilverDescription Component", () => {
  const defaultProps = {
    text: "<p>This is the sterling silver description.</p><ul><li><div><h3>Feature Heading</h3><p>Feature description with <a href='#'>link</a>.</p></div></li></ul>",
  };

  it("should render the container", () => {
    const { container } = render(<SterlingSilverDescription props={defaultProps} />);
    expect(container).toBeInTheDocument();
  });

  it("should render the paragraph text from the description", () => {
    render(<SterlingSilverDescription props={defaultProps} />);
    expect(screen.getByText("This is the sterling silver description.")).toBeInTheDocument();
  });

  it("should render the feature heading inside the description", () => {
    render(<SterlingSilverDescription props={defaultProps} />);
    expect(screen.getByText("Feature Heading")).toBeInTheDocument();
  });

  it("should render a link inside the description", () => {
    render(<SterlingSilverDescription props={defaultProps} />);
    const link = screen.getByRole("link", { name: /link/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "#");
  });

  it("should render empty content safely when props.text is missing", () => {
    const { container } = render(<SterlingSilverDescription props={{}} />);
    expect(container).toBeInTheDocument();
    expect(container.textContent).toBe("");
  });
});
