import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import BreadcrumbWrapper from "@/components/Breadcrumb";

const breadcrumbList = [
  { text: "Home", href: "/" },
  { text: "Meal Planner", href: "" },
];

describe("Meal Plan Breadcrumb", () => {
  it("renders all breadcrumb items", () => {
    render(<BreadcrumbWrapper breadcrumbList={breadcrumbList} />);

    // Check if both texts are rendered
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Meal Planner")).toBeInTheDocument();
  });

  it("renders correct href for Home link", () => {
    render(<BreadcrumbWrapper breadcrumbList={breadcrumbList} />);
    const homeLink = screen.getByText("Home").closest("a");
    expect(homeLink).toHaveAttribute("href", "/");
  });

  it("renders Meal Planner as plain text (not a link)", () => {
    render(<BreadcrumbWrapper breadcrumbList={breadcrumbList} />);
    const planner = screen.getByText("Meal Planner");
    expect(planner.closest("a")).toBeNull();
  });

  it("renders correct number of breadcrumb items", () => {
    render(<BreadcrumbWrapper breadcrumbList={breadcrumbList} />);
    const items = screen.getAllByRole("listitem");
    expect(items.length).toBe(2);
  });
});
