import React from "react";
import { render, screen } from "@testing-library/react";
import GridItems from "@/templates/entertaining/_components/GridItems";

// Mock child components
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => <div data-testid="container">{children}</div>,
}));
jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img data-testid="image" {...props} />
));
jest.mock("@/components/Link", () => (props: any) => (
  <a data-testid="link" {...props}>
    {props.children}
  </a>
));

describe("GridItems component", () => {
  const baseProps = {
    ":items": {
      column1: {
        ":items": {
          card1: { image: "/img1.jpg", heading: "Card One", ctaList: [{ link: "/a", linkTitle: "CTA1" }] },
          card2: { image: "/img2.jpg", heading: "Card Two", ctaList: [{ link: "/b", linkTitle: "CTA2" }] },
        },
      },
    },
  };

  it("renders two cards with image, heading, and CTA", () => {
    render(<GridItems props={baseProps} />);
    expect(screen.getAllByTestId("image")).toHaveLength(2);
    expect(screen.getByText("Card One")).toBeInTheDocument();
    expect(screen.getByText("Card Two")).toBeInTheDocument();
    expect(screen.getByText("CTA1")).toBeInTheDocument();
    expect(screen.getByText("CTA2")).toBeInTheDocument();
  });

  it("renders card with heading and CTA but no image", () => {
    const props = {
      ":items": {
        column1: {
          ":items": {
            card1: { heading: "No Image Card", ctaList: [{ link: "/x", linkTitle: "Do It" }] },
          },
        },
      },
    };
    render(<GridItems props={props} />);
    expect(screen.getByText("No Image Card")).toBeInTheDocument();
    expect(screen.getByText("Do It")).toBeInTheDocument();
    expect(screen.queryByTestId("image")).not.toBeInTheDocument();
  });

  it("renders card with heading and image but no CTA list", () => {
    const props = {
      ":items": {
        column1: {
          ":items": {
            card1: { heading: "No CTA Card", image: "/nocta.jpg" },
          },
        },
      },
    };
    render(<GridItems props={props} />);
    expect(screen.getByText("No CTA Card")).toBeInTheDocument();
    expect(screen.getByTestId("image")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders only image", () => {
    const props = {
      ":items": {
        column1: {
          ":items": {
            card1: { image: "/only.jpg" },
          },
        },
      },
    };
    render(<GridItems props={props} />);
    expect(screen.getByTestId("image")).toBeInTheDocument();
    expect(screen.queryByText(/Card/)).not.toBeInTheDocument();
  });

  it("renders card with empty ctaList array", () => {
    const props = {
      ":items": {
        column1: {
          ":items": {
            card1: { heading: "Empty CTA", image: "/test.jpg", ctaList: [] },
          },
        },
      },
    };
    render(<GridItems props={props} />);
    expect(screen.getByText("Empty CTA")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders card with heading, image, and a single CTA", () => {
    const props = {
      ":items": {
        column1: {
          ":items": {
            card1: { heading: "Single CTA", image: "/test.jpg", ctaList: [{ link: "/c", linkTitle: "Click Me" }] },
          },
        },
      },
    };
    render(<GridItems props={props} />);
    expect(screen.getByText("Single CTA")).toBeInTheDocument();
    expect(screen.getByText("Click Me")).toBeInTheDocument();
  });

  it("renders nothing when GridItems is empty", () => {
    render(<GridItems props={{}} />);
    expect(screen.queryByTestId("image")).not.toBeInTheDocument();
  });

  it("renders nothing when GridItems is undefined or null", () => {
    const { rerender } = render(<GridItems props={undefined} />);
    expect(screen.queryByTestId("container")).not.toBeInTheDocument();

    rerender(<GridItems props={null} />);
    expect(screen.queryByTestId("container")).not.toBeInTheDocument();
  });

  it("does not render footer if ctaList is invalid (string)", () => {
    const props = {
      ":items": {
        column1: {
          ":items": {
            card1: { heading: "Invalid CTA", image: "/bad.jpg", ctaList: "not-an-array" },
          },
        },
      },
    };
    render(<GridItems props={props} />);
    expect(screen.getByText("Invalid CTA")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders an empty card when image, heading, and ctaList are all missing", () => {
    const props = {
      ":items": {
        column1: {
          ":items": {
            card1: {},
          },
        },
      },
    };
    render(<GridItems props={props} />);
    // Should render an empty card (no crash, no content)
    expect(screen.queryByText(/Card/)).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders fallback alt text when heading is missing but image is present", () => {
    const props = {
      ":items": {
        column1: {
          ":items": {
            card1: { image: "/alt-test.jpg" },
          },
        },
      },
    };
    render(<GridItems props={props} />);
    expect(screen.getByAltText("Card Image")).toBeInTheDocument();
  });

  it("does not crash if ctaList is not an array (string value)", () => {
    const props = {
      ":items": {
        column1: {
          ":items": {
            card1: { heading: "Bad CTA", image: "/bad.jpg", ctaList: "oops" },
          },
        },
      },
    };
    render(<GridItems props={props} />);
    expect(screen.getByText("Bad CTA")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
