import React from "react";
import { render, screen } from "@testing-library/react";
import Banner from "@/templates/foodhero/_components/Banner";

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});
jest.mock("@/components/Common/ResponsiveImage", () => ({
  ResponsiveImage: jest.fn(() => "/mocked-image.jpg"),
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, ...props }: any) => <h1 {...props}>{children}</h1>,
}));

describe("Banner component", () => {
  const mockProps = {
    layout: "rightimage",
    bannerwidth: "fullBanner",
    title: "Help reduce food waste at Safeway with FoodHero",
    image:
      "/content/dam/empire/sobeys/assets/foodhero/foodhero_more-savings-less_waste.jpg",
    tabletimage:
      "/content/dam/empire/sobeys/assets/foodhero/foodhero_banner.jpg",
    mobileimage:
      "/content/dam/empire/sobeys/assets/foodhero/foodhero-banner.jpg",
    linkType: "plain",
    themeBgColor: "#8A1538",
    textColor: "rgba(255,255,255,1.00)",
    linktarget: "_self",
    linktarget2: "_self",
    columntype: "aemCol-4-8",
    ":type": "empire-shared/components/banner",
  };

  test("renders banner with image and title", () => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    render(<Banner props={mockProps} />);

    const images = screen.getAllByAltText("foodhero-banner");
    expect(images.length).toBeGreaterThan(0);

    const title = screen.getByText(
      "Help reduce food waste at Safeway with FoodHero"
    );
    expect(title).toBeInTheDocument();
  });

  test("does not render anything if ResponsiveImage returns null", () => {
    const originalResponsiveImage = jest.requireMock(
      "@/components/Common/ResponsiveImage"
    ).ResponsiveImage;
    originalResponsiveImage.mockImplementationOnce(() => null);

    const { container } = render(<Banner props={mockProps} />);
    expect(container).toBeEmptyDOMElement();
  });
});
