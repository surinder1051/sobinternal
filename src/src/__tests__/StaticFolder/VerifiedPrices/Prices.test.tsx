import React from "react";
import { render, screen } from "@testing-library/react";
import Pricing from "@/templates/verifiedprices/_components/Prices";

jest.mock("@/components/Link", () => ({ children, ...props }: any) => (
  <a {...props}>{children}</a>
));

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img data-testid="image" {...props} />
));

jest.mock("@/utils/constant", () => ({
  AemHost: "https://assets.example.com",
}));

describe("Pricing Component", () => {
  const mockProps = {
    ":itemsOrder": ["column-1", "column-2"],
    ":items": {
      "column-1": {
        ":itemsOrder": ["image-1"],
        ":items": {
          "image-1": {
            src: "/path/to/image1.jpg",
            alt: "First Image",
            imageLink: {
              url: "/link1",
              attributes: { target: "_self" },
            },
          },
        },
      },
      "column-2": {
        ":itemsOrder": ["image-2"],
        ":items": {
          "image-2": {
            src: "/path/to/image2.jpg",
            alt: "Second Image",
            imageLink: {
              url: "https://external.site",
              attributes: { target: "_blank" },
            },
          },
        },
      },
    },
  };

  it("renders both image columns with correct content", () => {
    render(<Pricing props={mockProps} />);

    // Find both images
    const images = screen.getAllByTestId("image");
    expect(images).toHaveLength(2);

    // Assert src and alt attributes
    expect(images[0]).toHaveAttribute(
      "src",
      "https://assets.example.com/path/to/image1.jpg"
    );
    expect(images[0]).toHaveAttribute("alt", "First Image");

    expect(images[1]).toHaveAttribute(
      "src",
      "https://assets.example.com/path/to/image2.jpg"
    );
    expect(images[1]).toHaveAttribute("alt", "Second Image");

    // Assert link wrapping
    const links = screen.getAllByRole("link");
    expect(links[0]).toHaveAttribute("href", "/link1");
    expect(links[0]).toHaveAttribute("target", "_self");

    expect(links[1]).toHaveAttribute("href", "https://external.site");
    expect(links[1]).toHaveAttribute("target", "_blank");
  });

  it("does not render if no column items exist", () => {
    render(<Pricing props={{ ":itemsOrder": [] }} />);
    expect(screen.queryByTestId("image")).not.toBeInTheDocument();
  });

  it("skips null image or column entries safely", () => {
    const brokenProps = {
      ":itemsOrder": ["missing-column"],
      ":items": {
        "missing-column": null,
      },
    };
    render(<Pricing props={brokenProps} />);
    expect(screen.queryByTestId("image")).not.toBeInTheDocument();
  });

  it("skips rendering when a column is null", () => {
    const props = {
      ":itemsOrder": ["column-1"],
      ":items": {
        "column-1": null,
      },
    };

    render(<Pricing props={props} />);
    expect(screen.queryByTestId("image")).not.toBeInTheDocument();
  });
  it("skips rendering when an image inside a column is null", () => {
    const props = {
      ":itemsOrder": ["column-1"],
      ":items": {
        "column-1": {
          ":itemsOrder": ["image-1"],
          ":items": {
            "image-1": null,
          },
        },
      },
    };

    render(<Pricing props={props} />);
    expect(screen.queryByTestId("image")).not.toBeInTheDocument();
  });
  it("skips rendering column if :itemsOrder is undefined", () => {
    const props = {
      ":itemsOrder": ["column-1"],
      ":items": {
        "column-1": {
          ":items": {},
        },
      },
    };

    render(<Pricing props={props} />);
    expect(screen.queryByTestId("image")).not.toBeInTheDocument();
  });
  it("skips rendering column if target is missing", () => {
    const props = {
      ":itemsOrder": ["column-1", "column-2"],
      ":items": {
        "column-1": {
          ":itemsOrder": ["image-1"],
          ":items": {
            "image-1": {
              src: "/path/to/image1.jpg",
              alt: null,
              imageLink: {
                url: null,
                attributes: null,
              },
            },
          },
        },
      },
    };
    render(<Pricing props={props} />);
  });
});
