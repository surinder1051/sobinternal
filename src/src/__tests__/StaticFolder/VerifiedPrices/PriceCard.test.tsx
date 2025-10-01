/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import PriceCard from "@/templates/verifiedprices/_components/PriceCard";

describe("PriceCard Component", () => {
  const mockProps = {
    text: "<p>This is <a href='#'>pricing info</a> with a link.</p>",
  };

  it("should render content when valid props are provided", () => {
    const { container } = render(<PriceCard props={mockProps} />);
    expect(container.innerHTML).toContain("pricing info");
    expect(
      screen.getByRole("link", { name: /pricing info/i })
    ).toBeInTheDocument();
  });

  it("should render an empty container if props.text is missing", () => {
    const { container } = render(<PriceCard props={{}} />);
    const contentBox = container.querySelector("div div div");
    expect(contentBox).toBeInTheDocument();
    expect(contentBox?.textContent?.trim()).toBe("");
  });

  it("should render an empty container if props is undefined", () => {
    const { container } = render(<PriceCard />);
    const contentBox = container.querySelector("div div div");
    expect(contentBox).toBeInTheDocument();
    expect(contentBox?.textContent?.trim()).toBe("");
  });

  it("should render empty content when text is empty string", () => {
    const { container } = render(<PriceCard props={{ text: "" }} />);
    const contentBox = container.querySelector("div div div");
    expect(contentBox).toBeInTheDocument();
    expect(contentBox?.textContent?.trim()).toBe("");
  });
});
