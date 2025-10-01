/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import Text from "@/templates/slugSolution/_components/Text";

describe("Text component", () => {
  const mockHtmlContent = `
    <h1>Main Heading</h1>
    <p>This is a <a href="https://example.com">link</a>.</p>
    <ul><li>Item 1</li><li>Item 2</li></ul>
    <table>
      <thead>
        <tr><th>Header</th></tr>
      </thead>
      <tbody>
        <tr><td><a href="#">Row 1</a></td></tr>
        <tr><td><a href="#">Row 2</a></td></tr>
      </tbody>
    </table>
  `;

  it("renders the outer wrapper with spacing classes", () => {
    const { container } = render(<Text props={{ text: mockHtmlContent }} />);
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toHaveClass("pt-3", "pb-3", "lg:pt-6", "lg:pb-6");
  });

  it("renders h1 heading from inner HTML", () => {
    render(<Text props={{ text: mockHtmlContent }} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Main Heading");
  });

  it("renders a paragraph with anchor tag", () => {
    render(<Text props={{ text: mockHtmlContent }} />);
    const link = screen.getByRole("link", { name: "link" });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "https://example.com");
  });

  it("renders unordered list items", () => {
    render(<Text props={{ text: mockHtmlContent }} />);
    expect(screen.getByText("Item 1")).toBeInTheDocument();
    expect(screen.getByText("Item 2")).toBeInTheDocument();
  });

  it("renders table headers and rows correctly", () => {
    render(<Text props={{ text: mockHtmlContent }} />);
    expect(screen.getByText("Header")).toBeInTheDocument();
    expect(screen.getByText("Row 1")).toBeInTheDocument();
    expect(screen.getByText("Row 2")).toBeInTheDocument();
  });

  it("renders safely when text prop is empty", () => {
    const { container } = render(<Text props={{ text: "" }} />);
    expect(container).toBeInTheDocument();
  });
});
