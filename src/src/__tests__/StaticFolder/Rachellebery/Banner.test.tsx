import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import RachelleberyBanner from "@/templates/rachellebery/_component/Banner";
import { AemHost } from "@/utils/constant";

// Mock the UI components used inside Banner
jest.mock("@dxp-feed/ui/InnerBannerFull", () => ({
  InnerBannerFull: ({ children, imageSrc, alt }: any) => (
    <div data-testid="inner-banner">
      {imageSrc ? (
        <img data-testid="main-banner-img" src={imageSrc} alt={alt} />
      ) : null}
      {children}
    </div>
  ),
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children }: any) => <div>{children}</div>,
}));

jest.mock("@dxp-feed/ui/Button", () => ({
  Button: ({ children }: any) => <button>{children}</button>,
}));

jest.mock("next/link", () => {
  return ({ href, children }: any) => <a href={href}>{children}</a>;
});


jest.mock("@/utils/constant", () => ({
  AemHost: "https://dxp-qa.safeway.ca",
}));


describe("RachelleberyBanner component", () => {
  const baseProps = {
    layout: "rightimage",
    bannerwidth: "fullBanner",
    image:
      "/content/dam/empire/sobeys/assets/rachellebery/rachellebery-health-and-wellness.jpg",
    tabletimage:
      "/content/dam/empire/sobeys/assets/rachellebery/rachellebery_health-and-wellness.jpg.jpg",
    mobileimage:
      "/content/dam/empire/sobeys/assets/rachellebery/rachellebery-health-and_wellness.jpg",
    imagealt: "Rachellbery health and wellness",
    logoimage: "/content/dam/empire/sobeys/assets/departments/Group.svg",
    logoimagealt: "Rachelle Berry Logo",
    linktitle: "View Flyer",
    link: "/content/dam/empire/sobeys/assets/rachellebery/SWY_WK48_N5_NOW_WST_ON_BC.pdf",
    linkType: "button",
    themeBgColor: "#C0300D",
    textColor: "rgba(255,255,255,1.00)",
    linktarget: "_blank",
    linkAreaLabel: "Click her to view Flyer",
    linktarget2: "_self",
    columntype: "aemCol-4-8",
    ":type": "empire-shared/components/banner",
  };

  it("renders with logo and CTA link", () => {
    render(<RachelleberyBanner props={baseProps} />);
    expect(screen.getByTestId("inner-banner")).toBeInTheDocument();
    expect(screen.getByAltText(baseProps.logoimagealt)).toHaveAttribute(
      "src",
      `${AemHost}${baseProps.logoimage}`
    );
    expect(
      screen.getByRole("link", { name: baseProps.linktitle })
    ).toBeInTheDocument();
  });

  it("renders fallback image when only tabletimage is present", () => {
    const props = { ...baseProps, image: undefined, mobileimage: undefined };
    render(<RachelleberyBanner props={props} />);
    expect(screen.getByTestId("main-banner-img")).toHaveAttribute(
      "src",
      `${AemHost}${props.tabletimage}`
    );
  });

  it("does not render banner image if all image props are missing", () => {
    const props = {
      ...baseProps,
      image: undefined,
      tabletimage: undefined,
      mobileimage: undefined,
    };
    render(<RachelleberyBanner props={props} />);
    expect(screen.queryByTestId("main-banner-img")).not.toBeInTheDocument();
  });

  it("renders fallback logo if logoimage is missing", () => {
    const props = { ...baseProps, logoimage: undefined };
    render(<RachelleberyBanner props={props} />);
    // It renders with fallback src: `${AemHost}undefined`
    expect(screen.getByAltText(baseProps.logoimagealt)).toHaveAttribute(
      "src",
      `${AemHost}undefined`
    );
  });

  it("does not render CTA when linktitle is missing", () => {
    const props = { ...baseProps, linktitle: undefined };
    render(<RachelleberyBanner props={props} />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("does not render CTA when link is missing", () => {
    const props = { ...baseProps, link: undefined };
    render(<RachelleberyBanner props={props} />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("does not render CTA when both link and linktitle are missing", () => {
    const props = { ...baseProps, link: undefined, linktitle: undefined };
    render(<RachelleberyBanner props={props} />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });

  it("handles empty props safely", () => {
    render(<RachelleberyBanner props={{}} />);
    expect(screen.queryByTestId("main-banner-img")).not.toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
});
