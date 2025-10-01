import MealPlanCardSkeleton from "@/templates/mealPlan/_components/MealPlanCardSkeleton";
import { render, screen } from "@testing-library/react";

describe("MealPlanCardSkeleton", () => {
  beforeEach(() => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});
    render(<MealPlanCardSkeleton />);
  });

  it("renders the skeleton container", () => {
    const container = screen.getByTestId("skeleton-container");
    expect(container).toBeInTheDocument();
  });

  it("has the correct CSS classes for the container", () => {
    const container = screen.getByTestId("skeleton-container");
    expect(container).toHaveClass("animate-pulse");
    expect(container).toHaveClass("rounded-xl");
    expect(container).toHaveClass("h-[170px]");
  });

  it("renders exactly 3 inner skeleton lines", () => {
    const container = screen.getByTestId("skeleton-container");
    const skeletonLines = container.querySelectorAll("div > div");
    expect(skeletonLines.length).toBe(3);
  });

  it("skeleton lines have expected height classes", () => {
    const container = screen.getByTestId("skeleton-container");
    const skeletonLines = container.querySelectorAll("div > div");
    expect(skeletonLines[0]).toHaveClass("h-4");
    expect(skeletonLines[1]).toHaveClass("h-6");
    expect(skeletonLines[2]).toHaveClass("h-6");
  });
});
