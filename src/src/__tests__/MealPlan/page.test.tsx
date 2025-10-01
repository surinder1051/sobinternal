import "@/utils/tests/mockSetup";
import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import MealPlanPage from "@/app/[locale]/(root)/recipes/meal-plan/page";

// Mock MealPlan component
jest.mock("@/templates/mealPlan/MealPlan", () => ({
  __esModule: true,
  default: () => <div data-testid="meal-plan-component">MealPlan Component</div>,
}));

// Optional: If NotFound is conditionally rendered in future
jest.mock("@/app/not-found", () => ({
  __esModule: true,
  default: () => <div data-testid="not-found-page">Not Found</div>,
}));

describe("MealPlan Page", () => {
  it("renders the MealPlan component", async () => {
    const Page = await MealPlanPage();
    render(<>{Page}</>);

    await waitFor(() => {
      expect(screen.getByTestId("meal-plan-component")).toBeInTheDocument();
    });
  });
});
