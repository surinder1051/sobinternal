/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import CustomerCare from "@/templates/slugSolution/_components/CustomerCare";
import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";

// Mocking necessary components
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children, className }: any) => (
    <div data-testid="SiteContainer" className={className}>
      {children}
    </div>
  ),
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, as }: any) => React.createElement(as || "span", {}, children),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, as = "div", className, ...rest }: any) =>
    React.createElement(as, { className, ...rest }, children),
}));

describe("CustomerCare Component", () => {
  const mockProps = {
    title: "Need Help?",
    subheading: "<p>Our team is here to assist you.</p>",
    cclist: [
      { description: "<h3>Email Support</h3><p><a href='mailto:support@example.com'>support@example.com</a></p>" },
      { description: "<h3>Phone Support</h3><p><a href='tel:+1234567890'>+1 234 567 890</a></p>" },
    ],
  };

  it("should render the title", () => {
    render(<CustomerCare props={mockProps} />);
    expect(screen.getByText("Need Help?")).toBeInTheDocument();
  });

  it("should render the subheading HTML", () => {
    render(<CustomerCare props={mockProps} />);
    expect(screen.getByText("Our team is here to assist you.")).toBeInTheDocument();
  });

  it("should render all items in the cclist", () => {
    render(<CustomerCare props={mockProps} />);
    expect(screen.getByText("Email Support")).toBeInTheDocument();
    expect(screen.getByText("support@example.com")).toBeInTheDocument();
    expect(screen.getByText("Phone Support")).toBeInTheDocument();
    expect(screen.getByText("+1 234 567 890")).toBeInTheDocument();
  });

  it("should not break if cclist is missing", () => {
    const partialProps = { ...mockProps, cclist: null };
    render(<CustomerCare props={partialProps} />);
    expect(screen.getByText("Need Help?")).toBeInTheDocument();
    expect(screen.getByText("Our team is here to assist you.")).toBeInTheDocument();
  });

  it("should render nothing if props is undefined", () => {
    const { container } = render(<CustomerCare props={undefined} />);
    expect(container).toBeInTheDocument();
  });
});
