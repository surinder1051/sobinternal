import React from "react";
import { render, screen } from "@testing-library/react";
import BuyGiftCards from "@/templates/giftCard/_components/BuyGiftCards";

jest.mock("@/components/ImageWrapper", () => {
  return {
    __esModule: true,
    default: ({ src, alt }: any) => (
      <img data-testid="mock-image" src={src} alt={alt} />
    ),
  };
});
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

const mockProps = {
  props: {
    ":items": {
      "column-1": {
        ":items": {
          bscards: {
            heading: "Buy e-Gift Cards",
            description: "<p>Send a thoughtful gift in just a few clicks.</p>",
            ctaList: [
              {
                link: "https://example.com/buy-now",
                linkTitle: "Buy Now",
                ariaLabel: "Buy Now",
                linkType: "themeBtn",
                target: "_blank",
              },
              {
                link: "https://example.com/explore",
                linkTitle: "Explore More",
                ariaLabel: "Explore More",
                linkType: "themeBtnWhite",
                target: "_blank",
              },
            ],
          },
        },
      },
      "column-2": {
        ":items": {
          bscards_copy: {
            heading: "Buy in Bulk",
            description: "<p>Get discounts on large gift card purchases.</p>",
            ctaList: [
              {
                link: "https://example.com/bulk-buy",
                linkTitle: "Buy Now",
                ariaLabel: "Buy Now",
                linkType: "themeBtn",
                target: "_self",
              },
              {
                link: "/bulk-discount-info",
                linkTitle: "Explore More",
                ariaLabel: "Explore More",
                linkType: "themeBtnWhite",
                target: "_self",
              },
            ],
          },
        },
      },
    },
  },
};
describe("BuyGiftCards Component", () => {
  it("renders the gift card sections correctly", () => {
    render(<BuyGiftCards props={mockProps.props} />);
    expect(screen.getByText("Buy e-Gift Cards")).toBeInTheDocument();
    expect(screen.getByText("Buy in Bulk")).toBeInTheDocument();

    expect(
      screen.getByText("Send a thoughtful gift in just a few clicks.")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Get discounts on large gift card purchases.")
    ).toBeInTheDocument();

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(4);
    expect(links[0]).toHaveAttribute("href", "https://example.com/buy-now");
    expect(links[1]).toHaveAttribute("href", "https://example.com/explore");
    expect(links[2]).toHaveAttribute("href", "https://example.com/bulk-buy");
    expect(links[3]).toHaveAttribute("href", "/bulk-discount-info");

    expect(links[0]).toHaveAttribute("aria-label", "Buy Now");
    expect(links[1]).toHaveAttribute("aria-label", "Explore More");
    expect(links[2]).toHaveAttribute("aria-label", "Buy Now");
    expect(links[3]).toHaveAttribute("aria-label", "Explore More");
  });

  it("renders the gift card ctaList sections if link title terget aria-label missing", () => {
    const mockProps = {
      props: {
        ":items": {
          "column-1": {
            ":items": {
              bscards: {
                heading: "Buy e-Gift Cards",
                description:
                  "<p>Send a thoughtful gift in just a few clicks.</p>",
                ctaList: [
                  {
                    linkType: "themeBtn",
                  },
                ],
              },
            },
          },
        },
      },
    };
    render(<BuyGiftCards props={mockProps.props} />);
    expect(screen.getByText("Buy e-Gift Cards")).toBeInTheDocument();

    expect(
      screen.getByText("Send a thoughtful gift in just a few clicks.")
    ).toBeInTheDocument();

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "#");
    expect(links[0]).toHaveAttribute("target", "_self");
  });

  it("does not render a column when bscards and bscards_copy are missing", () => {
    const incompleteProps = {
      props: {
        ":items": {
          "column-1": {
            ":items": {
              // No bscards or bscards_copy
            },
          },
        },
      },
    };

    const { container } = render(<BuyGiftCards props={incompleteProps} />);
    expect(container.querySelector(".card")).toBeNull();
  });

  it("does not render a column when bscards and bscards_copy are missing", () => {
    const incompleteProps = {
      props: {},
    };

    const { container } = render(<BuyGiftCards props={incompleteProps} />);
    expect(container.querySelector(".card")).toBeNull();
  });

  it("skips columns with no bscards or bscards_copy", () => {
    const mockProps = {
      props: {
        ":items": {
          "column-3": {
            ":items": {},
          },
        },
      },
    };
    const { container } = render(<BuyGiftCards props={mockProps} />);
    expect(container).toBeInTheDocument();
  });
  it("does not render CTA section if ctaList is missing or empty", () => {
    const noCTAProps = {
      props: {
        ":items": {
          "column-1": {
            ":items": {
              bscards: {
                heading: "No CTAs Here",
                description: "<p>No buttons to show.</p>",
                // No ctaList
              },
            },
          },
        },
      },
    };

    render(<BuyGiftCards props={noCTAProps} />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
  
});
