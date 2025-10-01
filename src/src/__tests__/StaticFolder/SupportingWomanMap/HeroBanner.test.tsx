import React from "react";
import { render, screen } from "@testing-library/react";
import HeroBanner from "@/templates/supporting/_components/HeroBanner";

const mockProps = {
  layout: "rightimage",
  bannerwidth: "fullBanner",
  title: "Safeway Proudly Supports Canadian Entrepreneurs",
  description: "Empowering women-led businesses nationwide.",
  image:
    "/content/dam/empire/sobeys/assets/supporting-women/safewayproudlywoman.jpg",
  tabletimage:
    "/content/dam/empire/sobeys/assets/supporting-women/safeway_proudly_woman.jpg",
  mobileimage:
    "/content/dam/empire/sobeys/assets/supporting-women/safeway-proudly-woman.jpg",
  imagealt: "Safeway Proudly Supports Canadian Entrepreneurs",
  linkType: "plain",
  themeBgColor: "#8A1538",
  textColor: "rgba(255,255,255,1.00)",
  linktarget: "_self",
  linktarget2: "_self",
  columntype: "aemCol-4-8",
  ":type": "empire-shared/components/banner",
};
jest.mock("@dxp-feed/ui/InnerBannerFull", () => ({
  InnerBannerFull: ({ children, imageSrc, imageAlt }: any) => (
    <div data-testid="inner-banner">
      <img src={imageSrc} alt={imageAlt} data-testid="banner-image" />
      {children}
    </div>
  ),
}));

describe("HeroBanner Component", () => {
  it("renders title, description, and image", () => {
    render(<HeroBanner props={mockProps} />);

    expect(
      screen.getByRole("heading", {
        name: /Safeway Proudly Supports Canadian Entrepreneurs/i,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText("Empowering women-led businesses nationwide.")
    ).toBeInTheDocument();

    const images = screen.getAllByAltText(
      /Discover Canadian Women Entrepreneurs/i
    );
    expect(images.length).toBeGreaterThan(0);
    expect(images[0]).toHaveAttribute(
      "src",
      expect.stringContaining(mockProps.tabletimage || mockProps.image)
    );
  });

  // it("renders title, description, and image", () => {
  //   render(<HeroBanner props={mockProps} />);
  //   expect(
  //     screen.getByRole("heading", {
  //       name: "Safeway Proudly Supports Canadian Entrepreneurs",
  //     })
  //   ).toBeInTheDocument();
  //   // expect(
  //   //   screen.getByText("Empowering women-led businesses nationwide")
  //   // ).toBeInTheDocument();
  // });

  it("does not render anything if image is missing", () => {
    const propsWithoutImage = {
      ...mockProps,
      image: null,
      mobileimage: null,
      tabletimage: null,
    };

    render(<HeroBanner props={propsWithoutImage} />);
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(screen.queryByText(/Empowering women/i)).not.toBeInTheDocument();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});
