/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import RichText from "@/templates/provincialPrivacyOffices/_component/RichText";

describe("RichText Component", () => {
  const mockProps = {
    text: "<h1>Sample Heading</h1><p>Sample paragraph with <a href='#'>link</a>.</p>",
  };

  it("should render the rich text content safely", () => {
    render(<RichText props={mockProps} />);
    expect(
      screen.getByRole("heading", { level: 1, name: /sample heading/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/sample paragraph/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /link/i })).toBeInTheDocument();
  });

  it("should render an empty content div if props.text is missing", () => {
    const { container } = render(<RichText props={{}} />);
    const contentBox = container.querySelector("div div div");
    expect(contentBox?.innerHTML.trim()).toBe("");
  });

  it("should render an empty content div if props is undefined", () => {
    const { container } = render(<RichText />);
    const contentBox = container.querySelector("div div div");
    expect(contentBox?.innerHTML.trim()).toBe("");
  });

  it("should render an empty content div if props.text is empty string", () => {
    const { container } = render(<RichText props={{ text: "" }} />);
    const contentBox = container.querySelector("div div div");
    expect(contentBox?.innerHTML.trim()).toBe("");
  });
});
