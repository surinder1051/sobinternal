/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import LogosGiftCard from "@/templates/giftCard/_components/Logos";

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children, className }: any) => (
    <div data-testid="site-container" className={className}>
      {children}
    </div>
  ),
}));

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img data-testid="image-wrapper" {...props} />
));

jest.mock("@/components/Link", () => (props: any) => (
  <a data-testid="link" {...props}>
    {props.children}
  </a>
));

describe("LogosGiftCard", () => {
  const mockProps = {
    description: "This is a <strong>description</strong><br>with line breaks",
    logoimages: [
      {
        link: "/link1",
        target: "_blank",
        ariaLabel: "Logo 1",
        image: "/image1.png",
        alt: "Alt 1",
      },
      {
        link: "/link2",
        target: "_self",
        ariaLabel: "Logo 2",
        image: "/image2.png",
        alt: "Alt 2",
      },
    ],
  };

  it("should render nothing if props is not provided", () => {
    const { container } = render(<LogosGiftCard props={null} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("should render description correctly with HTML content", () => {
    render(<LogosGiftCard props={mockProps} />);
    expect(screen.getByTestId("site-container")).toBeInTheDocument();
    expect(
      screen.getByText("description", { exact: false })
    ).toBeInTheDocument();
    expect(
      screen.getByText("with line breaks", { exact: false })
    ).toBeInTheDocument();
  });

  it("should render logo images with correct alt, href and target", () => {
    render(<LogosGiftCard props={mockProps} />);
    const links = screen.getAllByTestId("link");
    const images = screen.getAllByTestId("image-wrapper");

    expect(links.length).toBe(2);
    expect(images.length).toBe(2);

    expect(links[0]).toHaveAttribute("href", "/link1");
    expect(links[0]).toHaveAttribute("target", "_blank");
    expect(images[0]).toHaveAttribute(
      "src",
      expect.stringContaining("/image1.png")
    );
    expect(images[0]).toHaveAttribute("alt", "Alt 1");

    expect(links[1]).toHaveAttribute("href", "/link2");
    expect(links[1]).toHaveAttribute("target", "_self");
    expect(images[1]).toHaveAttribute("alt", "Alt 2");
  });

  it("should render separator", () => {
    const { container } = render(<LogosGiftCard props={mockProps} />);
    const separator = container.querySelector(".bg-grey350");
    expect(separator).toBeInTheDocument();
  });

  it("should not render logo section if logoimages array is empty", () => {
    const { queryAllByTestId } = render(
      <LogosGiftCard props={{ ...mockProps, logoimages: [] }} />
    );
    expect(queryAllByTestId("link").length).toBe(0);
  });

  it("should fallback to ariaLabel if alt is missing and use default aria-label if ariaLabel is missing", () => {
    const propsWithFallbacks = {
      description: "Fallback description",
      logoimages: [
        {
          link: "/link1",
          image: "/image1.png",
          ariaLabel: "Only Aria Label",
        },
        {
          link: "/link2",
          image: "/image2.png", // no ariaLabel
          // no alt
        },
      ],
    };

    render(<LogosGiftCard props={propsWithFallbacks} />);
    const links = screen.getAllByTestId("link");
    const images = screen.getAllByTestId("image-wrapper");

    // First logo should use ariaLabel for alt
    expect(images[0]).toHaveAttribute("alt", "Only Aria Label");
    expect(links[0]).toHaveAttribute("aria-label", "Only Aria Label");

    // Second logo should use default "Logo link"
    expect(images[1]).not.toHaveAttribute("alt"); // alt will be undefined

    expect(links[1]).toHaveAttribute("aria-label", "Logo link");

    // Ensure no target attribute exists when not provided
    expect(links[1]).not.toHaveAttribute("target");
  });
});
