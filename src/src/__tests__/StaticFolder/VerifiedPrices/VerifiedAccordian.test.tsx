/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import VerifiedAccordian from "@/templates/verifiedprices/_components/VerifiedAccordian";

// Mock dependencies
jest.mock("@/helpers/ServerFuncytions", () => ({
  RenderHTML: (content: string) => <p>{content}</p>,
}));

jest.mock("@dxp-feed/ui/Accordion", () => ({
  Accordion: ({ children }: any) => <div data-testid="accordion">{children}</div>,
  AccordionItem: ({ children, id }: any) => <div data-testid={`accordion-item-${id}`}>{children}</div>,
  AccordionHeader: ({ children, id }: any) => <div data-testid={`accordion-header-${id}`}>{children}</div>,
  AccordionPanel: ({ children, id }: any) => <div data-testid={`accordion-panel-${id}`}>{children}</div>,
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children }: any) => <div>{children}</div>,
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children }: any) => <div>{children}</div>,
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => <div>{children}</div>,
}));

describe("VerifiedAccordian Component", () => {
  const mockProps = {
    props: {
      faqtitle: "Frequently Asked Questions",
      faqlist: [
        {
          label: "What is Max?",
          description: "Max is a fashion brand.",
        },
        {
          label: "Where are your stores located?",
          description: "We are located across India.",
        },
      ],
      bottomdescription: "For more info, contact support.",
    },
  };

  it("renders faq title", () => {
    render(<VerifiedAccordian {...mockProps} />);
    expect(screen.getByText("Frequently Asked Questions")).toBeInTheDocument();
  });

  it("renders all faq items", () => {
    render(<VerifiedAccordian {...mockProps} />);
    expect(screen.getByText("What is Max?")).toBeInTheDocument();
    expect(screen.getByText("Max is a fashion brand.")).toBeInTheDocument();
    expect(screen.getByText("Where are your stores located?")).toBeInTheDocument();
    expect(screen.getByText("We are located across India.")).toBeInTheDocument();
  });

  it("renders bottom description", () => {
    render(<VerifiedAccordian {...mockProps} />);
    expect(screen.getByText("For more info, contact support.")).toBeInTheDocument();
  });

  it("handles empty faqlist gracefully", () => {
    const emptyFaqProps = {
      props: {
        faqtitle: "Empty FAQ",
        faqlist: [],
        bottomdescription: "Nothing here.",
      },
    };
    render(<VerifiedAccordian {...emptyFaqProps} />);
    expect(screen.getByText("Empty FAQ")).toBeInTheDocument();
    expect(screen.getByText("Nothing here.")).toBeInTheDocument();
  });

  it("handles undefined props gracefully", () => {
    render(<VerifiedAccordian />);
    // Should not crash, no faq title or list
    expect(screen.queryByText("Frequently Asked Questions")).not.toBeInTheDocument();
  });
});
