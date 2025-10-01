import { render, screen } from "@testing-library/react";
import MinumOrder from "@/templates/giftCardBulk/_components/MinumOrder";

const mockProps = {
  props: {
    ":items": {
      "column-1": {
        ":items": {
          title: {
            text: "Minimum Order Quantities",
          },
          text: {
            text: `<ul><li><b>Physical Gift Cards -</b> Minimum order value $500</li></ul>`,
          },
          title_540061629: {
            text: "Discount Structure",
          },
          text_1983298387: {
            text: `<p>Discounts are applied per order based on the total value of each order:</p>`,
          },
        },
      },
      "column-2": {
        ":items": {
          image: {
            src: "/mock-image.jpg",
            alt: "A picture of Bulk Gift Cards.",
          },
        },
      },
    },
  },
};

jest.mock("@/utils/constant", () => ({
  AemHost: "https://dxp-qa.safeway.ca",
}));

jest.mock("@/components/Common/ResponsiveImage", () => ({
  __esModule: true,
  ResponsiveImage: jest.fn(({ src }) => src),
}));

describe("MinumOrder Component", () => {
  it("renders title, rich text, and image correctly", () => {
    render(<MinumOrder {...mockProps} />);

    // Check title
    expect(
      screen.getByRole("heading", { name: "Minimum Order Quantities" })
    ).toBeInTheDocument();

    // Check paragraph text
    expect(
      screen.getByText(
        "Discounts are applied per order based on the total value of each order:"
      )
    ).toBeInTheDocument();

    const img = screen.getByAltText(
      "A picture of Bulk Gift Cards."
    ) as HTMLImageElement;
    expect(img).toBeInTheDocument();
    expect(img.src).toContain("/mock-image.jpg");
  });
});
