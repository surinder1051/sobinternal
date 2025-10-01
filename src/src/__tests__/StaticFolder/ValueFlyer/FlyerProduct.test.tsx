import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import FlyerProduct from "@/templates/valueflyer/_components/FlyerProduct";
import "@testing-library/jest-dom";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

const mockData = {
  props: {
    cardlist: [
      {
        label: "Meat",
        description:
          "<p>Sterling Silver® Premium Beef, guaranteed fresh in every cut.</p>",
        image:
          "/content/dam/empire/safeway/assets/value-flyer/premium-beef.png",
        imagealt: "Weekly special badge",
      },
      {
        label: "Produce",
        description: "<p>Top-quality produce that's guaranteed fresh.</p>",
        image:
          "/content/dam/empire/safeway/assets/value-flyer/produce-badge.png",
        imagealt: "Save week badge",
      },
    ],
    link1: "/store-locator/",
    linktitle1: "Click for full terms & conditions",
    ariaLabel1: "Click for full terms & conditions",
    target1: "_self",
    bottomdesc: "<p>This is the bottom description.</p>",
    bottomdesc2:
      "<p><b>100% FRESH GUARANTEE</b></p><p>Some more details...</p>",
    columntype: "aemCol-all-3",
    themeBgColor: "rgba(138,21,56,1)",
    textColor: "rgba(255,255,255,1.00)",
    linkType: "plain",
  },
};

describe("FlyerProduct", () => {
  test("renders cards correctly", () => {
    render(<FlyerProduct props={mockData.props} />);
    expect(screen.getByText("Meat")).toBeInTheDocument();
    expect(screen.getByText("Produce")).toBeInTheDocument();
    expect(
      screen.getByText(/Sterling Silver® Premium Beef/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Top-quality produce/)).toBeInTheDocument();
  });

  test("renders bottom description", () => {
    render(<FlyerProduct props={mockData.props} />);
    expect(
      screen.getByText("This is the bottom description.")
    ).toBeInTheDocument();
  });

  test("toggles extra content on link click", () => {
    render(<FlyerProduct props={mockData.props} />);
    const toggleLink = screen.getByText("Click for full terms & conditions");
    expect(toggleLink).toBeInTheDocument();
    const hiddenText = screen.getByText(/100% FRESH GUARANTEE/i);
    const transitionWrapper = hiddenText.closest("div")?.parentElement;
    expect(transitionWrapper).toHaveClass("opacity-0");
    fireEvent.click(toggleLink);
    expect(transitionWrapper).toHaveClass("opacity-100");
  });
  test("renders product images with correct alt text", () => {
    render(<FlyerProduct props={mockData.props} />);
    expect(screen.getByAltText("Weekly special badge")).toBeInTheDocument();
    expect(screen.getByAltText("Save week badge")).toBeInTheDocument();
  });
});
