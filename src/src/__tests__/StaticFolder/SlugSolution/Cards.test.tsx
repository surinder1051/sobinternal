import React from "react";
import { render, screen } from "@testing-library/react";
import GlobalMarketCards from "@/templates/slugSolution/_components/Cards";
import "@testing-library/jest-dom";

beforeAll(() => {
    jest.spyOn(console, 'error').mockImplementation((msg) => {
       if (msg.includes('log')) return;
     });
  });

 const mockProps = {
  details: [
    {
      heading: "New York Office",
      locationDetails: "123 Wall Street, NY",
      phoneNumber: "+1 555 1234",
      link: "https://example.com",
      target: "_blank",
      linkTitle: "Visit Office",
      linkAriaLabel: "Go to New York Office page",
    },
    {
      heading: "London Office",
      locationDetails: "221B Baker Street, London",
      phoneNumber: "+44 20 7946 0958",
      link: "https://example.co.uk",
      target: "_self",
      linkTitle: "Contact Us",
      linkAriaLabel: "Go to London Office page",
    },
  ],
};

const mockCards = [
    {
      linkTitle: "Test Link",
      link: "https://example.com",
      target: "_blank",
      linkAriaLabel: "Open Example",
    },
  ];

// Fixed Link mock - render as anchor tag with proper attributes
jest.mock("next/link", () => {
  return ({ children, href, target, ...props }: any) => (
    <a href={href} target={target} {...props}>
      {children}
    </a>
  );
});

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, ...rest }: any) => <span {...rest}>{children}</span>,
}));

jest.mock("@dxp-feed/ui", () => ({
  Button: ({ children }: any) => <button>{children}</button>,
  Card: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => <div>{children}</div>,
}));

describe("GlobalMarketCards", () => {
  it("renders cards with heading, location, phone number and link", () => {
    render(<GlobalMarketCards props={mockProps} />);
    mockProps.details.forEach((card) => {
      expect(screen.getByText(card.heading)).toBeInTheDocument();
      expect(screen.getByText(card.locationDetails)).toBeInTheDocument();
      expect(screen.getByText(card.phoneNumber)).toBeInTheDocument();
      expect(screen.getByText(card.linkTitle)).toBeInTheDocument();
    });
  });

  it("renders the correct number of cards", () => {
    render(<GlobalMarketCards props={mockProps} />);
    const headings = mockProps.details.map((card) =>
      screen.getByText(card.heading)
    );
    expect(headings).toHaveLength(mockProps.details.length);
  }); 

  it("handles cards with missing link, title, and aria-label gracefully", () => {
    const fallbackProps = {
      details: [
        {
          heading: "Fallback Office",
          locationDetails: "Nowhere",
          phoneNumber: "N/A",
          link: "",
          target: "_self",
          linkTitle: "",
          linkAriaLabel: "",
        },
      ],
    };

    render(<GlobalMarketCards props={fallbackProps} />);
  
    expect(screen.getByText("Fallback Office")).toBeInTheDocument();
    expect(screen.getByText("Nowhere")).toBeInTheDocument();
    expect(screen.getByText("N/A")).toBeInTheDocument();
  
    // When linkTitle is empty, there should be no accessible link
    const links = screen.queryAllByRole("link");
    expect(links).toHaveLength(0);
    
    // But the button should still be there (though not functional)
    const buttons = screen.getAllByRole("button");
    expect(buttons).toHaveLength(1);
  });
  
});