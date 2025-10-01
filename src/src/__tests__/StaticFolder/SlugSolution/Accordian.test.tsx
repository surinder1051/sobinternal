/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import Accordion from "@/templates/slugSolution/_components/Accordian";
// import Partner from "@/templates/slugSolution/_components/Partner";
import "@testing-library/jest-dom";

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => <div>{children}</div>,
}));

jest.mock("@/templates/slugSolution/_components/Partner", () => ({
  __esModule: true,
  default: ({ data }: any) => <div data-testid="partner-component">{JSON.stringify(data)}</div>,
}));

describe("Accordion Component", () => {
  const mockProps = {
    faqtitle: "Frequently Asked Questions",
    description: "<p>This is the description with <strong>HTML</strong> content.</p>",
    somePartnerProp: "value",
  };

  it("should render the title and description correctly", () => {
    render(<Accordion props={mockProps} />);
  
    expect(screen.getByText("Frequently Asked Questions")).toBeInTheDocument();
     expect(
      screen.getByText((content, element) =>
        element?.tagName.toLowerCase() === "p" &&
        content.includes("This is the description with")
      )
    ).toBeInTheDocument();
  
    expect(screen.getByText("HTML")).toBeInTheDocument();
  });
  

  it("should render the Partner component with props", () => {
    render(<Accordion props={mockProps} />);
    
    const partnerComponent = screen.getByTestId("partner-component");
    expect(partnerComponent).toBeInTheDocument();
    expect(partnerComponent.textContent).toContain("somePartnerProp");
  });

  it("should handle missing props gracefully", () => {
    render(<Accordion props={{}} />);
    
    expect(screen.queryByText("Frequently Asked Questions")).not.toBeInTheDocument();
    expect(screen.queryByTestId("partner-component")).toBeInTheDocument();
  });
});
