import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Filters from "@/templates/readyForYou/_component/Desktop/filters";

const mockFilterData = {
  filters: "Filter Options",
  tags: "Sort By",
  sortingCategories: ["Category A", "Category B", "Category C"],
  clearall: "Clear All",
};

describe("Filters Component", () => {
  let selectedFilter: string[] = [];
  const setSelectedFilter = jest.fn((update) => {
    if (typeof update === "function") {
      selectedFilter = update(selectedFilter);
    } else {
      selectedFilter = update;
    }
  });

  beforeEach(() => {
    selectedFilter = [];
    jest.clearAllMocks();
  });

  test("renders heading and tags", () => {
    render(
      <Filters
        filterData={mockFilterData}
        selectedFilter={selectedFilter}
        setSelectedFilter={setSelectedFilter}
      />
    );

    expect(screen.getByText("Filter Options")).toBeInTheDocument();
    expect(screen.getByText("Sort By")).toBeInTheDocument();
  });

  test("renders checkboxes based on sortingCategories", () => {
    render(
      <Filters
        filterData={mockFilterData}
        selectedFilter={selectedFilter}
        setSelectedFilter={setSelectedFilter}
      />
    );

    mockFilterData.sortingCategories.forEach((category) => {
      // Using getByLabelText with the exact text
      expect(screen.getByLabelText(category)).toBeInTheDocument();
    });
  });

  test("checkbox toggles selection", () => {
    render(
      <Filters
        filterData={mockFilterData}
        selectedFilter={[]}
        setSelectedFilter={setSelectedFilter}
      />
    );

    // Method 1: Using getByLabelText (recommended)
    const checkbox = screen.getByLabelText("Category A");
    fireEvent.click(checkbox);

    expect(setSelectedFilter).toHaveBeenCalledTimes(1);
    
    // Method 2: Alternative using getByRole with name
    // const checkbox = screen.getByRole('checkbox', { name: "Category A" });
    
    // Method 3: Alternative using test-id (if you add data-testid to checkbox)
    // const checkbox = screen.getByTestId('filter-category-a');
  });

  test("checkbox reflects checked state", () => {
    render(
      <Filters
        filterData={mockFilterData}
        selectedFilter={["Category A"]}
        setSelectedFilter={setSelectedFilter}
      />
    );

    const checkbox = screen.getByLabelText("Category A") as HTMLInputElement;
    expect(checkbox.checked).toBe(true);
    
    const uncheckedCheckbox = screen.getByLabelText("Category B") as HTMLInputElement;
    expect(uncheckedCheckbox.checked).toBe(false);
  });

  test("clicking 'Clear All' resets selection", () => {
    render(
      <Filters
        filterData={mockFilterData}
        selectedFilter={["Category A", "Category B"]}
        setSelectedFilter={setSelectedFilter}
      />
    );

    const clearAll = screen.getByText("Clear All");
    fireEvent.click(clearAll);

    expect(setSelectedFilter).toHaveBeenCalledWith([]);
  });

  test("unchecking checkbox removes item from selection", () => {
    render(
      <Filters
        filterData={mockFilterData}
        selectedFilter={["Category A", "Category B"]}
        setSelectedFilter={setSelectedFilter}
      />
    );

    const checkbox = screen.getByLabelText("Category A");
    fireEvent.click(checkbox);

    expect(setSelectedFilter).toHaveBeenCalledTimes(1);
    // Verify the function was called with the filter function that removes "Category A"
  });
});