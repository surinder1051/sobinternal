import React from "react";
import { render, screen } from "@testing-library/react";
import ProductList from "@/templates/articles/ArticleSingle/_component/ProductList";

jest.mock("@/templates/articles/CommonFunctions", () => ({
  AddFULLAEMURL: (html: string) => html,
}));

jest.mock("@/components/ImageWrapper", () => ({
  __esModule: true,
  default: ({ src }: any) => <img data-testid="product-image" src={src} alt="product" />,
}));

jest.mock("@/components/Link", () => ({
  __esModule: true,
  default: ({ href, children }: any) => <a href={href}>{children}</a>,
}));

jest.mock("@/utils/constant", () => ({
  RecipeImage: "https://example.com/images/",
}));

describe("ProductList", () => {
  it("renders product data with heading, image, description, and button", () => {
    const mockData = [
      {
        productHeading: "Featured Products",
        productHeaderConetnt: "<p>This is the header content</p>",
        productTitle: "Organic Juice",
        productImage: "juice.png",
        description: "<p>Delicious organic juice.</p>",
        viewProductUrl: "/products/juice",
        viewProductCta: "View Product",
      },
    ];

    render(<ProductList data={mockData} />);

    expect(screen.getByText("Featured Products")).toBeInTheDocument();
    expect(screen.getByText("Organic Juice")).toBeInTheDocument();
    expect(screen.getByText("This is the header content")).toBeInTheDocument();
    expect(screen.getByText("Delicious organic juice.")).toBeInTheDocument();
    expect(screen.getByRole("img")).toHaveAttribute(
      "src",
      "https://example.com/images/juice.png"
    );
    expect(screen.getByRole("link")).toHaveAttribute("href", "/products/juice");
    expect(screen.getByText("View Product")).toBeInTheDocument();
  });
});
