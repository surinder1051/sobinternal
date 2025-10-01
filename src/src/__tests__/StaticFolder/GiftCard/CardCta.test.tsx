import React from "react";
import { render, screen } from "@testing-library/react";
import CardCta from "@/templates/giftCardBulk/_components/CardCta";

describe("CardCta Component", () => {
  const mockProps = {
    props: {
      ":items": {
        "column-1": {
          ":items": {
            bscards: {
              heading:
                "Get started today by completing the online bulk gift card ordering form powered by our Gift Card partner UGO Mobile Solutions.",
              ctaList: [
                {
                  link: "https://www.sobeysincgiftcards.com/ui/en/account/login?utm_source=safeway&utm_medium=referral&utm_campaign=fy25_aw24_giftcard",
                  linkTitle: "Buy Bulk Now",
                  ariaLabel: "Buy Bulk Now",
                  linkType: "themeBtn",
                  target: "_blank",
                },
              ],
            },
          },
        },
        "column-2": {
          ":items": {
            bscards_copy: {
              heading: "Have questions about our Bulk Gift Cards?",
              ctaList: [
                {
                  link: "https://www.sobeysincgiftcards.com/ui/en/help-support/faq?utm_source=safeway&utm_medium=referral&utm_campaign=fy25_aw24_giftcard",
                  linkTitle: "Bulk Card FAQ’s",
                  ariaLabel: "Bulk Card FAQ’s",
                  linkType: "themeBtn",
                  target: "_blank",
                },
              ],
            },
          },
        },
      },
    },
  };

  it("renders the correct headings and CTA buttons", () => {
    render(<CardCta {...mockProps} />);

    // Check for headings
    expect(
      screen.getByText(
        /Get started today by completing the online bulk gift card/i
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Have questions about our Bulk Gift Cards\?/i)
    ).toBeInTheDocument();

    // Check for CTA buttons by role and label
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(2);

    expect(links[0]).toHaveAttribute(
      "href",
      "https://www.sobeysincgiftcards.com/ui/en/account/login?utm_source=safeway&utm_medium=referral&utm_campaign=fy25_aw24_giftcard"
    );
    expect(links[0]).toHaveTextContent("Buy Bulk Now");

    expect(links[1]).toHaveAttribute(
      "href",
      "https://www.sobeysincgiftcards.com/ui/en/help-support/faq?utm_source=safeway&utm_medium=referral&utm_campaign=fy25_aw24_giftcard"
    );
    expect(links[1]).toHaveTextContent("Bulk Card FAQ’s");
  });

  it("renders the gift card ctaList sections if link title terget aria-label missing", () => {
    const mockProps = {
      props: {
        ":items": {
          "column-1": {
            ":items": {
              bscards: {
                heading: "Buy e-Gift Cards",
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
    render(<CardCta {...mockProps} />);
    expect(screen.getByText("Buy e-Gift Cards")).toBeInTheDocument();

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute("href", "#");
    expect(links[0]).toHaveAttribute("target", "_self");
  });
});
