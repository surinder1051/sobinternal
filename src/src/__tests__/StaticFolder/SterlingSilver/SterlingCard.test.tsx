import React from "react";
import { render, screen } from "@testing-library/react";
import SterlingCards from "@/templates/sterlingSilver/_components/SterlingCards";
import "@/utils/tests/mockSetup";
 
const mockProps = {
  multicards: [
    {
      description:
        "<p>The AAA label refers to the amount of marbling, the fat woven through beef that adds flavour and tenderness. Sterling Silver Premium Beef is cut from the top ⅔ most marbled AAA beef.</p>",
      heading: "The Top 2/3 of AAA. What does it mean?",
      image:
        "/content/dam/empire/safeway/assets/sterling-silver/sterling-silver-premium-beef.jpg",
      imagealt: null,
    },
    {
      description:
        "<p>Treat your family to Sterling Silver premium steaks and roasts for everyday cooking and special occasions.</p>",
      heading: null,
      image:
        "/content/dam/empire/safeway/assets/sterling-silver/sterling-silver-premiums-steaks.jpg",
      imagealt: null,
    },
    {
      description:
        '<p>The Certified Tender* shield means the meat has been certified by the Canadian Beef Grading Agency to be tender and aged perfectly, so you can count on delicious results. You’ll only find this label on select Sterling Silver premium cuts.</p><p>*CBGA certiﬁes that this product meets process requirements for Certiﬁed Tender beef. For more information on Certiﬁed Tender beef visit <a href="https://certifiedtenderbeef.ca/" target="_blank" rel="noopener noreferrer"><b>CertiﬁedTenderBeef.ca.</b></a></p>',
      heading: null,
      image:
        "/content/dam/empire/safeway/assets/sterling-silver/certified-tender.jpg",
      imagealt: null,
    },
  ],
};

const originalWarn = console.warn;
beforeAll(() => {
  console.warn = (...args) => {
    if (
      typeof args[0] === "string" &&
      args[0].includes("Image with src") &&
      args[0].includes('has legacy prop "layout"')
    ) {
      return;
    }
    originalWarn(...args);
  };
});

describe("SterlingCards Component", () => {

  it("renders headings when provided", () => {
    render(<SterlingCards props={mockProps} />);
    expect(
      screen.getByText("The Top 2/3 of AAA. What does it mean?")
    ).toBeInTheDocument();
  });

  it("renders all descriptions", () => {
    render(<SterlingCards props={mockProps} />);

    expect(
      screen.getByText(/Sterling Silver Premium Beef is cut from the top/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(/Treat your family to Sterling Silver premium steaks/i)
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        /The Certified Tender\* shield means the meat has been certified/i
      )
    ).toBeInTheDocument();
  });

  it("renders all cards with images", () => {
    render(<SterlingCards props={mockProps} />);
  });
  it("renders link inside description correctly", () => {
    render(<SterlingCards props={mockProps} />);
    const link = screen.getByRole("link", { name: /CertiﬁedTenderBeef.ca./i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "https://certifiedtenderbeef.ca/");
  });
});
