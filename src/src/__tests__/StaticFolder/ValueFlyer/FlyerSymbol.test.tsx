import React from "react";
import { render, screen } from "@testing-library/react";
import FlyerSymbol from "@/templates/valueflyer/_components/FlyerSymbol";

const mockData = {
  props: {
    cardlist: [
      {
        label: "Spotlight on weekly specials",
        image:
          "/content/dam/empire/safeway/assets/value-flyer/weekly-special-badge.svg",
        imagealt: "Weekly special badge",
      },
      {
        label: "Amazing limited time price",
        image:
          "/content/dam/empire/safeway/assets/value-flyer/save-week-badge.svg",
        imagealt: "Save week badge",
      },
      {
        label: "Save when you stock up on more!",
        image:
          "/content/dam/empire/safeway/assets/value-flyer/buymore-badge.svg",
        imagealt: "buymore badge",
      },
      {
        label: "Extended offer for 4+ weeks",
        image: "/content/dam/empire/safeway/assets/value-flyer/offer-badge.svg",
        imagealt: "Offer badge",
      },
    ],
    themeBgColor: "#FED109",
    textColor: "#000000",
  },
};

describe("FlyerSymbol", () => {
  test("renders all cards with labels and fallback image alt", () => {
    render(<FlyerSymbol props={mockData.props} />);

    expect(
      screen.getByText("Spotlight on weekly specials")
    ).toBeInTheDocument();
    expect(screen.getByText("Amazing limited time price")).toBeInTheDocument();
    expect(
      screen.getByText("Save when you stock up on more!")
    ).toBeInTheDocument();
    expect(screen.getByText("Extended offer for 4+ weeks")).toBeInTheDocument();
    const images = screen.getAllByAltText("product");
    expect(images.length).toBe(4);
  });
});
