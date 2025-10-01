import React from "react";
import { render, screen } from "@testing-library/react";
import MaintenanceHeader from "@/templates/maintenance/_components/maintenanceHeader";

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img {...props} />
));

describe("MaintenanceHeader Component", () => {
  it("renders the header with the logo", () => {
    render(<MaintenanceHeader />);

    expect(screen.getByTestId("site-container")).toBeInTheDocument();
    const logo = screen.getByAltText("Sobeys Logo");
    expect(logo).toBeInTheDocument();
    expect(logo).toHaveAttribute("src", "/logo/logo-white.svg");
    expect(logo).toHaveAttribute("height", "70");
    expect(logo).toHaveAttribute("width", "100");
  });
});
