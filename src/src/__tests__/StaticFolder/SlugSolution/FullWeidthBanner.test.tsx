/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import FullWeidthBanner from "@/templates/slugSolution/_components/FullWeidthBanner";

beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
     if (msg.includes('log')) return;
   });
});

jest.mock("@dxp-feed/ui", () => ({
  InnerBannerFull: ({ children, imageSrc, altText }: any) => (
    <div data-testid="mock-inner-banner">
      <img src={imageSrc} alt={altText} data-testid="banner-image" />
      {children}
    </div>
  ),
}));

jest.mock("@/components/Common/ResponsiveImage", () => ({
  ResponsiveImage: jest.fn(() => "mock-image.jpg"),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  convertColor: jest.fn((color) => `converted-${color}`),
  RenderHTML: jest.fn((html) => <div dangerouslySetInnerHTML={{ __html: html }} />),
}));


describe("FullWeidthBanner", () => {
  const mockProps = {
    image: "desktop.jpg",
    mobileimage: "mobile.jpg",
    tabletimage: "tablet.jpg",
    imagealt: "Test Banner",
    title: "Test Banner Title",
    description: "<strong>Test Description</strong>",
    themeBgColor: "red",
    textColor: "white",
    bannerwidth: "fullBanner",
  };

  it("renders the banner with title, image, and description", () => {
    render(<FullWeidthBanner props={mockProps} />);
    
    expect(screen.getByTestId("mock-inner-banner")).toBeInTheDocument();
    expect(screen.getByTestId("banner-image")).toHaveAttribute("src", "mock-image.jpg");
    expect(screen.getByText("Test Banner Title")).toBeInTheDocument();
    expect(screen.getByText("Test Description")).toBeInTheDocument();
  });

  it("applies correct heading level based on bannerwidth", () => {
    const { rerender } = render(<FullWeidthBanner props={mockProps} />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Test Banner Title");

    const nonFullBannerProps = { ...mockProps, bannerwidth: "halfBanner" };
    rerender(<FullWeidthBanner props={nonFullBannerProps} />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("Test Banner Title");
  });

  it("handles missing image gracefully", () => {
    const { container } = render(<FullWeidthBanner props={{}} />);
    expect(container).toBeInTheDocument();
  });
});
