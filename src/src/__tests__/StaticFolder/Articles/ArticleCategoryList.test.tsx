import React from "react";
import { render, screen } from "@testing-library/react";
import ArticleCategoryList from "@/templates/articles/_components/ArticleCategory";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";

beforeAll(() => {
    jest.spyOn(console, 'error').mockImplementation((msg) => {
      // suppress specific known errors/warnings if needed
      if (msg.includes('not wrapped in act')) return;
     });
  });

// Mocks
jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img {...props} data-testid="image-wrapper" />
));

jest.mock("@/components/Link", () => ({ children, ...rest }: any) => (
  <a {...rest}>{children}</a>
));

jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
  useAppSelector: jest.fn(),
}));

describe("ArticleCategoryList", () => {
  const mockCategories = [
    {
      label: "Healthy Meals",
      image: "/images/healthy.jpg",
      link: "/articles/healthy-meals",
    },
    {
      label: "Quick Recipes",
      image: "/images/quick.jpg",
      link: "/articles/quick-recipes",
    },
  ];

  beforeEach(() => {
    (useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
      selectorFn({
        AemArticledataSlice: {
          recipescategories: mockCategories,
        },
      })
    );
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("renders all article categories from redux state", () => {
    render(<ArticleCategoryList />);
    expect(screen.getByText("Healthy Meals")).toBeInTheDocument();
    expect(screen.getByText("Quick Recipes")).toBeInTheDocument();
  });

  it("renders correct number of cards", () => {
    render(<ArticleCategoryList />);
    const images = screen.getAllByTestId("image-wrapper");
    expect(images).toHaveLength(mockCategories.length);
  });

  it("renders correct link for each category", () => {
    render(<ArticleCategoryList />);
    const links = screen.getAllByRole("link");
    expect(links[0]).toHaveAttribute("href", "/articles/healthy-meals");
    expect(links[1]).toHaveAttribute("href", "/articles/quick-recipes");
  });

  it("renders nothing if recipescategories is empty", () => {
    (useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
      selectorFn({
        AemArticledataSlice: {
          recipescategories: [],
        },
      })
    );
    render(<ArticleCategoryList />);
  
    // You can test based on absence of known headings
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  
    // Or test that no cards/links were rendered
    expect(screen.queryAllByRole("link")).toHaveLength(0);
  });
  
});
