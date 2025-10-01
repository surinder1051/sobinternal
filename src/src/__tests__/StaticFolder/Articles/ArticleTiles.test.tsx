import React from "react";
import { render, screen } from "@testing-library/react";
import ArticleTiles from "@/templates/articles/ArticleSingle/ArticleTile";
import { AemHost } from "@/utils/constant";

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img data-testid="image-wrapper" src={props.src} alt={props.alt} />
));

jest.mock("@/components/Link", () => (props: any) => (
  <a href={props.href} target={props.target} aria-label={props["aria-label"]}>
    {props.children}
  </a>
));

jest.mock("@/utils/constant", () => ({
  AemHost: "https://cdn.test.com",
}));

describe("ArticleTiles", () => {
  const mockTiles = [
    {
      heroimagePosition: "left",
      heroBannerimagePath: "/images/img1.jpg",
      heroBannerTitle: "Test Title 1",
      heroBannerdescription: "<p>Test description 1</p>",
      ctaUrl: "https://example.com/1",
      ctaText: "Read More",
    },
    {
      heroimagePosition: "right",
      heroBannerimagePath: "/images/img2.jpg",
      heroBannerTitle: "Test Title 2",
      heroBannerdescription: "<p>Test description 2</p>",
      // No CTA in second tile
    },
  ];

  it("renders all tiles", () => {
    render(<ArticleTiles tiles={mockTiles} />);
    expect(screen.getAllByTestId("image-wrapper")).toHaveLength(2);
    expect(screen.getByText("Test Title 1")).toBeInTheDocument();
    expect(screen.getByText("Test Title 2")).toBeInTheDocument();
    expect(screen.getByText("Read More")).toBeInTheDocument();
    expect(screen.getByLabelText("Learn More")).toHaveAttribute("href", "https://example.com/1");
  });

  it("renders HTML from heroBannerdescription", () => {
    render(<ArticleTiles tiles={mockTiles} />);
    expect(screen.getByText("Test description 1")).toBeInTheDocument();
    expect(screen.getByText("Test description 2")).toBeInTheDocument();
  });

  it("does not render button if ctaUrl is missing", () => {
    render(<ArticleTiles tiles={mockTiles} />);
  
     expect(screen.getByText("Read More")).toBeInTheDocument();
  
     expect(screen.getByRole("link", { name: "Learn More" })).toHaveAttribute("href", "https://example.com/1");
  
     expect(screen.getAllByRole("link", { name: "Learn More" })).toHaveLength(1);
  
     expect(screen.queryAllByText("Read More")).toHaveLength(1);
  });
  
});
