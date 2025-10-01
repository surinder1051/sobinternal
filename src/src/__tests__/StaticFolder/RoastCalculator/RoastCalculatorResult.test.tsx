import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import RoastCalculatorResult from "@/templates/roastCalculator/_components/RoastCalculatorResult";
import {
  useAppDispatch,
  useAppSelector,
} from "@/utils/hooks/reactUseCustomHooks";
import {
  updateSelectedRoast,
} from "@/utils/redux/roast/rostCalculator";

jest.mock("@/utils/hooks/reactUseCustomHooks");
jest.mock("@/utils/redux/roast/rostCalculator", () => ({
  resetFilterData: jest.fn(() => ({ type: "RESET_FILTER_DATA" })),
  updateSelectedRoast: jest.fn(),
}));

jest.mock(
  "@/templates/roastCalculator/_components/RoastCard",
  () => (props: any) => (
    <div
      data-testid={`roast-card-${props.data.id}`}
      onClick={props.handleClick}
    >
      {props.data.title}
    </div>
  )
);

jest.mock("@/components/EmblaSlider", () => ({
  __esModule: true,
  default: jest.fn(
    ({ thumbnails, showControls, slidesPerView, slidesToScroll, ...props }) => (
      <div
        data-testid="embla-slider"
        data-thumbnails={thumbnails ? "true" : "false"}
        data-show-controls={showControls ? "true" : "false"}
        data-slides-per-view={JSON.stringify(slidesPerView)}
        data-slides-to-scroll={JSON.stringify(slidesToScroll)}
        {...props}
      >
        {props.children}
      </div>
    )
  ),
}));
jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img data-testid="image-wrapper" {...props} />
));

const mockDispatch = jest.fn();
(useAppDispatch as jest.Mock).mockReturnValue(mockDispatch);

const mockFilteredData = [
  {
    id: 1,
    title: "Classic Beef Roast",
    description: {
      html: "<p>Beef roast description. Available for a limited time.</p>",
    },
    roastRecipes: JSON.stringify({
      proteinNeeded: "2-3 lbs",
      servingSize: "4-6",
      internalTemp: "135°F",
      mainDescription: "<p>Main instructions here</p>",
    }),
    featuredImage: { _publishUrl: "/beef-roast.jpg" },
    image: { alt: "Beef roast" },
  },
];

const mockLayout = {
  resulttitle: "Your Roast Match",
  resultdesc: "Based on your selections",
};

const mockSelectors = ({
  selectedRoast = null,
  layout = mockLayout,
}: {
  selectedRoast?: any;
  layout?: any;
}) => {
  (useAppSelector as jest.Mock)
    .mockImplementationOnce((cb) =>
      cb({
        getRostDataSlice: {
          filteredData: mockFilteredData,
          selectedRoast,
        },
      })
    )
    .mockImplementationOnce((cb) =>
      cb({
        getRoastCalculatorLayoutSlice: {
          layout,
        },
      })
    );
};

describe("RoastCalculatorResult Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockSelectors({});
  });

  it("renders title and description from layout", () => {
    render(<RoastCalculatorResult />);
    expect(screen.getByText(mockLayout.resulttitle)).toBeInTheDocument();
    expect(screen.getByText(mockLayout.resultdesc)).toBeInTheDocument();
  });

  it("renders RoastCard for each item in filteredData", () => {
    render(<RoastCalculatorResult />);
    expect(screen.getByTestId("roast-card-1")).toBeInTheDocument();
    expect(screen.getByText("Classic Beef Roast")).toBeInTheDocument();
  });

  it("dispatches updateSelectedRoast and scrolls on card click (desktop)", async () => {
    Object.defineProperty(window, "innerWidth", {
      writable: true,
      value: 1024,
    });
    window.scrollTo = jest.fn();

    render(<RoastCalculatorResult />);
    fireEvent.click(screen.getByTestId("roast-card-1"));

    await waitFor(() => {
      expect(updateSelectedRoast).toHaveBeenCalledWith({
        data: mockFilteredData[0],
      });
      expect(window.scrollTo).toHaveBeenCalledWith({
        top: 800,
        behavior: "smooth",
      });
    });
  });

  it("does not crash with invalid JSON in roastRecipes", () => {
    const brokenRoast = { ...mockFilteredData[0], roastRecipes: "invalid" };
    mockSelectors({ selectedRoast: brokenRoast });

    expect(() => render(<RoastCalculatorResult />)).not.toThrow();
  });
});
