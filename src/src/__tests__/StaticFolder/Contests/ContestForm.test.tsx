/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import ContestForm from "@/templates/contests/ContestSingle/_components/ContestForm";

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children, className }: any) => (
    <div data-testid="site-container" className={className}>
      {children}
    </div>
  ),
}));

describe("ContestForm", () => {
  const mockProps = {
    text: "Contest Form",
    buttonLink: { url: "https://example.com/form" },
  };

  it("should render nothing if props is not provided", () => {
    const { container } = render(<ContestForm props={null} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("should render nothing if buttonLink.url is missing", () => {
    const { container } = render(
      <ContestForm props={{ text: "No URL", buttonLink: {} }} />
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("should render iframe inside SiteContainer when URL is provided", () => {
    render(<ContestForm props={mockProps} />);
    expect(screen.getByTestId("site-container")).toBeInTheDocument();

    const iframe = screen.getByTitle("Contest Form");
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute("src", "https://example.com/form");
    expect(iframe).toHaveAttribute("height", "840px");
    expect(iframe).toHaveAttribute("width", "100%");
  });

  it("should use empty title if text is not provided", () => {
    render(<ContestForm props={{ buttonLink: { url: "/some-form" } }} />);
    const iframe = screen.getByTitle("");
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute("src", "/some-form");
  });
});
