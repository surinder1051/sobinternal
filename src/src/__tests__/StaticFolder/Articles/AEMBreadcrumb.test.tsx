import React from "react";
import { render, screen } from "@testing-library/react";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";

const mockData = {
  ":items": {
    root: {
      ":items": {
        "experiencefragment-header": {
          ":items": {
            root: {
              ":items": {
                breadcrumb: {
                  items: [
                    { title: "Home" },
                    { title: "Ricardo" },
                  ],
                },
              },
            },
          },
        },
      },
    },
  },
};

const breadcrumb = [
  { href: "/" },
  { href: null },
];

describe("AEMBreadcrumb Component", () => {
  it("renders the breadcrumbs correctly", () => {
    render(<AEMBreadcrumb data={mockData} breadcrumb={breadcrumb} />);

    const homeBreadcrumb = screen.getByText("Home");
    expect(homeBreadcrumb).toBeInTheDocument();
    expect(homeBreadcrumb.closest("a")).toHaveAttribute("href", "/");

    const ricardoBreadcrumb = screen.getByText("Ricardo");
    expect(ricardoBreadcrumb).toBeInTheDocument();
  });

  it("should render active breadcrumb with no link", () => {
    render(<AEMBreadcrumb data={mockData} breadcrumb={breadcrumb} />);

    const ricardoBreadcrumb = screen.getByText("Ricardo");
    const ricardoLink = ricardoBreadcrumb.closest("a");
    expect(ricardoLink).toBeNull();
  });

  it("maps breadcrumb items correctly from the data", () => {
    render(<AEMBreadcrumb data={mockData} breadcrumb={breadcrumb} />);

    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Ricardo")).toBeInTheDocument();
  });
});
