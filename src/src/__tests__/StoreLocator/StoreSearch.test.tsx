import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import StoreSearch from "@/templates/stores/StoreSearch";
import "@testing-library/jest-dom";

const suggestionList = [
  { description: "Toronto, ON, Canada", place_id: "1" },
  { description: "Toronto Airport", place_id: "2" },
];

const setup = (overrideProps = {}) => {
  const props = {
    searchTerm: "toronto",
    suggestionOpen: true,
    suggestedLocations: suggestionList,
    selectedLocation: suggestionList[0],
    setSearchTerm: jest.fn(),
    setSuggestionOpen: jest.fn(),
    handleSuggestionSearch: jest.fn(),
    handleSuggestedStoreSelection: jest.fn(),
    handleFindByMyLocation: jest.fn(),
    handleSelectLocation: jest.fn(),
    suggestionsLoading: false,
    handleClearSelectedLocation: jest.fn(),
    ...overrideProps,
  };

  render(<StoreSearch {...props} />);
  return props;
};

describe("StoreSearch – Complete Tests", () => {
  it("renders input and shows clear button", () => {
    setup();
    expect(screen.getByRole("combobox")).toBeInTheDocument();
    expect(screen.getByLabelText("Clear search input")).toBeInTheDocument();
  });

  it("shows search icon when input is empty", () => {
    setup({ searchTerm: "" });
    expect(screen.getByText((_, el) => el?.classList.contains("icon-search"))).toBeInTheDocument();
  });

  it("calls clear selected location handler on clear button click", () => {
    const props = setup();
    fireEvent.click(screen.getByLabelText("Clear search input"));
    expect(props.handleClearSelectedLocation).toHaveBeenCalled();
  });

  it("disables Search button when no selectedLocation", () => {
    setup({ selectedLocation: null });
    const searchBtn = screen.getByRole("button", { name: "Search" });
    expect(searchBtn).toBeDisabled();
  });

  it("shows loading when suggestionsLoading is true", () => {
    setup({ suggestionsLoading: true });
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("shows no results when suggestedLocations is empty", () => {
    setup({ suggestedLocations: [], suggestionsLoading: false });
    expect(screen.getByText("No address found")).toBeInTheDocument();
  });

  it("handles mouse click on suggestion item", () => {
    const props = setup();
    const suggestionItem = screen.getByText("Toronto Airport");
    fireEvent.click(suggestionItem);
    expect(props.handleSuggestedStoreSelection).toHaveBeenCalledWith(
      suggestionList[1]
    );
  });

  it("prevents blur via mouseDown on suggestion item", () => {
    const props = setup();
    const suggestionItem = screen.getByText("Toronto Airport");

    const mouseDownEvent = new MouseEvent("mousedown", {
      bubbles: true,
      cancelable: true,
    });
    const preventDefault = jest.fn();
    Object.defineProperty(mouseDownEvent, "preventDefault", {
      value: preventDefault,
    });

    suggestionItem.dispatchEvent(mouseDownEvent);
    expect(preventDefault).toHaveBeenCalled();
  });

  it("renders correct ARIA attributes", () => {
    setup();
    const input = screen.getByRole("combobox");
    expect(input).toHaveAttribute("aria-expanded", "true");
    expect(input).toHaveAttribute("aria-haspopup", "listbox");
    expect(input).toHaveAttribute("aria-controls", "store-search-listbox");

    const list = screen.getByRole("listbox");
    expect(list).toBeInTheDocument();

    const items = screen.getAllByRole("option");
    expect(items.length).toBeGreaterThan(0);
    items.forEach((item) => expect(item).toHaveAttribute("tabIndex", "0"));
  });

  it("clicks on 'Find my current location' button", () => {
    const props = setup();
    const findBtn = screen.getByRole("button", {
      name: /find my current location/i,
    });
    fireEvent.click(findBtn);
    expect(props.handleFindByMyLocation).toHaveBeenCalled();
  });
});
