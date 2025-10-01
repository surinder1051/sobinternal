import React from "react";
import { render, screen } from "@testing-library/react";
import EmblaCategorySlider from "@/templates/bakery/_components/CategorySlider";

// Mock EmblaSlider
jest.mock("@/components/EmblaSlider", () => ({
  __esModule: true,
  default: ({ children }: any) => (
    <div data-testid="embla-slider">{children}</div>
  ),
}));

// Mock ImageWrapper
jest.mock("@/components/ImageWrapper", () => ({
  __esModule: true,
  default: ({ src, alt }: any) => (
    <img src={src} alt={alt} data-testid="image-wrapper" />
  ),
}));

// Mock SiteContainer
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

describe("EmblaCategorySlider", () => {
  const mockProps = {
    categorieslist: [
      {
        label: "Fruits",
        image: "/fruits.jpg",
        imagealt: "Fresh Fruits",
      },
      {
        label: "Vegetables",
        image: "/veggies.jpg",
        imagealt: "Organic Vegetables",
      },
      {
        label: "Vegetables1",
        image: "/veggies.jpg",
      },
    ],
  };

  it("renders the EmblaCategorySlider with categories", () => {
    render(<EmblaCategorySlider props={mockProps} />);

    // Verify EmblaSlider is rendered
    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();

    // Verify both category labels are rendered
    expect(screen.getByText("Fruits")).toBeInTheDocument();
    expect(screen.getByText("Vegetables")).toBeInTheDocument();
    expect(screen.getByText("Vegetables1")).toBeInTheDocument();

    // Check that both images are rendered with correct alt text
    const images = screen.getAllByTestId("image-wrapper");
    expect(images.length).toBe(3);
    expect(images[0]).toHaveAttribute("alt", "Fresh Fruits");
    expect(images[1]).toHaveAttribute("alt", "Organic Vegetables");
    expect(images[2]).toHaveAttribute("alt", "");
  });

  it("renders nothing if categorieslist is not an array", () => {
    const { container } = render(<EmblaCategorySlider props={{}} />);
    expect(container.textContent).toBe("");
  });
});
