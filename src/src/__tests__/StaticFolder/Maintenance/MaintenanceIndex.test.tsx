import React from "react";
import { render, screen } from "@testing-library/react";
import Maintenance from "@/templates/maintenance";

// Mock subcomponents
jest.mock("@/templates/maintenance/_components/maintenanceHeader", () => () => (
  <div data-testid="maintenance-header">Mocked Header</div>
));
jest.mock("@/templates/maintenance/_components/maintenanceFooter", () => () => (
  <div data-testid="maintenance-footer">Mocked Footer</div>
));

describe("Maintenance Component", () => {
  it("renders header, footer, and main maintenance content", () => {
    render(<Maintenance />);

    // Header and Footer
    expect(screen.getByTestId("maintenance-header")).toBeInTheDocument();
    expect(screen.getByTestId("maintenance-footer")).toBeInTheDocument();

    // Image
    expect(screen.getByAltText("Setting icon")).toBeInTheDocument();

    // Heading text
    expect(
      screen.getByRole("heading", {
        name: /our site is currently under maintenance/i,
      })
    ).toBeInTheDocument();

    // Paragraph texts
    expect(
      screen.getByText(/our site will be temporarily unavailable/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/thank you for your understanding/i)
    ).toBeInTheDocument();
  });
});
