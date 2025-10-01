import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Sorting from "@/templates/readyForYou/_component/Sorting";

const mockOptions = [
  { optionname: "Price: Low to High", optionval: "price_low" },
  { optionname: "Price: High to Low", optionval: "price_high" },
];

describe("Sorting component", () => {
  beforeEach(() => {
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: 375,
    });
    window.dispatchEvent(new Event("resize"));
  });

  it("renders sorting options when visible", () => {
    render(
      <Sorting
        isSortVisible={true}
        closeSort={jest.fn()}
        setIsSortVisible={jest.fn()}
        options={mockOptions}
        onChange={jest.fn()}
        selectedSort="price_low"
      />
    );

    expect(screen.getByText("Sort")).toBeInTheDocument();
    expect(screen.getByText("Price: Low to High")).toBeInTheDocument();
    expect(screen.getByText("Price: High to Low")).toBeInTheDocument();
  });

  it("does not render when isSortVisible is false", () => {
    render(
      <Sorting
        isSortVisible={false}
        closeSort={jest.fn()}
        setIsSortVisible={jest.fn()}
        options={mockOptions}
        onChange={jest.fn()}
        selectedSort="price_low"
      />
    );

    const panel = screen.queryByRole("complementary");
    expect(panel?.classList.contains("invisible")).toBe(true);
  });

  it("calls onChange and closeSort when a sort option is clicked", () => {
    const onChange = jest.fn();
    const closeSort = jest.fn();

    render(
      <Sorting
        isSortVisible={true}
        closeSort={closeSort}
        setIsSortVisible={jest.fn()}
        options={mockOptions}
        onChange={onChange}
        selectedSort=""
      />
    );

    fireEvent.click(screen.getByLabelText("Price: Low to High"));

    expect(onChange).toHaveBeenCalledWith("price_low");
    expect(closeSort).toHaveBeenCalled();
  });

  it("does not render anything on desktop view (width > 1023)", () => {
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      configurable: true,
      value: 1200,
    });
    window.dispatchEvent(new Event("resize"));

    const { container } = render(
      <Sorting
        isSortVisible={true}
        closeSort={jest.fn()}
        setIsSortVisible={jest.fn()}
        options={mockOptions}
        onChange={jest.fn()}
        selectedSort=""
      />
    );

    expect(container.firstChild).toBeNull();
  });

  it("calls closeSort when overlay is clicked", () => {
    const closeSort = jest.fn();
    render(
      <Sorting
        isSortVisible={true}
        closeSort={closeSort}
        setIsSortVisible={jest.fn()}
        options={mockOptions}
        onChange={jest.fn()}
        selectedSort=""
      />
    );

    const overlay = screen.getByRole("complementary")
      .previousSibling as HTMLElement;
    fireEvent.click(overlay);
    expect(closeSort).toHaveBeenCalled();
  });

  it("calls closeSort when close button is clicked", () => {
    const closeSort = jest.fn();
    render(
      <Sorting
        isSortVisible={true}
        closeSort={closeSort}
        setIsSortVisible={jest.fn()}
        options={mockOptions}
        onChange={jest.fn()}
        selectedSort=""
      />
    );

    const closeBtn = screen.getByRole("button", { name: "Close sort options" });
    fireEvent.click(closeBtn);
    expect(closeSort).toHaveBeenCalled();
  });

  it("shows selected radio when selectedSort matches optionval", () => {
    render(
      <Sorting
        isSortVisible={true}
        closeSort={jest.fn()}
        setIsSortVisible={jest.fn()}
        options={mockOptions}
        onChange={jest.fn()}
        selectedSort="price_high"
      />
    );

    const selectedRadio = screen.getByLabelText(
      "Price: High to Low"
    ) as HTMLInputElement;
    expect(selectedRadio.checked).toBe(true);
  });

  it("renders no options when options is empty", () => {
    render(
      <Sorting
        isSortVisible={true}
        closeSort={jest.fn()}
        setIsSortVisible={jest.fn()}
        options={[]}
        onChange={jest.fn()}
        selectedSort=""
      />
    );

    expect(screen.getByText("Sort")).toBeInTheDocument();
    expect(screen.queryAllByRole("radio")).toHaveLength(0);
  });
});
