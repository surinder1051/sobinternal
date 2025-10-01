/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import CollectionHeading from "@/components/Collection/CollectionDetail/heading";

describe("CollectionHeading Component", () => {
  it("should render formatted slug as heading", () => {
    render(<CollectionHeading slug="sample-slug" data={{}} />);

    // "Sample Slug" → first letter of each word capitalized, "-" replaced by space
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Sample Slug"
    );
  });

  it("should render title text when provided", () => {
    const mockData = {
      title: { text: "Sample Title" },
    };

    render(<CollectionHeading slug="another-collection" data={mockData} />);

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Another Collection"
    );
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(
      "Sample Title"
    );
  });

  it("should not render title heading if title text is missing", () => {
    const mockData = {
      title: { text: "" }, // empty string
    };

    render(<CollectionHeading slug="test-collection" data={mockData} />);

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "Test Collection"
    );
    expect(screen.queryByRole("heading", { level: 3 })).not.toBeInTheDocument();
  });

  it("should handle missing data object gracefully", () => {
    render(<CollectionHeading slug="no-data" data={null} />);

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      "No Data"
    );
    expect(screen.queryByRole("heading", { level: 3 })).not.toBeInTheDocument();
  });

  it("should handle empty slug gracefully", () => {
    render(<CollectionHeading slug="" data={{}} />);

    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent("");
    expect(screen.queryByRole("heading", { level: 3 })).not.toBeInTheDocument();
  });
});
