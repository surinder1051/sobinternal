/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import SectionHeadingLink from "@/templates/slugSolution/_components/SectionHeadingLink";

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => <div data-testid="SiteContainer">{children}</div>,
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, as, className }: any) => (
    <>{React.createElement(as || "span", { className }, children)}</>
  ),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, as = "div", className = "", ...rest }: any) =>
    React.createElement(as, { className, ...rest }, children),
}));

jest.mock("@dxp-feed/ui", () => ({
  Button: ({ children }: any) => <button>{children}</button>,
}));

jest.mock("@/components/Link", () => (props: any) => (
  <a {...props}>{props.children}</a>
));

describe("SectionHeadingLink", () => {
  const defaultProps = {
    heading: "Test Heading",
    headingalignment: "text-center",
    description: "<p>This is a <a href='#'>test</a> description.</p>",
    ctatext: "Click Me",
    ctalink: "/test-link",
    ctaAriaLabel: "Test CTA",
    ctatarget: "_blank",
  };


  it("renders heading correctly", () => {
    const mockProps = {
      heading: "Test Heading",
      headingalignment: "text-center",
    };
  
    render(<SectionHeadingLink props={mockProps} />);
  
    expect(screen.getByRole("heading", { name: "Test Heading" })).toBeInTheDocument();
  });

  it("renders description with HTML and anchor tag", () => {
    const mockProps = {
      description: 'This is a <a href="https://example.com">link</a> description.',
      headingalignment: "text-left",
    };
  
    render(<SectionHeadingLink props={mockProps} />);
  
    const description = screen.getByText("link");
    expect(description).toBeInTheDocument();
    expect(description.closest("a")).toHaveAttribute("href", "https://example.com");
  });

  it("does not render heading if not provided", () => {
    render(<SectionHeadingLink props={{ ...defaultProps, heading: null }} />);
    const heading = screen.queryByRole("heading");
    expect(heading).not.toBeInTheDocument();
  });

  it("does not render description if not provided", () => {
    render(<SectionHeadingLink props={{ ...defaultProps, description: "" }} />);
    const description = screen.queryByText(/this is a/i);
    expect(description).not.toBeInTheDocument();
  });

  it("does not render CTA button if ctatext is missing", () => {
    render(<SectionHeadingLink props={{ ...defaultProps, ctatext: null }} />);
    const cta = screen.queryByRole("link", { name: /click me/i });
    expect(cta).not.toBeInTheDocument();
  });

  it("applies text alignment class based on headingalignment", () => {
    const alignments = ["text-left", "text-center", "text-right"];
    alignments.forEach((alignment) => {
      const props = { ...defaultProps, headingalignment: alignment };
      const { unmount } = render(<SectionHeadingLink props={props} />);
      const headingBox = screen.getByRole("heading").parentElement;
      expect(headingBox?.className).toContain(alignment);
      unmount();
    });
  });

  it("renders only CTA button when heading and description are missing", () => {
    render(
      <SectionHeadingLink
        props={{
          ctatext: "Only CTA",
          ctalink: "/only-cta",
          ctaAriaLabel: "Only CTA",
        }}
      />
    );
    const cta = screen.getByRole("link", { name: /only cta/i });
    expect(cta).toBeInTheDocument();
    expect(cta).toHaveAttribute("href", "/only-cta");
  });

  
  it("renders description only when heading and CTA are missing", () => {
    render(
      <SectionHeadingLink
        props={{
          description: "<p>Description only</p>",
          headingalignment: "text-right",
        }}
      />
    );
    expect(screen.getByText("Description only")).toBeInTheDocument();
  });
  
});
