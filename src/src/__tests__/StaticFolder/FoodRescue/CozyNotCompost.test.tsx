import React from "react";
import { render, screen } from "@testing-library/react";
import CozyNotCompost from "@/templates/foodrescue/_components/CozyNotCompost";

// Mocks
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="mock-container">{children}</div>
  ),
}));

jest.mock("@/components/Link", () => ({ href, children, target }: any) => (
  <a href={href} target={target} data-testid="mock-link">
    {children}
  </a>
));

jest.mock("@dxp-feed/ui/InnerBannerBox", () => ({
  InnerBannerBox: ({ children }: any) => (
    <div data-testid="mock-inner-banner">{children}</div>
  ),
}));

jest.mock("@/components/Common/ResponsiveImage", () => ({
  ResponsiveImage: jest.fn(() => "/mock/image.jpg"),
}));

// Mock props
const mockData = {
  layout: "leftimage",
  title: "Don't know what to do with your broccoli stems?",
  description:
    "We have the top tips and tricks to reduce your food waste and use your leftover broccoli stems in fun thoughtful ways. Whether you want to grill or blend we have a solution for you.",
  image: "/mock/desktop.png",
  tabletimage: "/mock/tablet.png",
  mobileimage: "/mock/mobile.png",
  imagealt: "Broccoli Wrapper",
  linktitle: "Click here",
  link: "https://ourpart.ca/articles/top-leftover-ideas/",
  linkType: "plain",
  themeBgColor: "rgba(255,255,255,1.00)",
  textColor: "rgba(0,0,0,1.00)",
  linktarget: "_self",
  linktarget2: "_self",
  columntype: "aemCol-4-8",
};

describe("CozyNotCompost", () => {
  it("renders title, description, and link correctly", () => {
    render(<CozyNotCompost props={mockData} />);

    // Title
    expect(
      screen.getByRole("heading", {
        name: /don't know what to do with your broccoli stems/i,
      })
    ).toBeInTheDocument();

    // Description (only first two sentences are used)
    expect(
      screen.getByText(/we have the top tips and tricks/i)
    ).toBeInTheDocument();

    // Link
    const link = screen.getByTestId("mock-link");
    expect(link).toHaveAttribute("href", mockData.link);
    expect(link).toHaveAttribute("target", "_blank"); // fallback used
    expect(link).toHaveTextContent(mockData.linktitle);
  });

  it("uses fallback values when link is missing", () => {
    const incompleteData = {
      ...mockData,
      link: null,
    };

    render(<CozyNotCompost props={incompleteData} />);
    const link = screen.getByTestId("mock-link");
    expect(link).toHaveAttribute("href", "#");
  });

  it("renders inner banner and responsive image", () => {
    render(<CozyNotCompost props={mockData} />);

    expect(screen.getByTestId("mock-inner-banner")).toBeInTheDocument();
  });
});
