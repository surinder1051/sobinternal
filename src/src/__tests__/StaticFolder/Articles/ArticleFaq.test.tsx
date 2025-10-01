import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import ArticleFaq from "@/templates/articles/ArticleSingle/_component/ArticleFaq";


jest.mock("../../../templates/articles/CommonFunctions", () => ({
  AddFULLAEMURL: (html: string) => html,
}));

describe("ArticleFaq", () => {
  const faqs = [
    { question: "What is FAQ?", answer: "<p>This is an answer.</p>" },
    { question: "How does it work?", answer: "<p>It works like this.</p>" },
  ];

  it("renders the title if provided", () => {
    render(<ArticleFaq faqs={faqs} title="FAQ Section" />);
    expect(screen.getByText("FAQ Section")).toBeInTheDocument();
  });

  it("renders all FAQ questions", () => {
    render(<ArticleFaq faqs={faqs} />);
    expect(screen.getByText("What is FAQ?")).toBeInTheDocument();
    expect(screen.getByText("How does it work?")).toBeInTheDocument();
  });

  it("renders default open answer and expands another on click", () => {
    render(<ArticleFaq faqs={faqs} />);

    // Default open answer
    expect(screen.getByText("This is an answer.")).toBeInTheDocument();

    // Click to open second FAQ
    fireEvent.click(screen.getByText("How does it work?"));
    expect(screen.getByText("It works like this.")).toBeInTheDocument();
  });

  it("renders only wrapper if faqs is empty", () => {
    const { container } = render(<ArticleFaq faqs={[]} />);
    
    // No Accordion headers
    expect(screen.queryAllByRole("button")).toHaveLength(0);

    // No FAQ answers
    expect(container.querySelectorAll("[aria-labelledby^='item-']")).toHaveLength(0);
  });

});
