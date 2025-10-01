import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import AlgoliaPagination from "@/templates/algolia/Pagination";
import { usePagination } from "@dxp-feed/algolia";
import { GLOBAL_SEARCH_RESULTS_SECTIONS } from "@/utils/constant";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
  useSearchParams: jest.fn(),
  usePathname: jest.fn(),
}));

jest.mock("@dxp-feed/algolia", () => ({
  usePagination: jest.fn(),
}));

const mockPush = jest.fn();

const createSearchParams = (params: Record<string, string>) =>
  new URLSearchParams(params as Record<string, string>);

describe("AlgoliaPagination", () => {
  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });
    (usePathname as jest.Mock).mockReturnValue("/search");
    mockPush.mockClear();
  });

  const defaultPagination = {
    nbPages: 5,
    currentRefinement: 0,
    refine: jest.fn(),
    nbHits: 100,
  };

  const renderComponent = ({
    itemPerPage = 10,
    page = "1",
    itemsPerPage = "10",
    currentTab = "PRODUCT",
    nbHits = 100,
  } = {}) => {
    const refineMock = jest.fn();
    (usePagination as jest.Mock).mockReturnValue({
      nbPages: 5,
      currentRefinement: 1,
      refine: refineMock,
      nbHits,
    });

    (useSearchParams as jest.Mock).mockReturnValue(
      createSearchParams({
        page,
        itemsPerPage,
        tab: currentTab,
      })
    );

    const utils = render(
      <AlgoliaPagination
        type={GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT}
        itemPerPage={itemPerPage}
        changeItemPerPage={jest.fn()}
      />
    );

    return { ...utils, refineMock };
  };

  it("should render pagination when nbHits > 0", () => {
    renderComponent({ nbHits: 100 });

    const buttons = screen.getAllByRole("button");
    const prevButton = buttons.find((btn) =>
      btn.querySelector("span")?.className.includes("icon-prev-arrow")
    );
    expect(prevButton).toBeInTheDocument();
  });

  it("should not render pagination when nbHits == 0", () => {
    (usePagination as jest.Mock).mockReturnValue({
      ...defaultPagination,
      nbHits: 0,
    });
    renderComponent();
    expect(screen.queryByLabelText("Previous Arrow")).not.toBeInTheDocument();
  });

  it("should navigate to next and previous pages", () => {
    renderComponent({
      page: "2", // current page = 2 (index 1)
      nbHits: 50, // ensure pagination is shown
    });

    const nextButton = screen.getByRole("button", {
      name: /icon-next-arrow/i,
    });

    fireEvent.click(nextButton);
    expect(mockPush).toHaveBeenCalledWith(expect.stringContaining("page=3"), {
      scroll: false,
    });

    const prevButton = screen.getByRole("button", {
      name: /icon-prev-arrow/i,
    });

    fireEvent.click(prevButton);
    expect(mockPush).toHaveBeenCalledWith(expect.stringContaining("page=2"), {
      scroll: false,
    });
  });

  it("should handle dropdown change and update URL", () => {
    renderComponent();
    // Use combobox role for select button
    const select = screen.getByRole("combobox", { name: /10 \/ page/i });
    fireEvent.mouseDown(select);

    // Use role option and name for option
    const option = screen.getByRole("option", { name: "20 / Page" });
    fireEvent.click(option);

    expect(mockPush).toHaveBeenCalledWith(
      expect.stringContaining("itemsPerPage=20"),
      { scroll: false }
    );
  });

  it("should flip dropdown based on space available", () => {
    const { container } = renderComponent();
    const select = container.querySelector(".tab");

    // mock DOM position
    const original = HTMLElement.prototype.getBoundingClientRect;
    HTMLElement.prototype.getBoundingClientRect = jest.fn(() => ({
      top: 500,
      bottom: 800,
    })) as any;

    fireEvent.mouseDown(select!);
    expect(select).toHaveClass("[&_ul]:bottom-full");

    HTMLElement.prototype.getBoundingClientRect = original; // cleanup
  });

  it("should handle invalid itemsPerPage by redirecting to nearest valid", () => {
    renderComponent({ itemsPerPage: "999" });
    expect(mockPush).toHaveBeenCalledWith(
      expect.stringContaining("itemsPerPage=100"),
      { scroll: false }
    );
  });

  it("should handle underflow page condition", () => {
    renderComponent({ page: "0" });
    expect(mockPush).toHaveBeenCalledWith(expect.stringContaining("page=1"), {
      scroll: false,
    });
  });

  it("should handle overflow page condition", () => {
    renderComponent({ page: "999" });
    expect(mockPush).toHaveBeenCalledWith(expect.stringContaining("page=5"), {
      scroll: false,
    });
  });

  it("should handle keyboard navigation for pages", async () => {
    renderComponent();
    const pageButton = screen.getByRole("button", { name: "Go to page 2" });
    fireEvent.keyDown(pageButton, { key: "Enter", code: "Enter" });
    expect(mockPush).toHaveBeenCalledWith(expect.stringContaining("page=2"), {
      scroll: false,
    });
  });

  it("should render disabled next and previous buttons when only one page exists", () => {
    const refineMock = jest.fn();
    (usePagination as jest.Mock).mockReturnValue({
      nbPages: 1,
      currentRefinement: 0,
      refine: refineMock,
      nbHits: 10,
    });

    (useSearchParams as jest.Mock).mockReturnValue(
      createSearchParams({
        page: "1",
        itemsPerPage: "10",
        tab: "PRODUCT",
      })
    );

    render(
      <AlgoliaPagination
        type={GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT}
        itemPerPage={10}
        changeItemPerPage={jest.fn()}
      />
    );

    const prevBtn = screen.getByRole("button", {
      name: /icon-prev-arrow/i,
    });
    const nextBtn = screen.getByRole("button", {
      name: /icon-next-arrow/i,
    });

    expect(prevBtn).toBeDisabled();
    expect(nextBtn).toBeDisabled();

    const prevIcon = prevBtn.querySelector("span");
    const nextIcon = nextBtn.querySelector("span");

    expect(prevIcon).toHaveClass("text-grey600");
    expect(nextIcon).toHaveClass("text-grey600");
  });

  it("should flip dropdown on Enter key if space conditions met", () => {
    const { container } = renderComponent();

    const select = container.querySelector(".tab");

    const original = HTMLElement.prototype.getBoundingClientRect;
    HTMLElement.prototype.getBoundingClientRect = jest.fn(() => ({
      top: 500,
      bottom: 800,
    })) as any;

    fireEvent.keyDown(select!, { key: "Enter" });

    expect(select).toHaveClass("[&_ul]:bottom-full");

    HTMLElement.prototype.getBoundingClientRect = original;
  });

  it("should apply correct aria labels", () => {
    renderComponent();
    expect(screen.getByLabelText("Current Page 1")).toBeInTheDocument();
    expect(screen.getByLabelText("Go to page 2")).toBeInTheDocument();
  });
});
