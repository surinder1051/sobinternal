/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import FeaturedProductListing from "@/templates/common/FeaturedProductListing";

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children, className }: any) => (
    <div data-testid="site-container" className={className}>
      {children}
    </div>
  ),
}));

jest.mock("@/components/EmblaSlider", () => (props: any) => (
  <div data-testid="embla-slider">{props.children}</div>
));

jest.mock("@/components/OfferCard", () => (props: any) => (
  <div data-testid="offer-card">{props.item.articleNumber}</div>
));

jest.mock("@dxp-feed/ui", () => ({
  Text: ({ children, as, className }: any) => (
    <div data-testid="text" data-as={as} className={className}>
      {children}
    </div>
  ),
  Box: ({ children, as, className }: any) => (
    <div data-testid="box" data-as={as} className={className}>
      {children}
    </div>
  ),
}));

describe("FeaturedProductListing", () => {
  const mockProducts = [
    { articleNumber: "A1", name: "Product 1" },
    { articleNumber: "A2", name: "Product 2" },
  ];

  it("should render fallback message when no products provided", () => {
    render(<FeaturedProductListing props={{ message: "No products available" }} />);
    expect(screen.getByTestId("text")).toBeInTheDocument();
    expect(screen.getByText("No products available")).toBeInTheDocument();
  });

  it("should render products inside EmblaSlider when products exist", () => {
    render(<FeaturedProductListing props={{ products: mockProducts }} />);
    expect(screen.getByTestId("site-container")).toBeInTheDocument();
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();

    const offerCards = screen.getAllByTestId("offer-card");
    expect(offerCards).toHaveLength(2);
    expect(offerCards[0]).toHaveTextContent("A1");
    expect(offerCards[1]).toHaveTextContent("A2");
  });

  it("should render message instead of slider when products array is empty", () => {
    render(
      <FeaturedProductListing props={{ products: [], message: "Empty list" }} />
    );
    expect(screen.getByTestId("text")).toBeInTheDocument();
    expect(screen.getByText("Empty list")).toBeInTheDocument();
    expect(screen.queryByTestId("embla-slider")).not.toBeInTheDocument();
  });
});
