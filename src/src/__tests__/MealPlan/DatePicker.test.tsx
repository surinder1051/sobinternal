import "@/utils/tests/mockSetup";
import { render, screen } from "@testing-library/react";
import MealPlanDate from "@/templates/mealPlan/_components/MealPlanDate";
import { formatUTCDate } from "@/helpers/useCommonFunctions";

jest.mock("@/helpers/useCommonFunctions", () => ({
  formatUTCDate: jest.fn(() => "June 11"),
}));

jest.mock("@/templates/mealPlan/common", () => ({
  getShortDay: jest.fn(() => "Mon"),
  getShortMonthDate: jest.fn(() => "Jun 11"),
}));

// ✅ Mock useMediaQuery default export
let mockedWidth = 1200;
jest.mock("@/utils/hooks/useMediaQuery", () => ({
  __esModule: true,
  default: () => mockedWidth,
}));

const setMockWidth = (width: number) => {
  mockedWidth = width;
};

describe("MealPlanDate Component", () => {
  const defaultProps = {
    isActive: false,
    day: "Monday",
    date: 11,
    schedule_date: "2025-06-11T00:00:00Z",
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders full day name when window width > 1199", () => {
    setMockWidth(1200);

    render(<MealPlanDate {...defaultProps} />);
    expect(screen.getByText("Monday")).toBeInTheDocument();
  });

  it("renders short day name when window width <= 1199", () => {
    setMockWidth(1000);

    render(<MealPlanDate {...defaultProps} />);
    expect(screen.getByText("Mon")).toBeInTheDocument();
  });

  it("renders formatted date with formatUTCDate when width > 479", () => {
    setMockWidth(800);

    render(<MealPlanDate {...defaultProps} />);
    expect(screen.getByText("June 11")).toBeInTheDocument();
  });

  it("renders short month date when width <= 479", () => {
    setMockWidth(400);

    render(<MealPlanDate {...defaultProps} />);
    expect(screen.getByText("Jun 11")).toBeInTheDocument();
  });

  it("applies active classes when isActive is true", () => {
    setMockWidth(400);

    render(<MealPlanDate {...defaultProps} isActive={true} />);
    const circle = screen.getByTestId("date-circle");
    expect(circle.className).toContain("2lg:bg-brandSecondary");
  });

  it("applies inactive classes when isActive is false", () => {
    setMockWidth(400);

    render(<MealPlanDate {...defaultProps} isActive={false} />);
    const circle = screen.getByTestId("date-circle");
    expect(circle.className).toContain("2lg:bg-grey350");
  });
});
