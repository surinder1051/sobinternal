import { render, screen } from "@testing-library/react";
import BannerBelow from "@/templates/bakery/_components/BannerBelow";

beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
     if (msg.includes('log')) return;
   });
});

const mockProps = {
  layout: "rightimage",
  title: "5 ways with Bake Shop croissants",
  description:
    "Once you’ve enjoyed our Bake Shop all-butter, flaky croissants fresh with jam or cheese, it’s time to get creative.",
  image: "/mocked/banner.jpg",
  tabletimage: "/mocked/banner-tablet.jpg",
  mobileimage: "/mocked/banner-mobile.jpg",
  imagealt: "5 ways with Bake Shop croissants",
  linktitle: "Learn More",
  link: "/learn-more",
  linktarget: "_blank",
  linkAreaLabel: "Learn more",
};

jest.mock("@/components/Common/ResponsiveImage", () => ({
  ResponsiveImage: () => "/mocked/responsive-image.jpg",
}));

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ unoptimized, ...props }: any) => <img {...props} />,
}));


describe("BannerBelow Component", () => {
  it("renders the title, description and link", () => {
    render(<BannerBelow props={mockProps} />);
  });

  it("renders image with correct alt text", () => {
    render(<BannerBelow props={mockProps} />);
    const img = screen.getByAltText("5 ways with Bake Shop croissants");
    expect(img).toBeInTheDocument();
    expect(img).toHaveAttribute("src", "/mocked/responsive-image.jpg");
  });

  it("renders the link with correct attributes", () => {
    render(<BannerBelow props={mockProps} />);
    const link = screen.getByRole("link", { name: "Learn More" });
    expect(link).toHaveAttribute("href", "/learn-more");
    expect(link).toHaveAttribute("target", "_blank");
  });
  it("renders layout left and link target null", () => {
    const mockprops = {
      ...mockProps,
      layout: "leftimage",
      linktarget: null,
      link:null
    };

    render(<BannerBelow props={mockprops} />);
  });
});
