import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import QuickLinksList from "@/components/Header/Search/QuickLinksList";

describe("QuickLinksList Component", () => {
  const mockItems = [
    { id: "1", label: "Pizza" },
    { id: "2", label: "Burger" },
    {
      id: "3",
      label:
        "a very long item label that should be truncated because it exceeds the character limit",
    },
    { id: "4", label: "lowercase item" },
  ];
  const mockOnItemClick = jest.fn();
  const mockOnRemoveItem = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders title", () => {
    render(
      <QuickLinksList
        title="Quick Links"
        items={mockItems}
        searchedKeyword=""
        onItemClick={mockOnItemClick}
      />
    );

    expect(screen.getByText("Quick Links")).toBeInTheDocument();
  });

  test("renders loading state", () => {
    render(
      <QuickLinksList
        title="Quick Links"
        items={[]}
        searchedKeyword=""
        onItemClick={mockOnItemClick}
        loading={true}
      />
    );

    // The loading text is split across elements, so we need to check for partial matches
    expect(screen.getByText("Finding the best")).toBeInTheDocument();
    expect(screen.getByText("matches for you...")).toBeInTheDocument();
  });

  test("renders no items text when items are empty", () => {
    render(
      <QuickLinksList
        title="Quick Links"
        items={[]}
        searchedKeyword=""
        onItemClick={mockOnItemClick}
        noItemsText="No items found"
      />
    );

    expect(screen.getByText("No items found")).toBeInTheDocument();
  });

  test("renders list of items", () => {
    render(
      <QuickLinksList
        title="Quick Links"
        items={mockItems}
        searchedKeyword=""
        onItemClick={mockOnItemClick}
      />
    );

    // Check for title case versions
    expect(screen.getByText("Pizza")).toBeInTheDocument();
    expect(screen.getByText("Burger")).toBeInTheDocument();
    expect(screen.getByText("Lowercase Item")).toBeInTheDocument();

    // For the truncated item, check for the beginning part
    expect(screen.getByText(/A Very Long Item Label/)).toBeInTheDocument();
  });

  test("converts labels to title case", () => {
    render(
      <QuickLinksList
        title="Quick Links"
        items={[{ id: "4", label: "lowercase item" }]}
        searchedKeyword=""
        onItemClick={mockOnItemClick}
      />
    );

    expect(screen.getByText("Lowercase Item")).toBeInTheDocument();
  });

  test("truncates long labels", () => {
    render(
      <QuickLinksList
        title="Quick Links"
        items={[
          {
            id: "3",
            label:
              "a very long item label that should be truncated because it exceeds the character limit",
          },
        ]}
        searchedKeyword=""
        onItemClick={mockOnItemClick}
      />
    );

    // Check for the truncated version
    const element = screen.getByText(/A Very Long Item Label/);
    expect(element.textContent).toMatch(/\.\.\.$/); // Should end with ellipsis
  });

  test("calls onItemClick when an item is clicked", () => {
    render(
      <QuickLinksList
        title="Quick Links"
        items={mockItems}
        searchedKeyword=""
        onItemClick={mockOnItemClick}
      />
    );

    fireEvent.click(screen.getByText("Pizza"));
    expect(mockOnItemClick).toHaveBeenCalledWith("Pizza");
  });

  test("calls onRemoveItem when remove button is clicked", () => {
    render(
      <QuickLinksList
        title="Quick Links"
        items={mockItems}
        searchedKeyword=""
        onItemClick={mockOnItemClick}
        onRemoveItem={mockOnRemoveItem}
      />
    );

    const removeButtons = screen.getAllByTestId("remove-button");
    fireEvent.click(removeButtons[0]);
    expect(mockOnRemoveItem).toHaveBeenCalledWith("1");
  });

  test("does not render remove button when onRemoveItem is not provided", () => {
    render(
      <QuickLinksList
        title="Quick Links"
        items={mockItems}
        searchedKeyword=""
        onItemClick={mockOnItemClick}
      />
    );

    expect(screen.queryAllByText("×").length).toBe(0);
  });

  test("highlights searched keyword in items", () => {
    render(
      <QuickLinksList
        title="Quick Links"
        items={mockItems}
        searchedKeyword="Piz"
        onItemClick={mockOnItemClick}
      />
    );

    const highlightedText = screen.getByText("Piz");
    expect(highlightedText).toBeInTheDocument();
    expect(highlightedText.tagName).toBe("SPAN");
  });

  test("handles empty searchedKeyword without errors", () => {
    render(
      <QuickLinksList
        title="Quick Links"
        items={mockItems}
        searchedKeyword=""
        onItemClick={mockOnItemClick}
      />
    );

    // Just verify the component renders without errors
    expect(screen.getByText("Quick Links")).toBeInTheDocument();
    expect(screen.getByText("Pizza")).toBeInTheDocument();
  });

  test("handles whitespace in searchedKeyword", () => {
    render(
      <QuickLinksList
        title="Quick Links"
        items={mockItems}
        searchedKeyword="  Piz  "
        onItemClick={mockOnItemClick}
      />
    );

    const highlightedText = screen.getByText("Piz");
    expect(highlightedText).toBeInTheDocument();
  });
});
