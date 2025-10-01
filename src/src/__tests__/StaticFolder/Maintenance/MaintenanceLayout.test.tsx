import React from "react";
import { render, screen } from "@testing-library/react";
import MaintenanceLayout from "@/app/[locale]/(root)/maintenance/layout";


describe("MaintenanceLayout Component", () => {
  it("renders children correctly", () => {
    render(
      <MaintenanceLayout>
        <div>Test Content</div>
      </MaintenanceLayout>
    );

    expect(screen.getByText("Test Content")).toBeInTheDocument();
  });
});
