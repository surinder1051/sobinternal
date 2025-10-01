import React from "react";
import { render, screen } from "@testing-library/react";
import PromotionBanner from "@/templates/promotions/_components/PromotionsBanner";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img data-testid="image-wrapper" src={props.src} alt={props.alt} />
));

jest.mock("@/components/Link", () => (props: any) => (
  <a
    data-testid="link"
    href={props.href}
    aria-label={props["aria-label"]}
    target={props.target}
  >
    {props.children}
  </a>
));

const mockData = {
  appimagelist: [
    {
      link: "https://apps.apple.com/ca/app/safeway/id1192758054",
      image: "/content/dam/empire/safeway/assets/promotions/appstore.svg",
      imagealt: "App Store",
      target: "_blank",
      ariaLabel: "Download on the App Store",
    },
    {
      link: "https://play.google.com/store/apps/details?id=ca.safeway.app",
      image: "/content/dam/empire/safeway/assets/promotions/google-play.svg",
      imagealt: "Google Play",
      target: "_blank",
      ariaLabel: "Get it on Google Play",
    },
  ],
  title: "Everything you love about Safeway on the go!",
  description: "<h2>Download the Safeway Mobile App today.</h2>\r\n",
  image: "/content/dam/empire/safeway/assets/promotions/safeway-mobile-app.svg",
  imagealt: "Everything you love about Safeway on the go!",
};

describe("PromotionBanner Component", () => {
  it("renders the banner title and description correctly", () => {
    render(<PromotionBanner props={mockData} />);
    expect(
      screen.getByText("Everything you love about Safeway on the go!")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Download the Safeway Mobile App today.")
    ).toBeInTheDocument();
  });

  it("renders app image links correctly", () => {
    render(<PromotionBanner props={mockData} />);

    const links = screen.getAllByTestId("link");
    expect(links).toHaveLength(2);

    // Validate each link and image
    expect(links[0]).toHaveAttribute(
      "href",
      "https://apps.apple.com/ca/app/safeway/id1192758054"
    );
    expect(links[0]).toHaveAttribute("aria-label", "Download on the App Store");

    expect(links[1]).toHaveAttribute(
      "href",
      "https://play.google.com/store/apps/details?id=ca.safeway.app"
    );
    expect(links[1]).toHaveAttribute("aria-label", "Get it on Google Play");

    const images = screen.getAllByTestId("image-wrapper");
    expect(images[0]).toHaveAttribute(
      "src",
      expect.stringContaining("appstore.svg")
    );
    expect(images[0]).toHaveAttribute("alt", "App Store");

    expect(images[1]).toHaveAttribute(
      "src",
      expect.stringContaining("google-play.svg")
    );
    expect(images[1]).toHaveAttribute("alt", "Google Play");
  });

  it("renders the main banner image", () => {
    render(<PromotionBanner props={mockData} />);

    const bannerImages = screen.getAllByTestId("image-wrapper");

    // The last image is the main banner image
    expect(bannerImages[bannerImages.length - 1]).toHaveAttribute(
      "src",
      expect.stringContaining("safeway-mobile-app.svg")
    );
    expect(bannerImages[bannerImages.length - 1]).toHaveAttribute(
      "alt",
      "Banana Image"
    );
  });

  it("renders correctly when appimagelist is empty", () => {
    const modifiedData = { ...mockData, appimagelist: [] };

    render(<PromotionBanner props={modifiedData} />);

    // Ensure that app image links are not rendered
    expect(screen.queryByTestId("link")).not.toBeInTheDocument();

    // The banner should still render the title and main image
    expect(
      screen.getByText("Everything you love about Safeway on the go!")
    ).toBeInTheDocument();
  });

  it("handles missing props gracefully", () => {
    render(<PromotionBanner props={undefined} />);

    // Ensure that component doesn't crash and renders container
    expect(screen.getByTestId("site-container")).toBeInTheDocument();
  });
});
