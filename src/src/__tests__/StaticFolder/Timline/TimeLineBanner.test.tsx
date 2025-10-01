import { render, screen } from "@testing-library/react";
import TimeLineBanner from "@/templates/timeline/_components/TimeLineBanner";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";

beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
     if (msg.includes('not wrapped in act')) return;
   });
});

jest.mock("@/components/Common/ResponsiveImage", () => ({
  ResponsiveImage: jest.fn().mockReturnValue("/mocked/image.jpg"),
}));

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img data-testid="image-wrapper" {...props} />
));

const mockProps = {
  mobileImage: "/mock/mobile.jpg",
  tabletImage: "/mock/tablet.jpg",
  width: "1920",
  height: "350",
  alt: "History Banner",
  componentData: {
    image: {
      "repo:path": "/content/dam/image.jpg",
    },
  },
};

describe("TimeLineBanner", () => {
  it("renders without crashing", () => {
    render(<TimeLineBanner props={mockProps} />);
    // const image = screen.getByTestId("image-wrapper");
    // expect(image).toBeInTheDocument();
  });

  // it("passes correct props to ImageWrapper", () => {
  //   render(<TimeLineBanner props={mockProps} />);
  //   const image = screen.getByTestId("image-wrapper");
  //   expect(image).toHaveAttribute("src", "/mocked/image.jpg");
  //   expect(image).toHaveAttribute("alt", "History Banner");
  //   expect(image).toHaveAttribute("width", "1920");
  //   expect(image).toHaveAttribute("height", "350");
  // });

  // it("uses fallback alt when alt is not provided", () => {
  //   const propsWithoutAlt = { ...mockProps, alt: undefined };
  //   render(<TimeLineBanner props={propsWithoutAlt} />);
  //   const image = screen.getByTestId("image-wrapper");
  //   expect(image).toHaveAttribute("alt", "canada flag sobeys");
  // });

  // it("calls ResponsiveImage with correct arguments", () => {
  //   render(<TimeLineBanner props={mockProps} />);
  //   expect(ResponsiveImage).toHaveBeenCalledWith({
  //     mobileImage: "/mock/mobile.jpg",
  //     tabletImage: "/mock/tablet.jpg",
  //     src: { "repo:path": "/content/dam/image.jpg" },
  //     imagePath: "/content/dam/image.jpg",
  //   });
  // });
});
