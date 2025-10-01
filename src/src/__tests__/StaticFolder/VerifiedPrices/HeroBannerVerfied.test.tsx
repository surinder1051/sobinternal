/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import HeroBannerVerfied from "@/templates/verifiedprices/_components/HeroBannerVerfied";

jest.mock("@/components/Common/ResponsiveImage", () => ({
  ResponsiveImage: jest.fn(() => "/mock-responsive-image.jpg"),
}));

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img src={props.src} alt={props.alt} />
));

describe("HeroBannerVerfied Component", () => {
  const mockProps = {
    props: {
      src: "/banner-image.jpg",
      alt: "Test Banner Alt",
      mobileImage: "/mobile-banner.jpg",
      tabletImage: "/tablet-banner.jpg",
      componentData: {
        image: {
          "repo:path": "/banner-image.jpg",
        },
      },
    },
  };

  it("should render the ImageWrapper when src is provided", () => {
    render(<HeroBannerVerfied {...mockProps} />);
    const image = screen.getByAltText(/test banner alt/i);

    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "/mock-responsive-image.jpg");
  });

  it("should not render ImageWrapper when src is missing", () => {
    const noImageProps = {
      props: {
        alt: "No Image",
      },
    };

    const { container } = render(<HeroBannerVerfied {...noImageProps} />);
    expect(screen.queryByAltText(/no image/i)).not.toBeInTheDocument();
    expect(container.querySelector("img")).not.toBeInTheDocument();
  });

  it("should render the outer container div always", () => {
    const { container } = render(<HeroBannerVerfied />);
    const outerDiv = container.querySelector("div");
    expect(outerDiv).toBeInTheDocument();
  });
});
