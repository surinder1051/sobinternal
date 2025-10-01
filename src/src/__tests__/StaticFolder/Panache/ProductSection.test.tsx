import React from "react";
import { render, screen } from "@testing-library/react";
import ProductSection from "@/templates/panache/_component/ProductSection";

// Mock the Brand component
jest.mock("@/app/[locale]/(root)/products/brand/[brand]/brand", () => ({
  __esModule: true,
  default: jest.fn(() => (
    <div data-testid="mock-brand">Mock Brand Component</div>
  )),
}));

// Mock AlgoliaSearchProvider
jest.mock("@/templates/algolia/SearchProvider", () => ({
  __esModule: true,
  default: ({ children }: any) => (
    <div data-testid="algolia-provider">{children}</div>
  ),
}));

const mockProps = {
  heading: "Our products",
  ctatext: "View All",
  ctalink: "#",
  ctaAriaLabel: "View all Our products",
  headingalignment: "justify-content-between",
  ctatarget: "_self",
  ":type": "empire-shared/components/sectionheadinglink",
};

describe("ProductSection Component", () => {
  it("renders the heading when props are passed", () => {
    render(<ProductSection props={mockProps} />);

    // Check for heading
    expect(
      screen.getByRole("heading", { name: /our products/i })
    ).toBeInTheDocument();

    // Check that the Brand component is rendered
    expect(screen.getByTestId("mock-brand")).toBeInTheDocument();

    // Optional: confirm AlgoliaSearchProvider is wrapping content
    expect(screen.getByTestId("algolia-provider")).toBeInTheDocument();
  });

  it("does not render heading if props.heading is undefined", () => {
    const { queryByRole } = render(<ProductSection props={{}} />);
    expect(queryByRole("heading")).not.toBeInTheDocument();
  });
});
