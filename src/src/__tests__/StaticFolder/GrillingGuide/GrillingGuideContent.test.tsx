import React from "react";
import { render, screen } from "@testing-library/react";
import GrillingGuidePage from "@/templates/grillingguidesingle/_components/GrillingGuideContent";
import { AemHost } from "@/utils/constant";

// Mock components
jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children }: any) => <div data-testid="box">{children}</div>,
}));
jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
}));
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => <div data-testid="container">{children}</div>,
}));
jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img data-testid="image-wrapper" src={props.src} alt={props.alt} />
));

describe("GrillingGuidePage", () => {
  it("renders guide title, image, and sublink content", () => {
    const mockProps = [
      {
        title: "Guide to Burgers",
        image: "/burger.jpg",
        imagealt: "Burger Image",
        subLinks: [
          {
            label: "Step 1",
            description: "<p>Use fresh ground beef.</p>",
          },
          {
            label: "Step 2",
            description: "<p>Grill to perfection.</p>",
          },
        ],
      },
    ];

    render(<GrillingGuidePage props={mockProps} />);

    // Check title
    expect(screen.getByText("Guide to Burgers")).toBeInTheDocument();

    // Check image
    const image = screen.getByTestId("image-wrapper");
    expect(image).toHaveAttribute("src", AemHost + "/burger.jpg");
    expect(image).toHaveAttribute("alt", "Burger Image");

    // Check subLinks
    expect(screen.getByText("Step 1")).toBeInTheDocument();
    expect(screen.getByText("Step 2")).toBeInTheDocument();
    expect(screen.getByText("Use fresh ground beef.")).toBeInTheDocument();
    expect(screen.getByText("Grill to perfection.")).toBeInTheDocument();
  });
  it("handles empty props gracefully", () => {
  render(<GrillingGuidePage props={[]} />);
  expect(screen.queryByTestId("image-wrapper")).not.toBeInTheDocument();
  expect(screen.queryByText("Guide to Burgers")).not.toBeInTheDocument();
});

it("renders with empty image src if image is missing", () => {
  const mockProps = [
    {
      title: "Guide Without Image",
      imagealt: "No Image Available",
      subLinks: [],
    },
  ];

  render(<GrillingGuidePage props={mockProps} />);

  const image = screen.getByTestId("image-wrapper");
  expect(image).toHaveAttribute("src", "");
  expect(image).toHaveAttribute("alt", "No Image Available");
});

it("applies mt-10 class when only one guide exists", () => {
  const mockProps = [
    {
      title: "Single Guide",
      image: "/single.jpg",
      imagealt: "Single",
      subLinks: [],
    },
  ];

  render(<GrillingGuidePage props={mockProps} />);

  const heading = screen.getByText("Single Guide");
  expect(heading).toHaveClass("mt-10"); // Checks if mt-10 is applied via className string interpolation
});

});
