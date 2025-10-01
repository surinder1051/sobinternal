import React from "react";
import { render, screen } from "@testing-library/react";
import SpecialOccasion from "@/templates/entertaining/_components/SpecialOccasion";

jest.mock("@/components/EmblaSlider", () => ({ children }: any) => (
  <div data-testid="embla-slider">{children}</div>
));

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img {...props} data-testid="mock-image" />
));

jest.mock("@/components/Link", () => (props: any) => (
  <a {...props}>{props.children}</a>
));

describe("SpecialOccasion Component", () => {
  it("renders title and description when data is provided", () => {
    render(
      <SpecialOccasion
        props={{
          title: "Special Moments",
          description: "Celebrate with us!",
          slidersList: [],
        }}
      />
    );

    expect(screen.getByText("Special Moments")).toBeInTheDocument();
    expect(screen.getByText("Celebrate with us!")).toBeInTheDocument();
  });

  it("renders cards when slidersList has data", () => {
    render(
      <SpecialOccasion
        props={{
          title: "Occasions",
          description: "Some description",
          slidersList: [
            {
              image: "/img1.jpg",
              imagealt: "Alt Text",
              label: "Card Title",
              description: "Card description for the slider",
              link: "/link1",
              linkTitle: "Browse",
              target: "_blank",
            },
          ],
        }}
      />
    );

    expect(screen.getByText("Card Title")).toBeInTheDocument();
    expect(
      screen.getByText("Card description for the slider")
    ).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute("alt", "Alt Text");
    expect(screen.getByRole("link", { name: /browse/i })).toHaveAttribute(
      "href",
      "/link1"
    );
  });

  it("truncates description over 80 characters", () => {
    const longDesc = "a".repeat(100);

    render(
      <SpecialOccasion
        props={{
          title: "Occasions",
          description: "Some description",
          slidersList: [
            {
              image: "/img1.jpg",
              imagealt: "Alt Text",
              label: "Card Title",
              description: longDesc,
              link: "/link1",
              linkTitle: "Browse",
              target: "_blank",
            },
          ],
        }}
      />
    );

    expect(screen.getByText(`${longDesc.slice(0, 80)}...`)).toBeInTheDocument();
  });

  it("renders nothing if slidersList is missing or empty", () => {
    render(
      <SpecialOccasion
        props={{
          title: "Empty Slider",
          description: "Nothing to show",
          slidersList: [],
        }}
      />
    );

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("renders nothing if slider is null", () => {
    render(<SpecialOccasion props={null} />);
    expect(screen.queryByText("Special Moments")).not.toBeInTheDocument();
    expect(screen.queryByTestId("embla-slider")).not.toBeInTheDocument();
  });

  it("truncates long description to 80 characters with ellipsis", () => {
    const longDesc = "A".repeat(100);

    render(
      <SpecialOccasion
        props={{
          title: "Occasions",
          description: "Another description",
          slidersList: [
            {
              label: "Special Title",
              description: longDesc,
              image: "/images/sample-desktop.jpg",
              imagealt: "Some alt",
              link: "/special-offer",
              linkTitle: "Shop Now",
              target: "_blank",
            },
          ],
        }}
      />
    );

    expect(screen.getByText(`${longDesc.slice(0, 80)}...`)).toBeInTheDocument();
  });
});
