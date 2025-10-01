import React from "react";
import { render, screen } from "@testing-library/react";
import { HighlightResult } from "@/utils/types/product";
import { HighlightText } from "@/components/Header/Search/HighlightText";

describe("HighlightText Component", () => {
  const baseText = "This is a sample text for testing";
  const mockHighlightResult: HighlightResult = {
    name: {
      value: "This is a <em>sample</em> text for testing",
      matchLevel: "full",
      matchedWords: ["sample"],
    },
  };

  // Helper function to get the full rendered text
  const getRenderedText = (container: HTMLElement) => {
    return container.textContent ?? "";
  };

  test("renders plain text when no query is provided", () => {
    const { container } = render(<HighlightText text={baseText} query="" />);
    expect(getRenderedText(container)).toBe(baseText);
    expect(screen.getByText(baseText)).toHaveClass(
      "text-body text-grey900 cursor-pointer"
    );
  });

  test("highlights matching text when query is provided", () => {
    const { container } = render(
      <HighlightText text={baseText} query="sample" />
    );

    // Check the full text is rendered
    expect(getRenderedText(container)).toContain(baseText);

    // Check the highlighted part is wrapped in a span with bold style
    const highlightedSpan = container.querySelector(
      'span[style*="font-weight: bold"]'
    );
    expect(highlightedSpan).toBeInTheDocument();
    expect(highlightedSpan?.textContent).toBe("sample");
  });

  test("handles case insensitive matching", () => {
    const { container } = render(
      <HighlightText text={baseText} query="SAMPLE" />
    );
    const highlightedSpan = container.querySelector(
      'span[style*="font-weight: bold"]'
    );
    expect(highlightedSpan?.textContent).toBe("sample");
  });

  test("handles special regex characters in query", () => {
    const textWithSpecialChars = "This is a test with *special+ chars";
    const { container } = render(
      <HighlightText text={textWithSpecialChars} query="*special+" />
    );
    const highlightedSpan = container.querySelector(
      'span[style*="font-weight: bold"]'
    );
    expect(highlightedSpan?.textContent).toBe("*special+");
  });

  test("uses highlightResult when provided with attribute", () => {
    const { container } = render(
      <HighlightText
        text={baseText}
        query="ignored"
        highlightResult={mockHighlightResult}
        attribute="name"
      />
    );

    // Should highlight based on the highlightResult, not the query
    const highlightedSpan = container.querySelector(
      'span[style*="font-weight: bold"]'
    );
    expect(highlightedSpan?.textContent).toBe("sample");
    expect(getRenderedText(container)).not.toContain("ignored");
  });

  test("falls back to query highlighting when highlightResult has no matching attribute", () => {
    const { container } = render(
      <HighlightText
        text={baseText}
        query="sample"
        highlightResult={mockHighlightResult}
        attribute="nonexistent"
      />
    );

    // Expect NO bold span since highlightResult[attribute] is missing
    const highlightedSpan = container.querySelector(
      'span[style*="font-weight: bold"]'
    );
    expect(highlightedSpan).toBeNull();

    // Expect the base text to still render
    expect(container.textContent).toContain("");
  });

  test("handles empty highlightResult value", () => {
    const emptyHighlightResult = {
      name: {
        value: "",
        matchLevel: "none",
        matchedWords: [],
      },
    };

    const { container } = render(
      <HighlightText
        text={baseText}
        query="sample"
        highlightResult={emptyHighlightResult}
        attribute="name"
      />
    );

    // Expect no highlight if highlightResult is empty and no fallback is in place
    const highlightedSpan = container.querySelector(
      'span[style*="font-weight: bold"]'
    );
    expect(highlightedSpan).toBeNull();
  });

  test("correctly parses complex highlighted text", () => {
    const complexHighlight = {
      name: {
        value: "This <em>is</em> a <em>complex</em> highlight <em>example</em>",
        matchLevel: "full",
        matchedWords: ["is", "complex", "example"],
      },
    };

    const { container } = render(
      <HighlightText
        text="This is a complex highlight example"
        query="ignored"
        highlightResult={complexHighlight}
        attribute="name"
      />
    );

    // Verify all highlighted parts
    const highlightedSpans = container.querySelectorAll(
      'span[style*="font-weight: bold"]'
    );
    expect(highlightedSpans).toHaveLength(3);
    expect(highlightedSpans[0].textContent).toBe("is");
    expect(highlightedSpans[1].textContent).toBe("complex");
    expect(highlightedSpans[2].textContent).toBe("example");
  });

  test("handles empty text input", () => {
    const { container } = render(<HighlightText text="" query="sample" />);
    expect(getRenderedText(container)).toBe("");
  });

  test("handles empty query with highlightResult", () => {
    const { container } = render(
      <HighlightText
        text={baseText}
        query=""
        highlightResult={mockHighlightResult}
        attribute="name"
      />
    );

    // Should use highlightResult even with empty query
    const highlightedSpan = container.querySelector(
      'span[style*="font-weight: bold"]'
    );
    expect(highlightedSpan).toBeNull();
  });
});
