import React from "react";
import { render, screen } from "@testing-library/react";
import FreshGroceries from "@/templates/valueflyer/_components/FreshGroceries";

const mockProps = {
  cardlist: [
    {
      label: "1000 points earned equals $10 of free your groceries!",
      image: "/content/dam/empire/sobeys/assets/value-flyer/Scene.svg",
      imagealt: "Scene badge",
    },
    {
      label: "Reduced pricing for Scene+ members",
      image: "/content/dam/empire/sobeys/assets/value-flyer/Member.svg",
      imagealt: "scene member",
    },
    {
      label: "Weekly personalized offers available",
      image:
        "/content/dam/empire/sobeys/assets/value-flyer/personalizedoffers.svg",
      imagealt: "Weekly badge",
    },
  ],
  link: "https://www.sceneplus.ca/register?utm_source=sobeys&utm_medium=sceneplus_lp",
  linkTitle: "Sign up today!",
  ariaLabel: "Click to view stores",
  target: "_blank",
};

describe("FreshGroceries Component", () => {
  it("renders all card labels and images", () => {
    render(<FreshGroceries props={mockProps} />);

    expect(
      screen.getByText("1000 points earned equals $10 of free your groceries!")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Reduced pricing for Scene+ members")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Weekly personalized offers available")
    ).toBeInTheDocument();

    const images = screen.getAllByAltText("Feature");
    expect(images.length).toBe(3);
  });

  it("renders CTA button with correct link, label and target", () => {
    render(<FreshGroceries props={mockProps} />);
    const cta = screen.getByRole("link", { name: /sign up today!/i });

    expect(cta).toBeInTheDocument();
    expect(cta).toHaveAttribute("href", mockProps.link);
    expect(cta).toHaveAttribute("target", "_blank");
  });

  it("render with default value when target and aria-label is not provided", () => {
    const modifiedProps = {
      ...mockProps,
      linkTitle: "Sign up today!",
      target: undefined,
    };

    render(<FreshGroceries props={modifiedProps} />);
    const cta = screen.getByRole("link");
    expect(cta).toBeInTheDocument();
    expect(cta).toHaveAttribute("href", mockProps.link);
    expect(cta).toHaveAttribute("target", "_self");
    expect(cta).toHaveAttribute("aria-label", "Sign up today!");
  });

  it("dose not renders CTA button when linkTitle is missing but linkAreaLabel exists", () => {
    const modifiedProps = {
      ...mockProps,
      linkTitle: null,
      linkAreaLabel: "Click to view stores",
    };
    render(<FreshGroceries props={modifiedProps} />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("does not render CTA button when linkTitle is null, undefined or empty string", () => {
    const cases = [null, undefined, ""];

    cases.forEach((linkTitle) => {
      const modifiedProps = {
        ...mockProps,
        linkTitle,
      };

      render(<FreshGroceries props={modifiedProps} />);
      const cta = screen.queryByRole("link");
      expect(cta).not.toBeInTheDocument();
    });
  });
});
