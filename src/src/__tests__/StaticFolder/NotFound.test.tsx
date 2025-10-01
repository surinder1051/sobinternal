import React from "react";
import { render, screen } from "@testing-library/react";
import NotFound from "@/app/not-found";

describe("NotFound Component", () => {
  it("renders heading and description text", () => {
    render(<NotFound />);

    expect(
      screen.getByRole("heading", {
        name: /The content you are looking for is no longer available/i,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText("Sorry, we can’t find the page you’re looking for.")
    ).toBeInTheDocument();
  });

  it("renders all action buttons with correct links", () => {
    render(<NotFound />);

    const links = [
      { label: "Go to Homepage", href: "/" },
      { label: "View Weekly Flyer", href: "/flyer" },
      { label: "Find Your Local Store", href: "/store-locator" },
    ];

    links.forEach(({ label, href }) => {
      const link = screen.getByRole("link", { name: label });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", href);
    });
  });

});
