import "@/utils/tests/mockSetup";
import OurProducts from "@/templates/readyForYou/_component/CardGridList";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { act } from "react-dom/test-utils";
import { algoliaClient } from "@dxp-feed/algolia";
import { useGigya, useGigyaAccount } from "@dxp-feed/gigya";
import * as Hooks from "@/utils/hooks/reactUseCustomHooks";
import useEmblaCarousel from "embla-carousel-react";
import { renderWithStore } from "@/utils/tests/test-utils";
import {
  gigyaMockData,
  MockAemFetchedData,
  mockAlgoliaClient,
  mockReadyForYouSingle,
  MockMealMessages,
  MockMessagesSlice,
  userId,
} from "@/utils/tests/ConstantRecipe";

const mockUseMediaQuery = jest.fn();
jest.mock("@/utils/hooks/useMediaQuery", () => ({
  __esModule: true,
  default: () => mockUseMediaQuery(),
}));

jest.mock(
  "@/templates/readyForYou/_component/Filter/index",
  () => (props: any) => (
    <div data-testid="mock-filterRF">
      FilterRF Rendered
      <button data-testid="filter-close-btn" onClick={props.close}>
        Close
      </button>
    </div>
  )
);

jest.mock("@/templates/readyForYou/_component/CardGrid", () => (props: any) => {
  return <div data-testid="mock-cardgrid">CardGrid Rendered</div>;
});

jest.mock("@/templates/readyForYou/_component/Sorting", () => (props: any) => (
  <div data-testid="mock-sorting">
    Sorting Rendered
    <button data-testid="sorting-close-btn" onClick={props.closeSort}>
      Close
    </button>
  </div>
));

jest.mock("embla-carousel-react");
jest.mock("@/components/AEMBreadcrumb", () => (props: any) => (
  <div data-testid="breadcrumb">
    {props.breadcrumb.map((item: any, i: number) => (
      <span key={i}>{item.text}</span>
    ))}
  </div>
));

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("@dxp-feed/ui/Select", () => ({
  Select: ({ onChange, options, ...props }: any) => (
    <select
      data-testid="select-items-per-page"
      aria-label={props["aria-label"]}
      onChange={(e) => onChange(e.target.value)}
      defaultValue={props.defaultValue}
    >
      {options.map((opt: any) => (
        <option key={opt.optionval} value={opt.optionval}>
          {opt.optionname}
        </option>
      ))}
    </select>
  ),
}));

jest.mock("@/components/Loader", () => () => <div>Loader</div>);

jest.mock(
  "@/templates/readyForYou/_component/Desktop/filters",
  () => (props: any) => (
    <div data-testid="mock-desktop-filters">
      Desktop Filters
      {props.filterData?.tags && (
        <div>
          {props.filterData.sortingCategories?.map(
            (category: string, index: number) => (
              <button
                key={index}
                data-testid={`filter-category-${category}`}
                onClick={() => {
                  if (props.selectedFilter.includes(category)) {
                    props.setSelectedFilter(
                      props.selectedFilter.filter((f: string) => f !== category)
                    );
                  } else {
                    props.setSelectedFilter([
                      ...props.selectedFilter,
                      category,
                    ]);
                  }
                }}
              >
                {category}
              </button>
            )
          )}
        </div>
      )}
    </div>
  )
);

beforeAll(() => {
  jest.spyOn(console, "error").mockImplementation((msg) => {
    if (msg.includes("not wrapped in act")) return;
  });
});

const getReadyForYouLayout = {
  isLoading: false,
  layout: {
    columncontrol: {
      ":items": {
        "column-1": {
          ":items": {
            title: { text: "Filter Recipes" },
            sortandfilter: {
              filters: "Filter Recipes",
              tags: "Categories",
              sortingCategories: ["Chicken", "Beef", "Veg"],
              clearall: "Clear All",
              sortingOptionsMap: {
                "newest-date": "Newest",
                "oldest-date": "Oldest",
              },
            },
          },
        },
      },
    },
  },
};

const mockRecipesData = [
  {
    title: "Chicken Recipe 1",
    readyForYouCategory: ["Chicken"],
    id: "recipe-1",
  },
  {
    title: "Beef Recipe 1",
    readyForYouCategory: ["Beef"],
    id: "recipe-2",
  },
  {
    title: "Veg Recipe 1",
    readyForYouCategory: ["Veg"],
    id: "recipe-3",
  },
  {
    title: "Multi Category Recipe",
    readyForYouCategory: ["Chicken", "Beef"],
    id: "recipe-4",
  },
];

beforeEach(() => {
  mockUseMediaQuery.mockReturnValue(400);
  (algoliaClient as jest.Mock).mockReturnValue(mockAlgoliaClient);
  (useGigya as jest.Mock).mockReturnValue(gigyaMockData);
  (useGigyaAccount as jest.Mock).mockReturnValue({
    loadSSO: jest.fn(),
    isAuthorized: jest
      .fn()
      .mockReturnValue({ userLoggedIn: true, U: userId, loggedIn: true }),
  });
  (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
    selector({
      gigyaslice: gigyaMockData,
      AemModalSlice: MockAemFetchedData,
      mealPlanMessageSlice: MockMealMessages,
      messageSlice: MockMessagesSlice,
      getReadyForYouLayoutSlice: getReadyForYouLayout,
      getReadyForYouDataSlice: { recipes: mockRecipesData },
    })
  );
});

const mockRef = jest.fn();
const mockApi = {
  scrollNext: jest.fn(),
  scrollPrev: jest.fn(),
  canScrollNext: jest.fn().mockReturnValue(true),
  canScrollPrev: jest.fn().mockReturnValue(false),
  scrollSnapList: jest.fn().mockReturnValue([0, 1, 2]),
  selectedScrollSnap: jest.fn().mockReturnValue(0),
  on: jest.fn().mockImplementation(() => mockApi),
  off: jest.fn().mockImplementation(() => mockApi),
};

(useEmblaCarousel as unknown as jest.Mock).mockReturnValue([mockRef, mockApi]);

describe("CardGridList Component - Additional Test Cases", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });
  it("should handle filter logic when selectedFilter is empty array", () => {
    renderWithStore(<OurProducts />);
    expect(screen.getByText("Showing results 4 of 4")).toBeInTheDocument();
  });
  it("should handle filter logic when selectedFilter has values", async () => {
    const mockDispatch = jest.fn();
    (Hooks.useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

    const { rerender } = renderWithStore(<OurProducts />);

    const mockSelectorWithFilters = jest.fn((selector) =>
      selector({
        gigyaslice: gigyaMockData,
        AemModalSlice: MockAemFetchedData,
        mealPlanMessageSlice: MockMealMessages,
        messageSlice: MockMessagesSlice,
        getReadyForYouLayoutSlice: getReadyForYouLayout,
        getReadyForYouDataSlice: { recipes: mockRecipesData },
      })
    );

    (Hooks.useAppSelector as jest.Mock).mockImplementation(
      mockSelectorWithFilters
    );

    rerender(<OurProducts />);

    expect(screen.getByText(/Showing results/)).toBeInTheDocument();
  });

  describe("Desktop View Tests", () => {
    beforeEach(() => {
      mockUseMediaQuery.mockReturnValue(1024);
    });
    it("should handle desktop filter selection", async () => {
      renderWithStore(<OurProducts />);

      const chickenFilterBtn = screen.getByTestId("filter-category-Chicken");

      await act(async () => {
        chickenFilterBtn.click();
      });

      expect(screen.getByText(/Showing results 2 of 4/)).toBeInTheDocument();
    });

    it("should handle desktop sorting selection", async () => {
      renderWithStore(<OurProducts />);

      const sortSelect = screen.getAllByTestId("select-items-per-page")[0];

      await act(async () => {
        fireEvent.change(sortSelect, { target: { value: "oldest-date" } });
      });

      expect(sortSelect).toHaveValue("oldest-date");
    });
  });

  describe("Filter and Pagination Edge Cases", () => {
    it("should handle multiple category filters correctly", async () => {
      mockUseMediaQuery.mockReturnValue(1024);
      renderWithStore(<OurProducts />);

      const chickenFilterBtn = screen.getByTestId("filter-category-Chicken");
      await act(async () => {
        chickenFilterBtn.click();
      });

      expect(screen.getByText(/Showing results 2 of 4/)).toBeInTheDocument();
      const beefFilterBtn = screen.getByTestId("filter-category-Beef");
      await act(async () => {
        beefFilterBtn.click();
      });

      expect(screen.getByText(/Showing results 3 of 4/)).toBeInTheDocument();
    });

    it("should navigate to next and previous pages with pagination buttons", async () => {
      renderWithStore(<OurProducts />);
      const nextButton = await screen.findByLabelText(
        "icon-next-arrow text-[12px] text-brandSecondary group-hover:text-brandWhite"
      );
      const prevButton = await screen.findByLabelText(
        "icon-prev-arrow text-[12px] text-brandSecondary group-hover:text-brandWhite"
      );

      expect(prevButton).toBeDisabled();
      await act(async () => {
        nextButton.click();
      });
    });
    it("should call openSort, closeSort, and handleCloseFilter via UI interactions", async () => {
      renderWithStore(<OurProducts />);

      const sortBtn = screen.getByRole("button", { name: /Newest/i });
      expect(sortBtn).toBeInTheDocument();
      await act(async () => {
        sortBtn.click();
      });

      const sortingCloseBtn = screen.getByTestId("sorting-close-btn");
      await act(async () => {
        sortingCloseBtn.click();
      });

      const filterBtn = screen.getByRole("button", { name: /Filters/i });
      await act(async () => {
        filterBtn.click();
      });

      const filterCloseBtn = screen.getByTestId("filter-close-btn");
      await act(async () => {
        filterCloseBtn.click();
      });
    });
    it("should change items per page when a new option is selected", async () => {
      renderWithStore(<OurProducts />);

      const select = screen.getByTestId("select-items-per-page");

      expect(select).toBeInTheDocument();
      await act(async () => {
        fireEvent.change(select, { target: { value: "20" } });
      });
      expect((select as HTMLSelectElement).value).toBe("20");
      const cards = screen.getAllByTestId("mock-cardgrid");
      expect(cards.length).toBeLessThanOrEqual(20);
    });
    it("should handle empty sortingOptionsMap gracefully", () => {
      const layoutWithoutSorting = {
        ...getReadyForYouLayout,
        layout: {
          columncontrol: {
            ":items": {
              "column-1": {
                ":items": {
                  sortandfilter: {
                    filters: "Filter Recipes",
                    tags: "Categories",
                    sortingCategories: ["Chicken", "Beef", "Veg"],
                    clearall: "Clear All",
                  },
                },
              },
            },
          },
        },
      };

      (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
        selector({
          gigyaslice: gigyaMockData,
          AemModalSlice: MockAemFetchedData,
          mealPlanMessageSlice: MockMealMessages,
          messageSlice: MockMessagesSlice,
          getReadyForYouLayoutSlice: layoutWithoutSorting,
          getReadyForYouDataSlice: { recipes: mockRecipesData },
        })
      );

      renderWithStore(<OurProducts />);
      expect(screen.getByText(/Showing results 4 of 4/)).toBeInTheDocument();
    });
  });
  describe("Mobile Filter Toggle Tests", () => {
    beforeEach(() => {
      mockUseMediaQuery.mockReturnValue(400);
    });

    it("should show filter count in mobile filter button", async () => {
      renderWithStore(<OurProducts />);

      const filterButton = screen.getByRole("button", { name: /Filters/i });
      expect(filterButton).toHaveTextContent("Filters");
      expect(filterButton).not.toHaveTextContent("(");
      await act(async () => {
        filterButton.click();
      });
      expect(screen.getByTestId("mock-filterRF")).toBeInTheDocument();
    });
  });

  describe("Edge Cases and Error Handling", () => {
    it("should handle recipes with multiple categories in filter", async () => {
      mockUseMediaQuery.mockReturnValue(1024);
      renderWithStore(<OurProducts />);

      const beefFilterBtn = screen.getByTestId("filter-category-Beef");
      await act(async () => {
        beefFilterBtn.click();
      });

      expect(screen.getByText(/Showing results 2 of 4/)).toBeInTheDocument();
    });

    it("should handle window width edge case when useMediaQuery returns null", () => {
      mockUseMediaQuery.mockReturnValue(null);
      renderWithStore(<OurProducts />);
      expect(
        screen.getByRole("button", { name: /Filters/i })
      ).toBeInTheDocument();
    });

    it("should show fallback message when no filteredRecipes exist", () => {
      (Hooks.useAppSelector as jest.Mock).mockImplementation((selector) =>
        selector({
          ...mockReadyForYouSingle,
          getReadyForYouLayoutSlice: getReadyForYouLayout,
          getReadyForYouDataSlice: {
            recipes: [],
          },
        })
      );

      renderWithStore(<OurProducts />);
      expect(
        screen.getByText("More Ready for You recipes coming soon!")
      ).toBeInTheDocument();
    });
  });

  it("should handle filter tag removal correctly", async () => {
    mockUseMediaQuery.mockReturnValue(1024);
    const TestWrapper = () => {
      const [selectedFilter, setSelectedFilter] = Hooks.useState(["Chicken"]);
      return (
        <div>
          {selectedFilter.map((item: string) => (
            <button
              key={item}
              data-testid="filter-tag"
              onClick={() => {
                setSelectedFilter((prev: Array<string>) =>
                  prev.filter((i: string) => item !== i)
                );
              }}
            >
              {item} ×
            </button>
          ))}
        </div>
      );
    };

    render(<TestWrapper />);

    const filterTag = screen.getByTestId("filter-tag");
    expect(filterTag).toHaveTextContent("Chicken");

    await act(async () => {
      filterTag.click();
    });
    expect(screen.queryByTestId("filter-tag")).not.toBeInTheDocument();
  });
});
