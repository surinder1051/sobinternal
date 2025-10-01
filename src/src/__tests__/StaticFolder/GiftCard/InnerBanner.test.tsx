import React from "react";
import { render, screen } from "@testing-library/react";
import GiftCardBanner from "@/templates/giftCard/_components/innerBanner";

// ✅ FIXED: Updated ResponsiveImage mock to return undefined if no image is present
jest.mock("@/components/Common/ResponsiveImage", () => ({
  ResponsiveImage: jest.fn(({ src, mobileImage, tabletImage }) => {
    return src || mobileImage || tabletImage || undefined;
  }),
}));

// ✅ Mock InnerBannerFull to simulate real behavior
jest.mock("@dxp-feed/ui/InnerBannerFull", () => ({
  InnerBannerFull: ({ children, imageSrc, imageAlt }: any) => (
    <div data-testid="inner-banner">
      <img data-testid="banner-img" src={imageSrc} alt={imageAlt} />
      <div>{children}</div>
    </div>
  ),
}));

describe("GiftCardBanner", () => {
  const mockBannerData = {
    props: {
      layout: "rightimage",
      bannerwidth: "fullBanner",
      title: "Gift Cards for every occasion",
      image: "/adobe/dynamicmedia/deliver/dm-aid--9f90ebaa-9d19-4fe1-919b-af8f21bc8edc/Gift_Cardsfor_every-occasion.jpg.webp?preferwebp=true",
      tabletimage: "/adobe/dynamicmedia/deliver/dm-aid--e4f397e5-9b64-499b-8f19-4a5c684cf0ca/Gift_Cards_for-every-occasion.jpg.webp?preferwebp=true",
      mobileimage: "/adobe/dynamicmedia/deliver/dm-aid--0bfc8512-e7a2-410a-848a-ddf3828aa5dc/Gift_Cards_for_every-occasion.jpg.webp?preferwebp=true",
      imagealt: "Gift Cards for every occasion",
    },
  };

  it("renders title and banner image with alt text correctly", () => {
    render(<GiftCardBanner {...mockBannerData} />);
    expect(screen.getByText("Gift Cards for every occasion")).toBeInTheDocument();

    const img = screen.getByTestId("banner-img");
    expect(img).toHaveAttribute("src", mockBannerData.props.image);
    expect(img).toHaveAttribute("alt", "Gift Cards for every occasion");
  });

  it("renders fallback alt text if imagealt is missing", () => {
    const modifiedProps = {
      props: {
        ...mockBannerData.props,
        imagealt: undefined, // Simulate missing imagealt
      },
    };
    render(<GiftCardBanner {...modifiedProps} />);
    const img = screen.getByTestId("banner-img");
    expect(img).toHaveAttribute("alt", "Banner Image");
  });

  it("does not render InnerBannerFull if no image is available", () => {
    const noImageProps = {
      props: {
        title: "Gift Cards without image",
      },
    };
    render(<GiftCardBanner {...noImageProps} />);
    expect(screen.queryByTestId("inner-banner")).not.toBeInTheDocument();
  });

  it("renders nothing if no props are provided", () => {
    render(<GiftCardBanner />);
    expect(screen.queryByTestId("inner-banner")).not.toBeInTheDocument();
  });
});
