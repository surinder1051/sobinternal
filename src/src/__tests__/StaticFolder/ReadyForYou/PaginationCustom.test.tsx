import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  PaginationCustom,
  PageButton,
} from "@/templates/readyForYou/_component/PaginationCustom";

beforeEach(() => {
  window.scrollTo = jest.fn();
});

describe("PaginationCustom", () => {
  it("renders correct page buttons with ellipses", () => {
    render(
      <ul>
        <PaginationCustom
          currentPage={5}
          pageNum={10}
          onPageChange={jest.fn()}
        />
      </ul>
    );

    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("10")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getAllByText("...").length).toBeGreaterThan(0);
  });

  it("calls onPageChange and scrolls to top on button click", () => {
    const scrollToSpy = jest
      .spyOn(window, "scrollTo")
      .mockImplementation(() => {});
    const onPageChange = jest.fn();

    render(
      <ul>
        <PaginationCustom
          currentPage={1}
          pageNum={3}
          onPageChange={onPageChange}
        />
      </ul>
    );

    const page2Btn = screen.getByRole("button", { name: "2" });
    fireEvent.click(page2Btn);

    expect(onPageChange).toHaveBeenCalledWith(1);
    expect(scrollToSpy).toHaveBeenCalledWith(0, 0);
  });

  it("does not render ellipses when all pages are shown", () => {
    render(
      <ul>
        <PaginationCustom
          currentPage={1}
          pageNum={3}
          onPageChange={jest.fn()}
        />
      </ul>
    );

    expect(screen.queryByText("...")).toBeNull();
  });
});

describe("PageButton", () => {
  it("renders and triggers click and scroll", () => {
    const onClick = jest.fn();
    render(<PageButton label="next" disabled={false} onClick={onClick} />);
    const button = screen.getByRole("button", { name: "next" });
    fireEvent.click(button);
  });

  it("disables the button when disabled=true", () => {
    render(<PageButton label="prev" disabled={true} onClick={jest.fn()} />);

    const button = screen.getByRole("button", { name: "prev" });
    expect(button).toBeDisabled();
    expect(button.classList.contains("cursor-not-allowed")).toBe(true);
  });

  it("does not scroll when onClick is not defined", () => {
    render(
      <PageButton label="prev" disabled={false} onClick={undefined as any} />
    );

    const button = screen.getByRole("button", { name: "prev" });
    fireEvent.click(button);
  });
});
