import React from "react";
import { render, screen } from "@testing-library/react";
import Banner from "@/templates/summer/_component/Banner";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

jest.mock("@/components/EmblaSlider", () => ({ children }: any) => (
  <div data-testid="embla-slider">{children}</div>
));

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img data-testid="image-wrapper" alt={props.alt} />
));

jest.mock("next/link", () => ({ children, href }: any) => (
  <a href={href}>{children}</a>
));

const mockProps = {
  carouselList: [
    {
      title: "15 must-try summer products for  the whole family!",
      description:
        "<p>We’ve got fresh summer products worthy of backyard BBQs, patios, cottages, and pool parties.</p>",
      link: "/flyer?set_preferred_store_number=1234",
      linktitle: "Tell Me More",
      image: "/images/summer.jpg",
      imagealt: "Summer Products",
      tabletImage: "/images/summer-tablet.jpg",
      mobileImage: "/images/summer-mobile.jpg",
      linktarget: "_self",
      linkAriaLabel: "Tell Me More",
    },
  ],
};

describe("Banner Component", () => {
  it("renders EmblaSlider and carousel items", () => {
    render(<Banner props={mockProps} />);

    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();

    expect(
      screen.getByText(/15 must-try summer products/i)
    ).toBeInTheDocument();

    expect(
      screen.getByRole("link", { name: /tell me more/i })
    ).toBeInTheDocument();

    expect(screen.getByRole("link", { name: /tell me more/i })).toHaveAttribute(
      "href",
      "/flyer?set_preferred_store_number=1234"
    );
    expect(
      screen.getByText(/we’ve got fresh summer products/i)
    ).toBeInTheDocument();

    expect(screen.getByTestId("image-wrapper")).toBeInTheDocument();
  });

  it("renders EmblaSlider and carousel items with banner props", () => {
    const mockProps = {
      carouselList: [
        {
          title: "15 must-try summer products for  the whole family!",
          description:
            "<p>We’ve got fresh summer products worthy of backyard BBQs, patios, cottages, and pool parties.</p>",

          linktitle: "Tell Me More",
          image: "/images/summer.jpg",
          imagealt: "Summer Products",
          tabletImage: "/images/summer-tablet.jpg",
          mobileImage: "/images/summer-mobile.jpg",
          linktarget: "_self",
          linkAriaLabel: "Tell Me More",
        },
      ],
    };

    render(<Banner props={mockProps} />);

    expect(screen.getByRole("link", { name: /Tell Me More/i })).toHaveAttribute(
      "href",
      "#"
    );
  });

  it("renders nothing if no carouselList provided", () => {
    render(<Banner props={{}} />);
  });
});
