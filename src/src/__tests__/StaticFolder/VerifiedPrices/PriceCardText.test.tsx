/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import PriceCard from "@/templates/verifiedprices/_components/PriceCardText";

describe("PriceCard Component", () => {
  const mockProps = {
    text: "<p>This is <a href='#'>price details</a> for the product.</p>",
  };

  it("should render the provided text content safely", () => {
    const { container } = render(
      <PriceCard props={{ text: mockProps.text }} />
    );
    expect(container.innerHTML).toContain("price details");

    const link = screen.getByRole("link", { name: /price details/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "#");
  });

  it("should render an empty content box if props is undefined", () => {
    const { container } = render(<PriceCard />);
    const contentBox = container.querySelector("div div div div div");
    expect(contentBox).toBeInTheDocument();
    expect(contentBox?.textContent?.trim()).toBe("");
  });

  it("should render an empty content box if props.props is an empty object", () => {
    const { container } = render(<PriceCard props={{}} />);
    const contentBox = container.querySelector("div div div div div");
    expect(contentBox).toBeInTheDocument();
    expect(contentBox?.textContent?.trim()).toBe("");
  });

  it("should render an empty content box if text is an empty string", () => {
    const { container } = render(<PriceCard props={{ text: "" }} />);
    const contentBox = container.querySelector("div div div div div");
    expect(contentBox).toBeInTheDocument();
    expect(contentBox?.textContent?.trim()).toBe("");
  });
});
