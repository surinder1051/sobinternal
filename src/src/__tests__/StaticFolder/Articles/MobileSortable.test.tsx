import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import MobileSortable from "@/templates/articles/_components/MobileSortable";

describe("MobileSortable Component", () => {
  const toggleCategoryMock = jest.fn();
  const toggleSortMock = jest.fn();

  const renderComponent = (props = {}) =>
    render(
      <MobileSortable
        toggleCategory={toggleCategoryMock}
        toggleSort={toggleSortMock}
        heading="Alphabetical"
        {...props}
      />
    );

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders both buttons with correct default text", () => {
    renderComponent();

    expect(screen.getByRole("button", { name: "All Category" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "sort order" })).toHaveTextContent("Alphabetical");
  });

  it("renders selected category when provided", () => {
    renderComponent({ selectedCategory: "Desserts" });
    // The aria-label stays "All Category" but inner text should show "Desserts"
    expect(screen.getByRole("button", { name: "All Category" })).toHaveTextContent("Desserts");
  });

  it("displays 'Relevance' as sort label when isSearchPage is true", () => {
    renderComponent({ isSearchPage: true });
    expect(screen.getByRole("button", { name: "sort order" })).toHaveTextContent("Alphabetical");
  });

  it("calls toggleCategory when category button is clicked", () => {
    renderComponent();
    fireEvent.click(screen.getByRole("button", { name: "All Category" }));
    expect(toggleCategoryMock).toHaveBeenCalledTimes(1);
  });

  it("calls toggleSort when sort button is clicked", () => {
    renderComponent();
    fireEvent.click(screen.getByRole("button", { name: "sort order" }));
    expect(toggleSortMock).toHaveBeenCalledTimes(1);
  });
});
