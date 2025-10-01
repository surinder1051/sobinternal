import React from "react";
import { render } from "@testing-library/react";
import Banner from "@/templates/localSupplier/_components/Banner";
import { AemHost } from "@/utils/constant";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

jest.mock("@dxp-feed/ui/InnerBannerFull", () => ({
  InnerBannerFull: ({ imageSrc, imageAlt, children }: any) => (
    <div data-testid="inner-banner">
      <img data-testid="banner-image" src={imageSrc} alt={imageAlt} />
      {children}
    </div>
  ),
}));

describe("Banner component", () => {
  const mockProps = {
    image: "/banner.jpg",
    imagealt: "Banner Title",
    description: "<p>This is a banner description.</p>",
  };

  it("renders InnerBannerFull with correct props", () => {
    const { getByTestId, getByText } = render(<Banner props={mockProps} />);
    const image = getByTestId("banner-image");

    expect(image).toHaveAttribute("src", `${AemHost}/banner.jpg`);
    expect(image).toHaveAttribute("alt", "Banner Title");
    expect(getByText("Banner Title")).toBeInTheDocument();
    expect(getByText("This is a banner description.")).toBeInTheDocument();
  });

  it("does not render anything when no props are provided", () => {
    const { queryByTestId } = render(<Banner props={{}} />);
    expect(queryByTestId("inner-banner")).not.toBeInTheDocument();
  });

  it("does not render banner if image is missing even if other props are present", () => {
    const { queryByTestId } = render(
      <Banner props={{ imagealt: "Some Alt", description: "<p>Extra</p>" }} />
    );
    expect(queryByTestId("inner-banner")).not.toBeInTheDocument();
  });

  it("renders InnerBannerFull without crashing when description is missing", () => {
    const propsWithoutDesc = {
      image: "/banner.jpg",
      imagealt: "Only Title",
    };
    const { getByTestId, getByText } = render(<Banner props={propsWithoutDesc} />);
    expect(getByTestId("banner-image")).toBeInTheDocument();
    expect(getByText("Only Title")).toBeInTheDocument();
  });
});
