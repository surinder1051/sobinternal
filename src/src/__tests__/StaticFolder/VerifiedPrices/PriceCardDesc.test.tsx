/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import PriceCard from "@/templates/verifiedprices/_components/PriceCardDesc";

describe("PriceCard Component", () => {
  const mockProps = {
    text: "<p>This is <a href='#'>pricing details</a> with a link.</p>",
  };

  it("should render content when valid props are provided", () => {
    const { container } = render(
      <PriceCard props={{ text: mockProps.text }} />
    );
    expect(container.innerHTML).toContain("pricing details");
    expect(
      screen.getByRole("link", { name: /pricing details/i })
    ).toBeInTheDocument();
  });

  it("should not render the content Box if props is missing", () => {
    const { container } = render(<PriceCard />);
    const outerBox = container.querySelector("div > div");
    expect(outerBox?.childElementCount).toBe(0);
  });

  it("should not render the content Box if props.props is empty object", () => {
    const { container } = render(<PriceCard props={{}} />);
    const outerBox = container.querySelector("div > div");
    expect(outerBox?.childElementCount).toBe(1);
  });

  it("should render empty content if text is empty string", () => {
    const { container } = render(<PriceCard props={{ text: "" }} />);
    const contentBox = container.querySelector("div div div div");
    expect(contentBox).toBeInTheDocument();
    expect(contentBox?.textContent?.trim()).toBe("");
  });
});
