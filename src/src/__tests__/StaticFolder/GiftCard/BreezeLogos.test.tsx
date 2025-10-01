import React from "react";
import { render, screen } from "@testing-library/react";
import LogosGiftCard from "@/templates/giftCardBreeze/_components/Logos";

jest.mock("@/components/ImageWrapper", () => ({
  __esModule: true,
  default: ({ src, alt }: any) => (
    <img src={src} alt={alt} data-testid="logo-image" />
  ),
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="mock-site-container">{children}</div>
  ),
}));

jest.mock("@/components/Link", () => ({
  __esModule: true,
  default: ({ children, ...props }: any) => <a {...props}>{children}</a>,
}));

jest.mock("@/utils/constant", () => ({
  AemHost: "https://aem-dev.sobeys.com",
}));

describe("LogosGiftCard", () => {
  const mockProps = {
    props: {
      description:
        "<p><b>Our Gift Cards are great for any occasion. With our Gift Cards you have the flexibility to shop at any<br> of our participating banner stores nationally.</b></p>",
      logoimages: [
        {
          link: "https://www.sobeys.com/en/",
          image: "/images/sobeys.svg",
          imagealt: "Sobeys",
          target: "_blank",
          ariaLabel: "Sobeys",
        },
        {
          link: "https://www.safeway.ca/",
          image: "/images/safeway.svg",
          imagealt: "Safeway Logo",
          target: "_blank",
          ariaLabel: "Safeway Logo",
        },
      ],
    },
  };

  it("renders the description HTML", () => {
    render(<LogosGiftCard {...mockProps} />);
    expect(
      screen.getByText(/Our Gift Cards are great for any occasion/i)
    ).toBeInTheDocument();
  });

  it("renders all logo images with correct attributes", () => {
    render(<LogosGiftCard {...mockProps} />);
    const logos = screen.getAllByTestId("logo-image");
    expect(logos).toHaveLength(2);
    expect(logos[0]).toHaveAttribute(
      "src",
      "https://aem-dev.sobeys.com/images/sobeys.svg"
    );
    expect(logos[0]).toHaveAttribute("alt", "Logo");

    expect(logos[1]).toHaveAttribute(
      "src",
      "https://aem-dev.sobeys.com/images/safeway.svg"
    );
    expect(logos[1]).toHaveAttribute("alt", "Logo");
  });

  it("renders logo links with correct href and target", () => {
    render(<LogosGiftCard {...mockProps} />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute("href", "https://www.sobeys.com/en/");
    expect(links[0]).toHaveAttribute("target", "_blank");
    expect(links[0]).toHaveAttribute("aria-label", "Sobeys");

    expect(links[1]).toHaveAttribute("href", "https://www.safeway.ca/");
    expect(links[1]).toHaveAttribute("target", "_blank");
    expect(links[1]).toHaveAttribute("aria-label", "Safeway Logo");
  });

  it("renders logo links with correct href and target is missing", () => {
    const mockProps = {
      props: {
        description:
          "<p><b>Our Gift Cards are great for any occasion. With our Gift Cards you have the flexibility to shop at any<br> of our participating banner stores nationally.</b></p>",
        logoimages: [
          {
            link: null,
            image: "/images/sobeys.svg",
            imagealt: null,
            target: null,
            ariaLabel: null,
          },
        ],
      },
    };
    render(<LogosGiftCard {...mockProps} />);
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "#");
    expect(links[0]).toHaveAttribute("target", "_self");
    expect(links[0]).toHaveAttribute("aria-label", "Logo link");

  });

  it("renders nothing if props are empty", () => {
    const { container } = render(<LogosGiftCard />);
    expect(container.firstChild).toBeNull();
  });

  it("renders nothing if logoimages is not an array", () => {
    const props = { props: { description: "<p>Text</p>", logoimages: null } };
    const { container } = render(<LogosGiftCard {...props} />);
    expect(container.querySelector("img")).toBeNull();
  });
});
