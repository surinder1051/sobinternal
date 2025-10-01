import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import BannerBelow from "@/templates/localSupplier/_components/BannerBelow";

jest.mock("@/components/Link", () => (props: any) => (
  <a {...props} role={props.role} onClick={props.onClick} onKeyDown={props.onKeyDown}>
    {props.children}
  </a>
));

jest.mock("@dxp-feed/ui/InnerBannerFull", () => ({
  InnerBannerFull: ({ imageSrc, imageAlt, children }: any) => (
    <div data-testid="inner-banner">
      <img src={imageSrc} alt={imageAlt} data-testid="banner-image" />
      {children}
    </div>
  ),
}));

const baseProps = {
  layout: "rightimage",
  title: "Test Title",
  description: "Test Description",
  image: "/test-image.jpg",
  imagealt: "Banner Image",
  linktitle: "Open Form",
  link: "#",
  linkType: "plain",
  themeBgColor: "rgba(138,21,56,1)",
  textColor: "rgba(255,255,255,1)",
  linktarget: "_blank",
  linkAreaLabel: "Click to Form",
  linktarget2: "_self",
  columntype: "aemCol-6-6",
  ":type": "empire-shared/components/banner",
};

describe("BannerBelow", () => {
  it("renders banner with image and text", () => {
    render(<BannerBelow props={baseProps} />);
    expect(screen.getByTestId("inner-banner")).toBeInTheDocument();
    expect(screen.getByTestId("banner-image")).toHaveAttribute("src", expect.stringContaining("/test-image.jpg"));
    expect(screen.getByText("Test Title")).toBeInTheDocument();
    expect(screen.getByText("Test Description")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open Form" })).toBeInTheDocument();
  });

  it("does not render InnerBannerFull if image is missing", () => {
    const modified = { ...baseProps, image: null };
    render(<BannerBelow props={modified} />);
    expect(screen.queryByTestId("inner-banner")).not.toBeInTheDocument();
  });

  it("toggles form on click", () => {
    render(<BannerBelow props={baseProps} />);
    const button = screen.getByRole("button", { name: "Open Form" });
    fireEvent.click(button);
    expect(screen.getByTitle("Local Supplier Engagement Form")).toBeInTheDocument();
    fireEvent.click(button);
    expect(screen.queryByTitle("Local Supplier Engagement Form")).not.toBeInTheDocument();
  });

  it("opens form on Enter key", () => {
    render(<BannerBelow props={baseProps} />);
    const button = screen.getByRole("button", { name: "Open Form" });
    fireEvent.keyDown(button, { key: "Enter", code: "Enter" });
    expect(screen.getByTitle("Local Supplier Engagement Form")).toBeInTheDocument();
  });

  it("opens form on Space key", () => {
    render(<BannerBelow props={baseProps} />);
    const button = screen.getByRole("button", { name: "Open Form" });
    fireEvent.keyDown(button, { key: " ", code: "Space" });
    expect(screen.getByTitle("Local Supplier Engagement Form")).toBeInTheDocument();
  });

  it("does nothing on other key presses", () => {
    render(<BannerBelow props={baseProps} />);
    const button = screen.getByRole("button", { name: "Open Form" });
    fireEvent.keyDown(button, { key: "Escape", code: "Escape" });
    expect(screen.queryByTitle("Local Supplier Engagement Form")).not.toBeInTheDocument();
  });

  it("handles empty props without crash", () => {
    render(<BannerBelow props={{}} />);
    expect(screen.queryByTestId("inner-banner")).not.toBeInTheDocument();
    expect(screen.queryByTitle("Local Supplier Engagement Form")).not.toBeInTheDocument();
  });

  it("uses linktarget2 fallback if linktarget is not defined", () => {
    const modified = { ...baseProps, linktarget: undefined };
    render(<BannerBelow props={modified} />);
    const link = screen.getByRole("button", { name: "Open Form" });
    expect(link).toHaveAttribute("target", "_self");
  });
});
