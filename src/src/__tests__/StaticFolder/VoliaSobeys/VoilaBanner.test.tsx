import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import VoliaSafewayGrid from "@/templates/VoilabySobeys/_components/VoilaBanner";

jest.mock("@/components/Link", () => ({
  __esModule: true,
  default: ({ children, ...props }: any) => <a {...props}>{children}</a>,
}));

jest.mock("@/components/Common/ResponsiveImage", () => ({
  ResponsiveImage: jest.fn(({ src }) => src || "default.jpg"),
}));

jest.mock("@dxp-feed/ui/InnerBannerFull", () => ({
  InnerBannerFull: ({ children }: any) => (
    <div data-testid="inner-banner">{children}</div>
  ),
}));

const mockPropsFull = {
  layout: "rightimage",
  bannerwidth: "fullBanner",
  title: "Voilà by Safeway Grocery Pickup",
  image:
    "/content/dam/empire/sobeys/assets/voila/voila-by-sobeys_grocery_deliver.jpg",
  tabletimage:
    "/content/dam/empire/sobeys/assets/voila/voila-by-sobeys_grocery_deliver.jpg",
  mobileimage:
    "/content/dam/empire/sobeys/assets/voila/voila-by-sobeys_grocery_deliver.jpg",
  imagealt: "Voilà by Safeway Grocery Pickup",
  linktitle: "Shop Now",
  link: "https://voila.ca/?utm_source=voilabysafeway&utm_medium=referral&utm_campaign=landingpage&utm_content=banner_cta",
  linkType: "button",
  themeBgColor: "#8A1538",
  textColor: "rgba(255,255,255,1.00)",
  linktarget: "_blank",
  linktarget2: "_self",
  columntype: "aemCol-4-8",
  ":type": "empire-shared/components/banner",
};

describe("VoliaSafewayGrid Component", () => {
  it("renders the banner with title and link", () => {
    render(<VoliaSafewayGrid props={mockPropsFull} />);
    expect(screen.getByTestId("inner-banner")).toBeInTheDocument();
    expect(
      screen.getByText("Voilà by Safeway Grocery Pickup")
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Shop Now" })).toBeInTheDocument();
  });

  it("uses ariaLabel when provided", () => {
    const ariaLabelProps = {
      ...mockPropsFull,
      ariaLabel: "Aria Label",
    };

    render(<VoliaSafewayGrid props={ariaLabelProps} />);
    const link = screen.getByLabelText("Aria Label");
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", mockPropsFull.link);
  });

  it("does not render title if title is missing", () => {
    const mockWithoutTitle = {
      ...mockPropsFull,
      title: undefined,
    };

    render(<VoliaSafewayGrid props={mockWithoutTitle} />);
    expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();
  });

  it("does not render if image is missing", () => {
    const { container } = render(
      <VoliaSafewayGrid props={{ ...mockPropsFull, image: "" }} />
    );
    expect(container.firstChild).toBeEmptyDOMElement();
  });

  it("uses fallback target '_self' and href '#' when linktarget and link are missing", () => {
    const fallbackProps = {
      ...mockPropsFull,
      link: undefined,
      linktarget: undefined,
    };
    render(<VoliaSafewayGrid props={fallbackProps} />);
    const link = screen.getByRole("link", { name: "Shop Now" });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("target", "_self");
    expect(link).toHaveAttribute("href", "#");
  });

  it("renders link without button if linkType is not 'button'", () => {
    const nonButtonProps = {
      ...mockPropsFull,
      linkType: "text",
    };
  
    render(<VoliaSafewayGrid props={nonButtonProps} />);
    const link = screen.getByRole("link", { name: "Shop Now" });
    expect(link).toBeInTheDocument();
    expect(link.parentElement?.tagName.toLowerCase()).not.toBe("button");
  });

  it("renders link without button if linkType is not 'button'", () => {
    const nonButtonProps = {
      ...mockPropsFull,
      linkType: "text",
    };
  
    render(<VoliaSafewayGrid props={nonButtonProps} />);
    const link = screen.getByRole("link", { name: "Shop Now" });
    expect(link).toBeInTheDocument();
    expect(link.parentElement?.tagName.toLowerCase()).not.toBe("button");
  });  
});
