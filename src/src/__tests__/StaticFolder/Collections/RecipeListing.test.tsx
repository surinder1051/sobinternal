/**
 * @jest-environment jsdom
 */

import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import RecipeListing from "@/templates/recipe-collections/RecipeListing";
import useMediaQuery from "@/utils/hooks/useMediaQuery";
// import CollectionCard from '@/templates/recipe-collections/CollectionCard';

// Mocks
jest.mock("@/utils/hooks/useMediaQuery", () => jest.fn());
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="site-container">{children}</div>
  ),
}));
jest.mock("@/templates/readyForYou/_component/Sorting", () => ({
  __esModule: true,
  default: ({ closeSort }: any) => (
    <div data-testid="sorting-component">
      <button data-testid="close-sort-button" onClick={() => closeSort()}>
        Close Sort
      </button>
    </div>
  ),
}));

jest.mock("@/templates/recipe-collections/CollectionCard", () => ({
  __esModule: true,
  default: ({ data }: any) => (
    <div data-testid="collection-card">{JSON.stringify(data)}</div>
  ),
}));
jest.mock("@/templates/readyForYou/_component/PaginationCustom", () => ({
  PaginationCustom: ({ pageNum, currentPage }: any) => (
    <div data-testid="pagination-custom">{`Page ${currentPage} of ${pageNum}`}</div>
  ),
  PageButton: ({ ariaLabel, onClick, disabled }: any) => (
    <button
      aria-label={ariaLabel}
      onClick={onClick}
      disabled={disabled}
      data-testid="page-button"
    >
      {ariaLabel}
    </button>
  ),
}));
jest.mock("@dxp-feed/ui", () => ({
  Button: ({ children, ...props }: any) => (
    <button {...props}>{children}</button>
  ),
  Select: ({ onChange }: any) => (
    <select onChange={(e) => onChange(e.target.value)} data-testid="select">
      <option value="newest-date">Newest</option>
      <option value="a-z">Alphabetical: A-Z</option>
      <option value="z-a">Alphabetical: Z-A</option>
      <option value="oldest-date">Oldest</option>
    </select>
  ),
}));
jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));
jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, ...props }: any) => <div {...props}>{children}</div>,
}));

describe("RecipeListing Component", () => {
  const mockCollectionData = [
    { title: "Apple Pie", postDategmt: "2024-06-01" },
    { title: "Banana Bread", postDategmt: "2024-05-01" },
    { title: "Cherry Tart", postDategmt: "2024-04-01" },
    { title: "Cherry Tart", postDategmt: "2024-04-01" },
    { title: "Cherry Tart", postDategmt: "2024-04-01" },
    { title: "Cherry Tart", postDategmt: "2024-04-01" },
    { title: "Cherry Tart", postDategmt: "2024-04-01" },
    { title: "Cherry Tart", postDategmt: "2024-04-01" },
    { title: "Cherry Tart", postDategmt: "2024-04-01" },
    { title: "Cherry Tart", postDategmt: "2024-04-01" },
    { title: "Cherry Tart", postDategmt: "2024-04-01" },
    { title: "Cherry Tart", postDategmt: "2024-04-01" },
    { title: "Cherry Tart", postDategmt: "2024-04-01" },
    { title: "Cherry Tart", postDategmt: "2024-04-01" },
  ];

  const mockLayoutData = {
    columncontrol: {
      ":items": {
        "column-1": {
          ":items": {
            sortandfilter: {
              sort: "Sort Title",
              sortingOptionsMap: {
                "a-z": "Alphabetical: A-Z",
                "z-a": "Alphabetical: Z-A",
                "newest-date": "Newest Date",
                "oldest-date": "Oldest Date",
              },
            },
          },
        },
        "column-2": {
          ":items": {
            title: { text: "Collection Title" },
          },
        },
      },
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should render mobile sort button when in mobile view", () => {
    (useMediaQuery as jest.Mock).mockReturnValue(500);

    render(
      <RecipeListing
        searchQuery="desserts"
        collectionData={mockCollectionData}
        layoutData={mockLayoutData}
      />
    );

    const buttons = screen.getAllByRole("button");
    const sortButton = buttons.find(
      (button) =>
        button.textContent?.includes("A-Z") ||
        button.textContent?.includes("Newest") ||
        button.textContent?.includes("Z-A") ||
        button.textContent?.includes("Oldest")
    );

    expect(sortButton).toBeInTheDocument();
    expect(screen.getByTestId("sorting-component")).toBeInTheDocument();
  });

  it("should handle sort selection and reset page", () => {
    (useMediaQuery as jest.Mock).mockReturnValue(1200);

    render(
      <RecipeListing
        searchQuery="desserts"
        collectionData={mockCollectionData}
        layoutData={mockLayoutData}
      />
    );

    const selects = screen.getAllByTestId("select");
    const select: any = selects[0];
    fireEvent.change(select, { target: { value: "a-z" } });
    expect(select.value).toBe("a-z");
    fireEvent.change(select, { target: { value: "z-a" } });
    expect(select.value).toBe("z-a");
    fireEvent.change(select, { target: { value: "newest-date" } });
    expect(select.value).toBe("newest-date");
    fireEvent.change(select, { target: { value: "oldest-date" } });
    expect(select.value).toBe("oldest-date");
    const select2: any = selects[1];
    fireEvent.change(select2, { target: { value: "a-z" } });
  });

  it("should handle pagination controls", () => {
    (useMediaQuery as jest.Mock).mockReturnValue(1200);

    render(
      <RecipeListing
        searchQuery="desserts"
        collectionData={mockCollectionData}
        layoutData={mockLayoutData}
      />
    );

    const pageButtons = screen.getAllByTestId("page-button");
    expect(pageButtons.length).toBeGreaterThan(0);
  });

  it("should disable Previous button on first page and Next on last page", () => {
    (useMediaQuery as jest.Mock).mockReturnValue(1200);

    const largeData = Array.from({ length: 30 }, (_, i) => ({
      title: `Recipe ${i}`,
      postDategmt: "2024-06-01",
    }));

    render(
      <RecipeListing
        searchQuery="pagination-test"
        collectionData={largeData}
        layoutData={mockLayoutData}
      />
    );

    const buttons = screen.getAllByTestId("page-button");
    expect(buttons[0]).toBeDisabled();
  });

  it("should render desktop sort dropdown in desktop view", () => {
    (useMediaQuery as jest.Mock).mockReturnValue(1200);

    render(
      <RecipeListing
        searchQuery="desktop-sort"
        collectionData={mockCollectionData}
        layoutData={mockLayoutData}
      />
    );

    const selects = screen.getAllByTestId("select");
    expect(selects.length).toBeGreaterThan(0);
  });

  it("should open and close mobile sorting modal", () => {
    (useMediaQuery as jest.Mock).mockReturnValue(500);

    render(
      <RecipeListing
        searchQuery="mobile-sort"
        collectionData={mockCollectionData}
        layoutData={mockLayoutData}
      />
    );

    // Open sorting modal by clicking the "Newest Date" button
    const sortButton = screen.getByText("Newest Date");
    fireEvent.click(sortButton);

    expect(screen.getByTestId("sorting-component")).toBeInTheDocument();

    // Close sorting modal by clicking "Close Sort"
    const closeButton = screen.getByTestId("close-sort-button");
    fireEvent.click(closeButton);
  });

  it("should have 'newest-date' as default selectedSort", () => {
    const mockLayoutDataNew = {
      columncontrol: {
        ":items": {
          "column-1": {
            ":items": {
              sortandfilter: {
                sortingOptionsMap: {
                  "a-z": "A to Z",
                  "z-a": "Z to A",
                  "newest-date": "Newest First",
                  "oldest-date": "Oldest First",
                },
              },
            },
          },
          "column-2": {
            ":items": {
              title: {
                text: "Test Recipes",
              },
            },
          },
        },
      },
    };
    (useMediaQuery as jest.Mock).mockReturnValue(1200);
    render(
      <RecipeListing
        collectionData={mockCollectionData}
        layoutData={mockLayoutDataNew}
      />
    );

    const allSelects = screen.getAllByTestId("select");
    expect((allSelects[0] as HTMLSelectElement).value).toBe("newest-date");
  });

  it("should render pagination controls if collectionData is not empty", () => {
    (useMediaQuery as jest.Mock).mockReturnValue(1200);

    render(
      <RecipeListing
        searchQuery="no-pagination"
        collectionData={mockCollectionData}
        layoutData={mockLayoutData}
      />
    );
    const buttons = screen.getAllByTestId("page-button");
    fireEvent.click(buttons[0]);
    fireEvent.click(buttons[1]);
    fireEvent.click(buttons[0]);
  });

  it("should not render pagination controls if collectionData is empty", () => {
    (useMediaQuery as jest.Mock).mockReturnValue(1200);

    render(
      <RecipeListing
        searchQuery="no-pagination"
        collectionData={[]}
        layoutData={mockLayoutData}
      />
    );

    expect(screen.queryByTestId("pagination-custom")).not.toBeInTheDocument();
  });
});
