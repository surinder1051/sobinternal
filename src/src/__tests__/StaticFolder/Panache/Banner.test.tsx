import React from "react";
import { render, screen } from "@testing-library/react";
import BannerCard from "@/templates/panache/_component/Banner";
import BannerTopCard from "@/templates/panache/_component/Bannertop";

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});

describe("BannerCard Component", () => {
  const baseProps = {
    layout: "left-image",
    title: "Amazing Apps",
    description:
      "Our easy and inspired appetizers suit every snacking and hosting occasion, whether you’re planning for a familiy movie night or special feast.",
    image: "/content/dam/empire/sobeys/assets/summer/panache/amazing_apps.jpg",
    imagealt: "Amazing Apps",
    link: "/recipes/amazing-apps",
    linktitle: "See All Apps",
    columntype: "aemCol-8-4",
    ":type": "empire-shared/components/banner",
  };

  it("renders the banner title, description, and image", () => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    render(<BannerCard props={baseProps} />);

    expect(screen.getByText("Amazing Apps")).toBeInTheDocument();
    expect(
      screen.getByText(/Our easy and inspired appetizers suit every snacking/i)
    ).toBeInTheDocument();
  });

  it("renders a link when provided", () => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    render(<BannerCard props={baseProps} />);

    const link = screen.getByRole("link", { name: /See All Apps/i });

    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", baseProps.link);
    expect(link).toHaveAttribute("aria-label", "See All Apps");
  });

  it("does not render a link if not provided", () => {
    const modifiedProps = {
      ...baseProps,
      link: undefined,
      linktitle: undefined,
    };

    render(<BannerCard props={modifiedProps} />);

    expect(
      screen.queryByRole("link", { name: /See All Apps/i })
    ).not.toBeInTheDocument();
  });

  it('applies flex-row-reverse class when layout is "left-image"', () => {
    const props = {
      ...baseProps,
      layout: "left-image",
    };

    const { container } = render(<BannerCard props={props} />);
    const outerBox = container.querySelector('div[class*="flex"]');

    expect(outerBox?.className).toContain("flex-row-reverse");
  });

  it('does not apply flex-row-reverse class when layout is not "left-image"', () => {
    const props = {
      ...baseProps,
      layout: "right-image",
    };

    const { container } = render(<BannerCard props={props} />);
    const outerBox = container.querySelector('div[class*="flex"]');

    expect(outerBox?.className).not.toContain("flex-row-reverse");
  });

  it('flex-row class when layout is "left-image" in banner top', () => {
    const props = {
      ...baseProps,
      layout: "left-image",
    };

    const { container } = render(<BannerTopCard props={props} />);
    const outerBox = container.querySelector('div[class*="flex"]');

    expect(outerBox?.className).toContain("flex-row bannertop");
  });

  it('flex-row class when layout is not "left-image" in banner top', () => {
    const props = {
      ...baseProps,
      layout: "right-image",
    };

    const { container } = render(<BannerTopCard props={props} />);
    const outerBox = container.querySelector('div[class*="flex"]');

    expect(outerBox?.className).not.toContain("flex-row bannertop");
  });

});
