import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Calculator from "@/templates/roastCalculator/_components/Calculator";

jest.mock(
  "@/templates/roastCalculator/_components/RoastCalculatePanel",
  () => ({
    __esModule: true,
    default: () => (
      <div data-testid="roast-calculate-panel">Roast Calculate Panel</div>
    ),
  })
);

jest.mock(
  "@/templates/roastCalculator/_components/RoastCalculatorResult",
  () => ({
    __esModule: true,
    default: () => (
      <div data-testid="roast-calculator-result">Calculator Results</div>
    ),
  })
);

jest.mock("@/templates/roastCalculator/_components/RelatedRecipeCard", () => ({
  __esModule: true,
  default: () => <div data-testid="related-recipe-card">Related Recipes</div>,
}));

jest.mock("@/templates/roastCalculator/_components/RoastContentBox", () => ({
  __esModule: true,
  default: () => <div data-testid="roast-content-box">Roast Content</div>,
}));

jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, as, className }: any) =>
    React.createElement(
      as || "div",
      { className, "data-testid": "mock-box" },
      children
    ),
}));

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

describe("Calculator Component", () => {
  test("renders all components", () => {
    render(<Calculator />);

    expect(screen.getByTestId("roast-content-box")).toBeInTheDocument();
    expect(screen.getByTestId("roast-calculate-panel")).toBeInTheDocument();
    expect(screen.getByTestId("roast-calculator-result")).toBeInTheDocument();
    expect(screen.getByTestId("related-recipe-card")).toBeInTheDocument();
    expect(screen.getByTestId("site-container")).toBeInTheDocument();
    expect(screen.getAllByTestId("mock-box").length).toBeGreaterThan(0);
  });
});
