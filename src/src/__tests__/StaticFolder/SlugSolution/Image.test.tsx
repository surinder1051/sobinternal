/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import Image from "@/templates/slugSolution/_components/Image";
import ImageWrapper from "@/components/ImageWrapper";

// ✅ Mock ResponsiveImage with manual override
jest.mock("@/components/Common/ResponsiveImage", () => ({
  __esModule: true,
  ResponsiveImage: jest.fn(),
}));
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";

// ✅ Mock ImageWrapper to a simple img
jest.mock("@/components/ImageWrapper", () => ({
  __esModule: true,
  default: jest.fn(({ src, alt }) => (
    <img data-testid="mock-image-wrapper" src={src} alt={alt} />
  )),
}));

describe("Image Component", () => {
  beforeEach(() => {
    (ResponsiveImage as jest.Mock).mockClear();
    (ImageWrapper as jest.Mock).mockClear();
  });

  it("should render the image using ResponsiveImage result", () => {
    (ResponsiveImage as jest.Mock).mockReturnValue("test-image.jpg");

    const props = {
      mobileImage: "mobile.jpg",
      tabletImage: "tablet.jpg",
      src: "desktop.jpg",
      alt: "Test Banner",
      componentData: {
        image: {
          "repo:path": "content/dam/test-image.jpg",
        },
      },
    };

    render(<Image props={props} />);

    expect(ResponsiveImage).toHaveBeenCalledWith({
      mobileImage: props.mobileImage,
      tabletImage: props.tabletImage,
      src: props.src,
      imagePath: props.componentData.image["repo:path"],
    });

    const img = screen.getByTestId("mock-image-wrapper");
    expect(img).toHaveAttribute("src", "test-image.jpg");
    expect(img).toHaveAttribute("alt", "Test Banner");
  });

  it("should fallback to default alt text when no alt is provided", () => {
    (ResponsiveImage as jest.Mock).mockReturnValue("fallback-image.jpg");

    const props = {
      src: "desktop.jpg",
      componentData: {
        image: {
          "repo:path": "content/dam/test-image.jpg",
        },
      },
    };

    render(<Image props={props} />);

    const img = screen.getByTestId("mock-image-wrapper");
    expect(img).toHaveAttribute("alt", "Banner");
  });
});
