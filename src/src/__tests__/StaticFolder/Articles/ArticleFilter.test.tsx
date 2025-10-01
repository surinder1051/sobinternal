import React from "react";
import { render, screen } from "@testing-library/react";
import ArticleFilter from "@/templates/articles/_components/ArticleFilter";

// Mock hooks and UI components
jest.mock("@/utils/hooks/useMediaQuery", () => ({
  __esModule: true,
  default: jest.fn(),
}));

jest.mock("@dxp-feed/ui/Select", () => ({
  Select: ({ options }: any) => (
    <select data-testid="sort-select" defaultValue="01">
      {options.map((opt: any) => (
        <option key={opt.optionval} value={opt.optionval}>
          {opt.optionname}
        </option>
      ))}
    </select>
  ),
}));

jest.mock("@dxp-feed/ui/Checkbox", () => ({
  Checkbox: ({ id, checked }: any) => (
    <input type="checkbox" data-testid={`checkbox-${id}`} id={id} checked={checked} readOnly />
  ),
}));

describe("ArticleFilter", () => {
  const useMediaQuery = require("@/utils/hooks/useMediaQuery").default;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders sorting and filters on desktop screen", () => {
    useMediaQuery.mockReturnValue(1440); // Desktop width
  
    render(<ArticleFilter />);
  
    expect(screen.getByText("Sort")).toBeInTheDocument();
    expect(screen.getByTestId("sort-select")).toBeInTheDocument();
    expect(screen.getByText("Filters")).toBeInTheDocument();
  
    expect(screen.getByRole("heading", { name: "Filter 1", level: 4 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Filter 2", level: 4 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Filter 3", level: 4 })).toBeInTheDocument();
  
    expect(screen.getByRole("button", { name: /Update Results/i })).toBeInTheDocument();
    expect(screen.getByText("Clear all")).toBeInTheDocument();
  });
  
  it("does not render anything on mobile screen", () => {
    useMediaQuery.mockReturnValue(480); // Mobile width

    const { container } = render(<ArticleFilter />);
    expect(container).toBeEmptyDOMElement();
  });

  it("treats undefined windowWidth as mobile view", () => {
    useMediaQuery.mockReturnValue(undefined); // triggers ?? 0 fallback

    const { container } = render(<ArticleFilter />);
    expect(container).toBeEmptyDOMElement();
  });

  it("renders checkboxes for each filter", () => {
    useMediaQuery.mockReturnValue(1440);

    render(<ArticleFilter />);
    expect(screen.getByTestId("checkbox-filter-1")).toBeChecked();
    expect(screen.getByTestId("checkbox-filter-2")).toBeChecked();
    expect(screen.getByTestId("checkbox-filter-3")).toBeChecked();
  });

  it("allows selecting a sorting option", () => {
    useMediaQuery.mockReturnValue(1440);

    render(<ArticleFilter />);
    const select = screen.getByTestId("sort-select") as HTMLSelectElement;
    expect(select.value).toBe("01");
  });
});
