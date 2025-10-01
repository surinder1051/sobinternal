/**
 * @jest-environment jsdom
 */

import React from "react";
import { render } from "@testing-library/react";
import MidSection from "@/templates/provincialPrivacyOffices/_component/MidSection";

describe("MidSection Component", () => {
  const mockProps = {
    text: "<h1>Test Heading</h1><p>This is some test content.</p>",
  };

  it("should render content when valid props are provided", () => {
    const { container } = render(<MidSection props={mockProps} />);

    expect(container.innerHTML).toContain("Test Heading");
    expect(container.innerHTML).toContain("This is some test content.");
  });

  it("should render empty content if props.text is missing", () => {
    const { container } = render(<MidSection props={{}} />);
    const box = container.querySelector("div div");
    expect(box).toBeInTheDocument();
    expect(box?.textContent?.trim()).toBe("");
  });

  it("should render empty content if props is undefined", () => {
    const { container } = render(<MidSection />);
    const box = container.querySelector("div div");
    expect(box).toBeInTheDocument();
    expect(box?.textContent?.trim()).toBe("");
  });

  it("should render empty content if props.text is empty string", () => {
    const { container } = render(<MidSection props={{ text: "" }} />);
    const box = container.querySelector("div div");
    expect(box).toBeInTheDocument();
    expect(box?.textContent?.trim()).toBe("");
  });

  it("should safely render dangerouslySetInnerHTML", () => {
    const safeProps = {
      text: "<h2>Dangerous HTML</h2><p><a href='#'>Link here</a></p>",
    };

    const { container } = render(<MidSection props={safeProps} />);

    expect(container.innerHTML).toContain("Dangerous HTML");
    expect(container.innerHTML).toContain("Link here");
  });
});
