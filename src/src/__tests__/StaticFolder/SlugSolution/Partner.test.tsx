import React from "react";
import { render, screen } from "@testing-library/react";
import Partner from "@/templates/slugSolution/_components/Partner"; // adjust path if needed

// ✅ Mock all child components
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => <div data-testid="site-container">{children}</div>,
}));

jest.mock("@/utils/constant", () => ({
  AemHost: "https://aemhost.example.com",
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ dangerouslySetInnerHTML, ...rest }: any) => (
    <p {...rest} data-testid="description" dangerouslySetInnerHTML={dangerouslySetInnerHTML} />
  ),
}));

jest.mock("@dxp-feed/ui/Accordion", () => ({
  Accordion: ({ children }: any) => <div data-testid="accordion">{children}</div>,
  AccordionItem: ({ children }: any) => <div data-testid="accordion-item">{children}</div>,
  AccordionHeader: ({ children, ...props }: any) => <div data-testid="accordion-header" {...props}>{children}</div>,
  AccordionPanel: ({ children }: any) => <div data-testid="accordion-panel">{children}</div>,
}));

jest.mock("@/templates/slugSolution/_components/PartnerCard", () => ({
  __esModule: true,
  default: ({ name, imagesrc }: any) => (
    <div data-testid="partner-card">
      <img src={imagesrc} alt={name} />
      <span>{name}</span>
    </div>
  ),
}));

describe("Partner Component", () => {
  it("renders accordion items with PartnerCardBlock when subLinks exist", () => {
    const mockData = {
      faqlist: [
        {
          label: "FAQ Title 1",
          subLinks: [
            {
              image: "/image1.jpg",
              imagealt: "Alt 1",
              label: "Partner 1",
              link: "/partner-1",
              target: "_blank",
              description: "Desc 1",
              linkTitle: "View More",
              link1: "/button-link",
              icon: "/icon1.png",
            },
          ],
        },
      ],
    };

    render(<Partner data={mockData} />);

    expect(screen.getByTestId("site-container")).toBeInTheDocument();
    expect(screen.getByTestId("accordion")).toBeInTheDocument();
    expect(screen.getByTestId("accordion-item")).toBeInTheDocument();
    expect(screen.getByTestId("accordion-header")).toHaveTextContent("FAQ Title 1");
    expect(screen.getByTestId("partner-card")).toHaveTextContent("Partner 1");
    expect(screen.getByRole("img")).toHaveAttribute("src", "https://aemhost.example.com/image1.jpg");
    expect(screen.getByRole("img")).toHaveAttribute("alt", "Partner 1");
  });

  it("renders description when no subLinks are present", () => {
    const mockData = {
      faqlist: [
        {
          label: "FAQ Title 2",
          description: "<strong>Description only</strong>",
        },
      ],
    };

    render(<Partner data={mockData} />);

    expect(screen.getByTestId("accordion-header")).toHaveTextContent("FAQ Title 2");
    expect(screen.getByTestId("description").innerHTML).toContain("<strong>Description only</strong>");
  });

  it("handles empty faqlist gracefully", () => {
    const { container } = render(<Partner data={{ faqlist: [] }} />);
    expect(container).toBeInTheDocument();
    expect(screen.queryByTestId("accordion-item")).not.toBeInTheDocument();
  });

  it("does not break when data is undefined", () => {
    const { container } = render(<Partner data={undefined} />);
    expect(container).toBeInTheDocument();
    expect(screen.queryByTestId("accordion-item")).not.toBeInTheDocument();
  });
});
