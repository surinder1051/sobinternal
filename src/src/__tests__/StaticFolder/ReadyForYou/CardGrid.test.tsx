import React from "react";
import { render, screen } from "@testing-library/react";
import CardGrid from "@/templates/readyForYou/_component/CardGrid";
import "@testing-library/jest-dom";
import userEvent from "@testing-library/user-event";

// Mock necessary components
jest.mock("@/components/Link", () => ({ href, children }: any) => (
  <a href={href}>{children}</a>
));

jest.mock("@/components/ImageWrapper", () => ({ src, alt }: any) => (
  <img src={src} alt={alt} data-testid="image" />
));

describe("CardGrid Component", () => {
  const mockItem = {
    title: "Delicious Recipe",
    featuredImage: {
      _publishUrl: "/images/recipe.jpg",
    },
    featuredImageAlt: "Tasty food",
  };

  it("renders without crashing", () => {
    render(<CardGrid item={mockItem} />);
    expect(screen.getByText("Delicious Recipe")).toBeInTheDocument();
  });

  it("renders correct title", () => {
    render(<CardGrid item={mockItem} />);
    expect(
      screen.getByRole("heading", { name: "Delicious Recipe" })
    ).toBeInTheDocument();
  });

  it("renders the image with correct src and alt", () => {
    render(<CardGrid item={mockItem} />);
    const img = screen.getByTestId("image");
    expect(img).toHaveAttribute("src", "/images/recipe.jpg");
  });

  it("renders fallback image if no featuredImage provided", () => {
    const itemWithoutImage = { title: "Fallback Recipe" };
    render(<CardGrid item={itemWithoutImage} />);
    const img = screen.getByTestId("image");
    expect(img).toHaveAttribute("src", "/dummy_image.png");
  });

  it("generates the correct link slug from title", () => {
    render(<CardGrid item={mockItem} />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/ready-for-you/delicious-recipe");
  });

  it("handles special characters in title slug", () => {
    const item = { title: "Creamy Pasta & Tomato!" };
    render(<CardGrid item={item} />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/ready-for-you/creamy-pasta--tomato");
  });
  it("renders link with empty slug when title is missing", () => {
    const item = { featuredImage: { _publishUrl: "/some.jpg" } };
    render(<CardGrid item={item} />);
    expect(screen.getByRole("link")).toHaveAttribute("href", "/ready-for-you/");
  });
});
