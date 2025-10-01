import React from "react";
import { render, screen } from "@testing-library/react";
import BuyGiftCardsBottom from "@/templates/giftCardBulk/_components/BuyGiftCardsBottom";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

describe("BuyGiftCards Component", () => {
  const mockProps = {
    props: {
      multicards: [
        {
          heading: "Employee Rewards",
          description:
            "<p>Show your appreciation with Empire's grocery gift card - from everyday groceries to a personal treat, this gesture helps employees feel valued.</p>",
        },
        {
          heading: "Customer Loyalty",
          description:
            "<p>Boost repeat business by rewarding customers with our gift cards - a simple 'thank you' that keeps them coming back.</p>",
        },
      ],
    },
  };

  it("renders without crashing", () => {
    render(<BuyGiftCardsBottom {...mockProps} />);
    expect(screen.getByText("Employee Rewards")).toBeInTheDocument();
    expect(screen.getByText("Customer Loyalty")).toBeInTheDocument();
  });

  it("renders the correct number of cards", () => {
    render(<BuyGiftCardsBottom {...mockProps} />);
    const cards = screen.getAllByRole("heading", { level: 3 });
    expect(cards).toHaveLength(2);
  });

  it("renders descriptions with HTML content", () => {
    render(<BuyGiftCardsBottom {...mockProps} />);
    expect(
      screen.getByText(
        /Show your appreciation with Empire's grocery gift card/i
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Boost repeat business by rewarding customers/i)
    ).toBeInTheDocument();
  });
});
