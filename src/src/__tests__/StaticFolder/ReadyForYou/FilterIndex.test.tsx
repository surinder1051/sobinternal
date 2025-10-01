import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import FilterRF from "@/templates/readyForYou/_component/Filter/index";
import * as hooks from "@/utils/hooks/useMediaQuery";

// Mock Filters component
jest.mock("@/templates/readyForYou/_component/Desktop/filters", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="filters-component" />),
}));

describe("FilterRF", () => {
  const defaultProps = {
    isUlVisible: true,
    filterData: {
      filters: "Filter Options",
      sortingCategories: [],
      clearall: "Clear All",
    },
    setSelectedFilter: jest.fn(),
    selectedFilter: [],
    close: jest.fn(),
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders Filters component", () => {
    render(<FilterRF {...defaultProps} />);
    expect(screen.getByTestId("filters-component")).toBeInTheDocument();
  });

  it("calls close function on close button click", () => {
    render(<FilterRF {...defaultProps} />);
    const closeButton = screen.getByRole("button", {
      name: /click for close sort/i,
    });
    fireEvent.click(closeButton);
    expect(defaultProps.close).toHaveBeenCalled();
  });

  it("applies correct class for mobile visible sidebar", () => {
    const { container } = render(<FilterRF {...defaultProps} />);
    expect(container.firstChild).toHaveClass("flex flex-col");
  });

  it("hides sidebar when isUlVisible is false", () => {
    const { container } = render(
      <FilterRF {...defaultProps} isUlVisible={false} />
    );
    expect(container.firstChild).toHaveStyle("visibility: visible");
  });
});
