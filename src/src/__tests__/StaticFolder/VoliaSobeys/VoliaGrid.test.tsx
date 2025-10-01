/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import VoliaSobeysCard from "@/templates/VoilabySobeys/_components/VoliaGrids";

// --- Minimal, stable mocks for deps ---
jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img src={props.src} alt={props.alt} data-testid="mock-image" />
));
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => <div data-testid="site-container">{children}</div>,
}));
jest.mock("@/components/Link", () => (props: any) => (
  <a href={props.href} target={props.target} aria-label={props["aria-label"]}>
    {props.children}
  </a>
));
jest.mock("@/helpers/ServerFuncytions", () => ({
  RenderHTML: (html: string) => <span dangerouslySetInnerHTML={{ __html: html }} />,
}));

jest.mock("@/utils/constant", () => ({ AemHost: "https://cdn.example.com" }));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useEffect: React.useEffect,
  useState: React.useState,
}));

const baseProps = {
  props: {
    iconslist: [
      {
        label: "Same In-Store Prices",
        description: "<p>Pay the same regular prices you’d find in-store. No surprises.</p>",
        image: "/adobe/dynamicmedia/.../voila-rtbicon-01.png.webp",
        imagealt: "icon",
      },
      {
        label: "No Hidden Fees",
        description: "<p>What you see is what you get. Just fresh groceries.</p>",
        image: "/adobe/dynamicmedia/.../voila-rtbicon-02.png.webp",
        imagealt: "icon",
      },
      {
        label: "Guaranteed Fresh",
        description: "<p>Our food is fresh or it’s free.</p>",
        image: "/adobe/dynamicmedia/.../voila-rtbicon-03.png.webp",
        imagealt: "icon",
      },
    ],
    heading: "The Voilà Difference *",
    link1: "https://voila.ca/",
    linktitle1: "Shop Now",
    ariaLabel1: "Shop Now",
    target1: "_blank",
    columntype: "aemCol-all-4",
    themeBgColor: "rgba(244,244,244,1)",
  },
};

describe("VoliaSobeysCard", () => {
  it("renders heading and CTA link", () => {
    render(<VoliaSobeysCard {...baseProps} />);
    expect(screen.getByRole("heading", { name: /The Voilà Difference/i })).toBeInTheDocument();
    const ctaLink = screen.getByRole("link", { name: /Shop Now/i });
    expect(ctaLink).toBeInTheDocument();
    expect(ctaLink).toHaveAttribute("href", "https://voila.ca/");
    expect(ctaLink).toHaveAttribute("target", "_blank");
  });

  it("renders all icons with labels and descriptions and prefixes image src with AemHost", () => {
    render(<VoliaSobeysCard {...baseProps} />);
    expect(screen.getByText("Same In-Store Prices")).toBeInTheDocument();
    expect(screen.getByText("No Hidden Fees")).toBeInTheDocument();
    expect(screen.getByText("Guaranteed Fresh")).toBeInTheDocument();

    const images = screen.getAllByTestId("mock-image");
    expect(images).toHaveLength(3);
    expect(images[0]).toHaveAttribute(
      "src",
      "https://cdn.example.com/adobe/dynamicmedia/.../voila-rtbicon-01.png.webp"
    );
    expect(images[0]).toHaveAttribute("alt", "icon");
  });

  it("applies background color style", () => {
    const { container } = render(<VoliaSobeysCard {...baseProps} />);
    const outerBox = container.querySelector("div.lg\\:py-12");
    expect(outerBox).toHaveStyle("background: rgba(244,244,244,1)");
  });

  it("returns null when no iconslist", () => {
    const { container } = render(<VoliaSobeysCard props={{ iconslist: [] }} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders bottom description and applies textColor to text blocks", () => {
    const props = {
      props: {
        ...baseProps.props,
        bottomdesc: "<p>Terms apply. <a href='#'>Learn more</a></p>",
        textColor: "rgb(10, 20, 30)",
      },
    };
    render(<VoliaSobeysCard {...props} />);
    const bottom = screen.getByText("Terms apply.", { exact: false });
    expect(bottom).toBeInTheDocument();

    const heading = screen.getByRole("heading", { name: /The Voilà Difference/i });
    expect(heading).toHaveStyle("color: rgb(10, 20, 30)");
  });


  it("uses flex layout when exactly one multicard is present", () => {
    const props = {
      ...baseProps,
      multicards: [{}],
    } as any;

    const { container } = render(<VoliaSobeysCard {...props} />);

    const layout = container.querySelector("div.flex.justify-center.items-center");
    expect(layout).toBeInTheDocument();


    const minWidthFlexCard = container.querySelector("div.sm\\:min-w-\\[342px\\]");
    expect(minWidthFlexCard).toBeInTheDocument();
  });

  it("updates screenSize via resize effect without crashing", () => {

    Object.defineProperty(window, "innerWidth", { writable: true, value: 375 });
    const { container, rerender } = render(<VoliaSobeysCard {...baseProps} />);

    (window as any).innerWidth = 800;
    fireEvent(window, new Event("resize"));

    expect(container.querySelector("[data-testid='site-container']")).toBeInTheDocument();


    (window as any).innerWidth = 1280;
    fireEvent(window, new Event("resize"));
    rerender(<VoliaSobeysCard {...baseProps} />);
    expect(screen.getAllByTestId("mock-image")).toHaveLength(3);
  });
});
