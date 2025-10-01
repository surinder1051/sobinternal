/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import Banner from "@/templates/sterlingSilver/_components/Banner";

// Mock dependencies
jest.mock("@/components/Common/ResponsiveImage", () => ({
  ResponsiveImage: jest.fn(() => "/mocked/image.jpg"),
}));

jest.mock("@/templates/common/ToastMessage", () => ({
  __esModule: true,
  default: () => <div data-testid="toast-message">Mock Toast</div>,
}));

jest.mock("@dxp-feed/ui/InnerBannerFull", () => ({
  InnerBannerFull: ({ children, imageSrc, imageAlt }: any) => (
    <div data-testid="inner-banner">
      <img data-testid="banner-img" src={imageSrc} alt={imageAlt} />
      <div>{children}</div>
    </div>
  ),
}));

// Sample mock data (roatdata)
const mockProps = {
  layout: "rightimage",
  bannerwidth: "fullBanner",
  title: "Sterling Silver<sup>®</sup> Premium Beef",
  description: "Sterling Silver Premium Beef description",
  image:
    "/content/dam/empire/sobeys/assets/sterling-silver/sterling-silver.jpg",
  tabletimage:
    "/content/dam/empire/sobeys/assets/sterling-silver/sterling_silver.jpg",
  mobileimage:
    "/content/dam/empire/sobeys/assets/sterling-silver/sterling-silver-.jpg",
  imagealt: "Sterling Silver® Premium Beef",
  linkType: "plain",
  themeBgColor: "rgba(0,61,42,1)",
  textColor: "rgba(255,255,255,1.00)",
  linktarget: "_self",
  linktarget2: "_self",
  columntype: "aemCol-4-8",
  ":type": "empire-shared/components/banner",
};

describe("Banner", () => {
  it("renders banner with image, title, description, and ToastMessage", () => {
    render(<Banner props={mockProps} />);
    expect(screen.getByTestId("toast-message")).toBeInTheDocument();
    const img = screen.getByTestId("banner-img");
    expect(img).toHaveAttribute("src", "/mocked/image.jpg");
    expect(img).toHaveAttribute("alt", mockProps.title);
    expect(screen.getByRole("heading", { level: 1 })).toContainHTML(
      "Sterling Silver<sup>®</sup> Premium Beef"
    );
  });

  it("renders without description, and ToastMessage", () => {
    const mockProp = {
      ...mockProps,
      title: null,
      description: null,
    };

    render(<Banner props={mockProp} />);
    expect(screen.getByTestId("toast-message")).toBeInTheDocument();
    const img = screen.getByTestId("banner-img");
    expect(img).toHaveAttribute("src", "/mocked/image.jpg");
  });
});
