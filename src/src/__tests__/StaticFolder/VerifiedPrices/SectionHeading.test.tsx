/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen } from "@testing-library/react";
import SectionHeading from "@/templates/verifiedprices/_components/SectionHeading";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

describe("SectionHeading Component", () => {
  const mockProps = {
    heading: "Sample Heading",
    description:
      "<p>This is a sample description with <strong>HTML</strong>.</p>",
  };

  it("should render heading and description when valid props are provided", () => {
    render(<SectionHeading props={mockProps} />);

    const heading = screen.getByRole("heading", { name: /sample heading/i });
    expect(heading).toBeInTheDocument();
    expect(
      screen.getByText(/this is a sample description/i)
    ).toBeInTheDocument();
  });

  it("should render empty heading and description when props is empty object", () => {
    const { container } = render(<SectionHeading props={{}} />);

    const heading = container.querySelector("h1");
    const description = container.querySelector("p");

    expect(heading?.textContent).toBe("");
    expect(description?.innerHTML.trim()).toBe("");
  });

  it("should render empty heading and description when props is undefined", () => {
    const { container } = render(<SectionHeading />);

    const heading = container.querySelector("h1");
    const description = container.querySelector("p");

    expect(heading?.textContent).toBe("");
    expect(description?.innerHTML.trim()).toBe("");
  });

  it("should safely render dangerouslySetInnerHTML content", () => {
    const htmlDescription = "<p>Description with <a href='#'>link</a>.</p>";
    render(
      <SectionHeading
        props={{ heading: "Test Heading", description: htmlDescription }}
      />
    );

    expect(screen.getByText(/description with/i)).toBeInTheDocument();
    expect(screen.getByRole("link")).toBeInTheDocument();
  });
});
