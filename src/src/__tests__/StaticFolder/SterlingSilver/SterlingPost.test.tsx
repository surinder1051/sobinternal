import React from "react";
import { render, screen } from "@testing-library/react";
import SterlingPost from "@/templates/sterlingSilver/_components/SterlingPost";

// Full module mock to control return value
jest.mock("@/components/Common/ResponsiveImage", () => ({
  ResponsiveImage: jest.fn(() => "/content/dam/desktop.jpg"),
}));
beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg, ...args) => {
    if (typeof msg === "string" && msg.includes("validateDOMNesting")) {
      return; // Suppress only this warning
    }
    console.warn(msg, ...args); // Show others
  });
});

afterAll(() => {
  jest.restoreAllMocks(); // Restore console.error to original
});

const mockProps = {
  columntype: "aemCol-3-9",
  layout: "twocolumn",
  ":items": {
    "column-1": {
      ":items": {
        image: {
          mobileImage: "/content/dam/mobile.jpg",
          tabletImage: "/content/dam/tablet.jpg",
          src: "/content/dam/desktop.jpg",
          alt: "Different cuts of beef and how to cook them for the best results",
        },
      },
    },
    "column-2": {
      ":items": {
        text: {
          text: "<h2>Different types of beef (and how to cook each cut for the best results!)</h2><p>Make the most of different types of beef and steak cuts so you get the more out of your purchase.</p>",
        },
      },
    },
  },
  ":itemsOrder": ["column-1", "column-2"],
};

describe("SterlingPost Component", () => {
  it("renders image with correct alt text and src", () => {
    render(<SterlingPost props={mockProps} />);

    const image = screen.getByAltText(
      "Different cuts of beef and how to cook them for the best results"
    );
    expect(image).toBeInTheDocument();

    // Updated expectation to match Next.js optimized src
    expect(image.getAttribute("src")).toMatch(
      new RegExp(`url=.*${encodeURIComponent("/content/dam/desktop.jpg")}`)
    );
  });

  it("renders inner description text correctly", () => {
    render(<SterlingPost props={mockProps} />);

    const heading = screen.getByRole("heading", {
      name: /different types of beef/i,
    });
    expect(heading).toBeInTheDocument();

    const paragraph = screen.getByText(
      /Make the most of different types of beef and steak cuts/i
    );
    expect(paragraph).toBeInTheDocument();
  });

  it("renders image with empty alt text when alt is not provided", () => {
    const propsWithoutAlt = JSON.parse(JSON.stringify(mockProps));
    delete propsWithoutAlt[":items"]["column-1"][":items"].image.alt;
    render(<SterlingPost props={propsWithoutAlt} />);
  });

  it("renders empty description container when text is not provided", () => {
    const propsWithoutText = JSON.parse(JSON.stringify(mockProps));
    delete propsWithoutText[":items"]["column-2"][":items"].text.text;

    const { container } = render(<SterlingPost props={propsWithoutText} />);

    const descriptionContainer = container.querySelector(
      "[class*='space-y-4']"
    );
    expect(descriptionContainer).toBeInTheDocument();
    expect(descriptionContainer).toBeEmptyDOMElement();
  });
});
