import React from "react";
import { render, screen } from "@testing-library/react";
import TermCondition from "@/templates/verifiedprices/_components/TermsCondition";

describe("TermCondition Component", () => {
  it("renders nothing if faqlist is missing", () => {
    const { container } = render(<TermCondition props={{}} />);
    expect(container.querySelectorAll("button").length).toBe(0);
  });

  it("renders nothing if props is undefined", () => {
    const { container } = render(<TermCondition />);
    expect(container.querySelectorAll("button").length).toBe(0);
  });

  it("renders AccordionItems when valid faqlist is passed", () => {
    const mockFaqList = {
      faqlist: [
        {
          label: "<p>FAQ 1 Title</p>",
          description: "<p>FAQ 1 Description</p>",
        },
        {
          label: "<p>FAQ 2 Title</p>",
          description: "<p>FAQ 2 Description</p>",
        },
      ],
    };
    render(<TermCondition props={mockFaqList} />);

    expect(screen.getByText("FAQ 1 Title")).toBeInTheDocument();
    expect(screen.getByText("FAQ 2 Title")).toBeInTheDocument();
  });

  it("renders Accordion with empty content when label and description are empty", () => {
    const mockFaqList = {
      faqlist: [{ label: "", description: "" }],
    };

    const { container } = render(<TermCondition props={mockFaqList} />);
    const buttons = container.querySelectorAll("button");

    // One header button rendered
    expect(buttons.length).toBe(1);
    expect(buttons[0].textContent?.trim()).toBe("");
  });
});
