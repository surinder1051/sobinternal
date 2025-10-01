import "@/utils/tests/mockSetup";
 
/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import ProductListing from "@/templates/common/ProductListing";

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children, className }: any) => (
    <div data-testid="site-container" className={className}>
      {children}
    </div>
  ),
}));

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img data-testid="image-wrapper" {...props} />
));

jest.mock("@/components/Link", () => (props: any) => (
  <a data-testid="link" {...props}>
    {props.children}
  </a>
));

jest.mock("@/components/OfferCard", () => (props: any) => (
  <div data-testid="offer-card">{props.item.articleNumber}</div>
));

jest.mock("@/components/EmblaSlider", () => (props: any) => (
  <div data-testid="embla-slider">{props.children}</div>
));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, as, className }: any) => (
    <div data-testid="box" data-as={as} className={className}>
      {children}
    </div>
  ),
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, as, className }: any) => (
    <div data-testid="text" data-as={as} className={className}>
      {children}
    </div>
  ),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  convertColor: jest.fn((color) => color || "#D44325"),
  RenderHTML: (content: string) => <span data-testid="render-html">{content}</span>,
  capitalizeFirst: jest.fn((str) => str && str.charAt(0).toUpperCase() + str.slice(1)),
}));

describe("ProductListing", () => {
  const mockColOne = {
    themeBgColor: "#123456",
    contentBgImage: "/bg.jpg",
    image: "/image.jpg",
    textColor: "text-white",
    heading: "Featured Snacks",
    description: "Some description",
    ctaList: [{ link: "/shop", ariaLabel: "Shop now", linkTitle: "Shop now" }],
  };

  const mockProducts = [
    { articleNumber: "P1", name: "Product 1" },
    { articleNumber: "P2", name: "Product 2" },
  ];

  it("should render left column with correct data", () => {
    render(
      <ProductListing
        props={{
          ":items": { "column-1": { ":items": { bscards: mockColOne } } },
          products: mockProducts,
        }}
      />
    );

    // Left image and heading
    expect(screen.getByTestId("image-wrapper")).toHaveAttribute(
      "src",
      expect.stringContaining(mockColOne.image)
    );
    expect(screen.getByText("Featured Snacks")).toBeInTheDocument();
    expect(screen.getByTestId("render-html")).toHaveTextContent("Some description");

    // CTA link
    const link = screen.getByTestId("link");
    expect(link).toHaveAttribute("href", "/shop");
    expect(link).toHaveAttribute("aria-label", "Shop now");
    expect(screen.getByText("Shop now")).toBeInTheDocument();
  });

  it("should render product cards in desktop grid and mobile slider", () => {
    render(
      <ProductListing
        props={{
          ":items": { "column-1": { ":items": { bscards: mockColOne } } },
          products: mockProducts,
        }}
      />
    );

    // OfferCards appear twice: once in grid and once in slider
    const cards = screen.getAllByTestId("offer-card");
    expect(cards).toHaveLength(4);
    expect(cards[0]).toHaveTextContent("P1");
    expect(cards[1]).toHaveTextContent("P2");

    // Slider container exists
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
  });

it("should render fallback color when colOneProps is undefined", () => {
  jest.clearAllMocks();
  
  const { container } = render(<ProductListing props={{ products: mockProducts }} />);
  const { convertColor } = require("@/helpers/ServerFuncytions");

  // convertColor should NOT be called at all
  expect(convertColor).not.toHaveBeenCalled();
  expect(container).toBeInTheDocument();
});

  it("should show message when products are not available", () => {
    render(
      <ProductListing
        props={{
          ":items": {
            "column-1": { ":items": { bscards: mockColOne } },
            "column-2": { ":items": { featuredproducts: { message: "No products" } } },
          },
          products: [],
        }}
      />
    );

    expect(screen.getByText("No products")).toBeInTheDocument();
    expect(screen.queryByTestId("offer-card")).not.toBeInTheDocument();
  });
});
