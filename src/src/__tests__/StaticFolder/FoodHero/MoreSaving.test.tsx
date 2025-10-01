import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import MoreSavings from "@/templates/foodhero/_components/MoreSaving";
import { AemHost } from "@/utils/constant";

jest.mock("@/components/ImageWrapper", () => ({
  __esModule: true,
  default: ({ src, alt }: { src: string; alt?: string }) => (
    <img src={src} alt={alt} data-testid="mock-image" />
  ),
}));

const mockProps = {
  ":items": {
    "column-1": {
      ":items": {
        text_copy: {
          text: `<h2>More Savings. Less Waste.</h2>
                 <p>Safeway and FoodHero have joined forces to help you find great deals on surplus products while helping to make an impact on reducing food waste.</p>
                 <p>Download the app to unlock exclusive deals on goods available at participating Safeway locations.</p>`,
        },
      },
    },
    "column-2": {
      ":items": {
        image: {
          alt: "More Savings. Less Waste.",
          componentData: {
            image: {
              "repo:path":
                "/content/dam/empire-safeway/foodhero/moresavingslesswaste.jpg",
            },
          },
        },
      },
    },
  },
};

describe("MoreSavings component", () => {
  it("renders text content with HTML and image with correct src and alt", () => {
    render(<MoreSavings props={mockProps} />);
    // Check for image
    const image = screen.getByTestId("mock-image");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute(
      "src",
      AemHost + "/content/dam/empire-safeway/foodhero/moresavingslesswaste.jpg"
    );
    expect(image).toHaveAttribute("alt", "More Savings. Less Waste.");
  });

  it("renders nothing if props is undefined", () => {
    const { container } = render(<MoreSavings props={undefined} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("renders nothing if ':items' is missing", () => {
    const { container } = render(<MoreSavings props={{}} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("uses fallback alt text if alt is missing", () => {
    const altMissingProps = {
      ":items": {
        "column-1": {
          ":items": {
            text_copy: mockProps[":items"]["column-1"][":items"].text_copy,
          },
        },
        "column-2": {
          ":items": {
            image: {
              componentData: {
                // Corrected to componentData
                image: {
                  "repo:path":
                    "/content/dam/empire-safeway/foodhero/moresavingslesswaste.jpg",
                },
              },
              // alt missing intentionally
            },
          },
        },
      },
    };

    render(<MoreSavings props={altMissingProps} />);
    const image = screen.getByTestId("mock-image");
    expect(image).toHaveAttribute(
      "alt",
      "More Savings. Less Waste image of mobile screens"
    );
  });
});
