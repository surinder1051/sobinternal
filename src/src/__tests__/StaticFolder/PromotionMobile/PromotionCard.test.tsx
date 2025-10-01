import React from "react";
import { render, screen } from "@testing-library/react";
import PromotionsCardOffer from "@/templates/promotions/_components/PromotionsCardOffer";

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img src={props.src} alt={props.alt} data-testid="image-wrapper" />
));

// Mock Data
const mockData = {
  props: {
    ":itemsOrder": ["column-1", "column-2", "column-3", "column-4"],
    ":items": {
      "column-1": {
        ":itemsOrder": ["offercards"],
        ":items": {
          offercards: {
            heading: "Personalized offers. Faster Rewards.",
            description:
              "<p>Just tap the Offers tab icon to load digital offers right to your Scene+ Card.</p>",
            image:
              "/content/dam/empire/safeway/assets/promotions/personalizedOffer.jpg",
            icon: "/content/dam/empire/sobeys/assets/icons/bucket-icon.svg",
            themeBgColor: "#000000",
          },
        },
      },
      "column-2": {
        ":itemsOrder": ["offercards_copy"],
        ":items": {
          offercards_copy: {
            heading: "Your weekly flyer. your savings.",
            description:
              "<p>View your local store's weekly flyer for the latest savings.</p>",
            image:
              "/content/dam/empire/safeway/assets/promotions/weekly-flyer.jpg",
            themeBgColor: "#E3111F",
          },
        },
      },
      "column-3": {
        ":itemsOrder": ["offercards_copy"],
        ":items": {
          offercards_copy: {
            heading: "Explore our tastiest recipes",
            description:
              "<p>Check out our recipes that have been created, tested and enjoyed.</p>",
            image:
              "/content/dam/empire/safeway/assets/promotions/recipe-list.jpg",
            themeBgColor: "#8D1238",
          },
        },
      },
      "column-4": {
        ":itemsOrder": ["offercards_copy"],
        ":items": {
          offercards_copy: {
            heading: "List lovers rejoice",
            description:
              "<p>Plan ahead and make multiple shopping lists - plus add ingredients from our recipes directly to your list.</p>",
            image:
              "/content/dam/empire/safeway/assets/promotions/shopping-list.jpg",
            themeBgColor: "#E3111F",
          },
        },
      },
    },
  },
};

describe("PromotionsCardOffer Component", () => {
  it("renders all promotion cards correctly", () => {
    render(<PromotionsCardOffer {...mockData} />);

    expect(screen.getByTestId("site-container")).toBeInTheDocument();
    expect(
      screen.getByText("Personalized offers. Faster Rewards.")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Your weekly flyer. your savings.")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Explore our tastiest recipes")
    ).toBeInTheDocument();
    expect(screen.getByText("List lovers rejoice")).toBeInTheDocument();

    const images = screen.getAllByTestId("image-wrapper");
    expect(images.length).toBeGreaterThanOrEqual(4);
  });

  it("handles empty props gracefully", () => {
    render(<PromotionsCardOffer props={{}} />);
    expect(screen.getByTestId("site-container")).toBeInTheDocument();
  });
});
