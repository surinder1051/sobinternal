import React from "react";
import { render, screen } from "@testing-library/react";
import ProductListingArticle from "@/templates/articles/ArticleSingle/ProductDetail";

// Mocks
jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children }: any) => <div data-testid="site-container">{children}</div>,
}));

jest.mock("@/templates/articles/ArticleSingle/_component/ProductList", () => ({
  __esModule: true,
  default: ({ data }: any) => (
    <div data-testid="product-list">
      {data?.map((item: any, idx: number) => (
        <div key={idx} data-testid="product-item">{item.name}</div>
      ))}
    </div>
  ),
}));

jest.mock("@/utils/constant", () => ({
  AemHost: "https://mocked-aem-host.com/",
}));

jest.mock("@/templates/articles/CommonFunctions", () => ({
  AddFULLAEMURL: (str: string) => str,
}));

describe("ProductListingArticle", () => {
  const baseData = {
    initialText: "<p>Welcome to our product page</p>",
    productList: [{ name: "Product A" }, { name: "Product B" }],
  };

  it("renders without crashing with both initialText and productList", () => {
    render(<ProductListingArticle data={baseData} />);
    expect(screen.getByTestId("site-container")).toBeInTheDocument();
    expect(screen.getByText("Welcome to our product page")).toBeInTheDocument();
    expect(screen.getByTestId("product-list")).toBeInTheDocument();
    expect(screen.getAllByTestId("product-item")).toHaveLength(2);
  });

  it("renders only initialText if productList is empty", () => {
    render(<ProductListingArticle data={{ ...baseData, productList: [] }} />);
    expect(screen.getByText("Welcome to our product page")).toBeInTheDocument();
    expect(screen.queryByTestId("product-list")).not.toBeInTheDocument();
  });

  it("renders only productList if initialText is missing", () => {
    render(<ProductListingArticle data={{ productList: baseData.productList }} />);
    expect(screen.queryByText("Welcome to our product page")).not.toBeInTheDocument();
    expect(screen.getByTestId("product-list")).toBeInTheDocument();
    expect(screen.getAllByTestId("product-item")).toHaveLength(2);
  });

  it("does not render anything if both productList and initialText are missing", () => {
    const { container } = render(<ProductListingArticle data={{}} />);
    expect(container).toBeEmptyDOMElement();
  });
});
