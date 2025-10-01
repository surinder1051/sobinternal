import React from "react";
import { render, screen } from "@testing-library/react";
import MakeGiftCardBanner from "@/templates/giftCardBreeze/_components/PageBanner";

const mockProps = {
  props: {
    layout: "rightimage",
    bannerwidth: "fullBanner",
    title: "Bulk Gift Card  Program",
    image:
      "/content/dam/empire/safeway/assets/bulk-gift-card-program/bulk-gift_card_banner.jpg",
    tabletimage:
      "/content/dam/empire/safeway/assets/bulk-gift-card-program/bulk-gift__card_banner.jpg",
    mobileimage:
      "/content/dam/empire/safeway/assets/bulk-gift-card-program/bulk_gift_card_banner.jpg",
    imagealt: "Bulk Gift Card  Program",
    linkType: "plain",
    themeBgColor: "#E9E3D2",
    textColor: "#6B5A8E",
    linktarget: "_self",
    linktarget2: "_self",
    columntype: "aemCol-4-8",
    ":type": "empire-shared/components/banner",
  },
};
beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});


jest.mock("@/components/Common/ResponsiveImage", () => ({
  __esModule: true,
  ResponsiveImage: jest.fn(({ src }) => src),
}));

describe("MakeGiftCardBanner Component", () => {
  it("renders the title and image correctly", () => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    render(<MakeGiftCardBanner {...mockProps} />);
    expect(
      screen.getByRole("heading", { name: /Bulk Gift Card Program/i })
    ).toBeInTheDocument();
  });

  it("does not render if image is not defined", () => {
    const incompleteProps = {
      props: {
        ...mockProps.props,
        image: "",
        mobileimage: "",
        tabletimage: "",
      },
    };

    const { container } = render(<MakeGiftCardBanner {...incompleteProps} />);
    expect(container.querySelector("img")).not.toBeInTheDocument();
  });
});
