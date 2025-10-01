import React from "react";
import { render, screen } from "@testing-library/react";
import Banner from "@/templates/grillingguidesingle/_components/Banner";
import { AemHost } from "@/utils/constant";

// Mock UI library components
jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children }: any) => <div data-testid="box">{children}</div>,
}));
jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children }: any) => <div data-testid="text">{children}</div>,
}));
jest.mock("@dxp-feed/ui/InnerBannerFull", () => ({
  InnerBannerFull: ({ children, imageSrc }: any) => (
    <div data-testid="inner-banner">
      <img src={imageSrc} alt="mocked" />
      {children}
    </div>
  ),
}));

describe("Banner", () => {
  it("renders with image and heading from props", () => {
    const mockProps = {
      grillingGuideDetails: {
        bannerimage: "/custom-banner.jpg",
        bannerHeading: "Custom Heading",
      },
    };

    render(<Banner props={mockProps} />);

    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", AemHost + "/custom-banner.jpg");
    expect(screen.getByTestId("text")).toHaveTextContent("Custom Heading");
  });

  it("falls back to default image if bannerimage is not provided", () => {
    const mockProps = {
      grillingGuideDetails: {
        bannerHeading: "Default Image Heading",
      },
    };

    render(<Banner props={mockProps} />);

    const image = screen.getByRole("img");
    expect(image).toHaveAttribute("src", "/grillingguidingsingle/guide-to-beef-burgers.jpg");
    expect(screen.getByTestId("text")).toHaveTextContent("Default Image Heading");
  });
});
