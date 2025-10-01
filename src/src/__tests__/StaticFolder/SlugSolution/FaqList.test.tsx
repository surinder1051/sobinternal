/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Accordian from "@/templates/slugSolution/_components/FaqList";

beforeAll(() => {
    jest.spyOn(console, 'error').mockImplementation((msg) => {
       if (msg.includes('log')) return;
     });
  })

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
}));

jest.mock("@dxp-feed/ui/Accordion", () => ({
  Accordion: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
  AccordionItem: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
  AccordionHeader: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
  AccordionPanel: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => <div>{children}</div>,
}));

describe("Accordian Component", () => {
  const mockProps = {
    props: {
      faqtitle: "Frequently Asked Questions",
      description: "<p>This is a short FAQ description.</p>",
      faqlist: [
        {
          label: "What is your return policy?",
          description: "<p>You can return within 30 days.</p>",
        },
        {
          label: "How do I track my order?",
          description: "<p>Use the tracking link sent to your email.</p>",
        },
      ],
    },
  };

  it("renders the title and description correctly", () => {
    render(<Accordian {...mockProps} />);
    expect(screen.getByText("Frequently Asked Questions")).toBeInTheDocument();
    expect(screen.getByText("This is a short FAQ description.")).toBeInTheDocument();
  });

  it("renders all FAQ items with labels and descriptions", () => {
    render(<Accordian {...mockProps} />);
    expect(screen.getByText("What is your return policy?")).toBeInTheDocument();
    expect(screen.getByText("You can return within 30 days.")).toBeInTheDocument();

    expect(screen.getByText("How do I track my order?")).toBeInTheDocument();
    expect(screen.getByText("Use the tracking link sent to your email.")).toBeInTheDocument();
  });

  it("handles empty props safely", () => {
    render(<Accordian props={{}} />);
    expect(screen.queryByText("Frequently Asked Questions")).not.toBeInTheDocument();
  });

  it("renders no FAQ items if faqlist is not an array", () => {
    render(<Accordian props={{ props: { faqlist: null } }} />);
    expect(screen.queryByText("What is your return policy?")).not.toBeInTheDocument();
  });
});
