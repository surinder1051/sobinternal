import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import FilterAccordian from "@/templates/readyForYou/_component/Filter/FilterAccordian";

// Mock dependencies
jest.mock("@dxp-feed/ui/Accordion", () => ({
  Accordion: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  AccordionHeader: ({ children, ...props }: any) => (
    <div {...props}>{children}</div>
  ),
  AccordionItem: ({ children, ...props }: any) => (
    <div {...props}>{children}</div>
  ),
  AccordionPanel: ({ children, ...props }: any) => (
    <div {...props}>{children}</div>
  ),
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

jest.mock("@dxp-feed/ui/Checkbox", () => ({
  Checkbox: ({ id, checked, onChange, className }: any) => (
    <input
      data-testid={id}
      type="checkbox"
      id={id}
      className={className}
      checked={checked}
      onChange={onChange}
    />
  ),
}));

describe("FilterAccordian", () => {
  it("renders all static filter checkboxes", () => {
    render(<FilterAccordian attribute="retail" name="Retail Categories" />);

    expect(screen.getByText("Retail Categories")).toBeInTheDocument();

    // Assert all labels are rendered
    expect(screen.getByLabelText("Category 1")).toBeInTheDocument();
    expect(screen.getByLabelText("Category 2")).toBeInTheDocument();
    expect(screen.getByLabelText("Category 3")).toBeInTheDocument();
    expect(screen.getByLabelText("Category 4")).toBeInTheDocument();
  });

  it("toggles checkbox state on click", () => {
    render(<FilterAccordian attribute="retail" name="Retail Categories" />);

    const checkbox = screen.getByTestId("checkbox-0") as HTMLInputElement;

    expect(checkbox.checked).toBe(false);

    fireEvent.click(checkbox);
    expect(checkbox.checked).toBe(true);

    fireEvent.click(checkbox);
    expect(checkbox.checked).toBe(false);
  });

  it("associates labels with checkboxes using htmlFor", () => {
    render(<FilterAccordian attribute="retail" name="Retail Categories" />);

    const checkbox = screen.getByTestId("checkbox-2");
    const label = screen.getByText("Category 3");

    expect(label).toBeInTheDocument();
    expect(label.getAttribute("for")).toBe("checkbox-2");
    expect(checkbox.getAttribute("id")).toBe("checkbox-2");
  });
});
