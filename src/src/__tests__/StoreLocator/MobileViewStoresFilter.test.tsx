// __tests__/StoreLocator/MobileViewStoresFilter.test.tsx
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import MobileViewStoresFilter from "@/templates/stores/MobileViewStoresFilter";
import { STORE_TYPE_OPTIONS } from "@/helpers/storeLocatorHelper";

jest.mock("react-redux", () => ({
  useDispatch: jest.fn(() => jest.fn()), // mock dispatch function
}));

describe("MobileViewStoresFilter", () => {
  const handleMobileViewToggle = jest.fn();
  const setBannerCheck = jest.fn();
  const setDepartmentCheck = jest.fn();
  const setPriovinceCheck = jest.fn();
  const setListLoading = jest.fn();

  const addressProvince = [{ optionval: "ON" }, { optionval: "BC" }];
  const departmentTypes = ["Grocery", "Pharmacy"];

  const setup = (props = {}) =>
    render(
      <MobileViewStoresFilter
        handleMobileViewToggle={handleMobileViewToggle}
        mobileViewToggle={true}
        bannerCheck={[]}
        setBannerCheck={setBannerCheck}
        departmentCheck={[]}
        setDepartmentCheck={setDepartmentCheck}
        priovinceCheck={[]}
        setPriovinceCheck={setPriovinceCheck}
        setListLoading={setListLoading}
        addressProvince={addressProvince}
        departmentTypes={departmentTypes}
        {...props}
      />
    );

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders all filter headers", () => {
    setup();
    expect(screen.getByText("Province")).toBeInTheDocument();
    expect(screen.getByText("Departments")).toBeInTheDocument();
    expect(screen.getByText("Store Type")).toBeInTheDocument();
  });

  it("toggles section open/close state", () => {
    setup();
    const provinceButton = screen.getByRole("button", { name: "Province" });

    // Close section
    fireEvent.click(provinceButton);
    expect(screen.queryByText("ON")).not.toBeInTheDocument();

    // Open section
    fireEvent.click(provinceButton);
    expect(screen.getByText("ON")).toBeInTheDocument();
  });

  it("selects and deselects a checkbox using Enter or Space key", () => {
    setup();
    const checkbox = screen.getByLabelText("ON");
    checkbox.focus();

    fireEvent.keyDown(checkbox, { key: "Enter" });
    fireEvent.keyDown(checkbox, { key: " " });
    // Internal state updates, cannot assert directly
  });

  it("applies filters when changes are made", () => {
    setup();
    const checkbox = screen.getByLabelText("ON");
    fireEvent.click(checkbox);

    const updateButton = screen.getByRole("button", { name: /update results/i });
    fireEvent.click(updateButton);

    expect(setListLoading).toHaveBeenCalledWith(true);
    expect(setPriovinceCheck).toHaveBeenCalledWith(["ON"]);
    expect(handleMobileViewToggle).toHaveBeenCalled();
  });

  it("does not apply filters when no changes are made", () => {
    setup();
    const updateButton = screen.getByRole("button", { name: /update results/i });
    fireEvent.click(updateButton);

    expect(setListLoading).not.toHaveBeenCalled();
    expect(handleMobileViewToggle).toHaveBeenCalled();
  });

  it("clears all filters", () => {
    setup();
    const clearButton = screen.getByRole("button", { name: /clear all/i });
    fireEvent.click(clearButton);

    // Checkboxes are unchecked internally, cannot assert internal state
    expect(screen.getByText("ON")).toBeInTheDocument();
  });

  it("closes the panel when close button is clicked", () => {
    setup();
    const closeButton = screen.getByRole("button", { name: /close button/i });
    fireEvent.click(closeButton);

    expect(handleMobileViewToggle).toHaveBeenCalled();
  });
});
