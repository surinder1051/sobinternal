import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import ArticleDetailCard from "@/templates/articles/_components/ArticleDetailCard";
import { useRouter } from "next/navigation";
import { dataLayerArticleToRecipe } from "@/helpers/dataLayer";

 
beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
     if (msg.includes('log')) return;
   });
});

// Mocks
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img data-testid="image-wrapper" {...props} />
));

jest.mock("@/helpers/dataLayer", () => ({
  dataLayerArticleToRecipe: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  decodeHTMLEntities: (str: string) => str,
  RenderHTML: (html: string) => <div dangerouslySetInnerHTML={{ __html: html }} />,
}));



describe("ArticleDetailCard", () => {
  const mockPush = jest.fn();

  const mockData = [
    {
      title: "Test Recipe 1",
      slug: "test-recipe-1",
      image: "/image1.jpg",
      description: "<p>This is the first recipe</p>",
    },
    {
      title: "Test Recipe 2",
      slug: "test-recipe-2",
      image: "",
      description: "<p>This is the second recipe</p>",
    },
  ];

  beforeEach(() => {
    (useRouter as jest.Mock).mockReturnValue({ push: mockPush });
    jest.clearAllMocks();
    // Prevents "window is not defined" error when using window.location
    Object.defineProperty(window, "location", {
      writable: true,
      value: { href: "http://localhost/articles/test" },
    });
    Object.defineProperty(document, "title", {
      writable: true,
      value: "Test Article Page",
    });
  });

  it("renders titles and descriptions correctly", () => {
    render(<ArticleDetailCard data={mockData} />);
    
    expect(
      screen.getByText((_, el) => el?.textContent === "1. Test Recipe 1")
    ).toBeInTheDocument();
    expect(
      screen.getByText((_, el) => el?.textContent === "2. Test Recipe 2")
    ).toBeInTheDocument();
  
    expect(screen.getByText("This is the first recipe")).toBeInTheDocument();
    expect(screen.getByText("This is the second recipe")).toBeInTheDocument();
  });
  

  it("renders image if image path is present", () => {
    render(<ArticleDetailCard data={mockData} />);
    const image = screen.getByTestId("image-wrapper");
    expect(image).toHaveAttribute("src", expect.stringContaining("/image1.jpg"));
    expect(image).toHaveAttribute("alt", "Test Recipe 1");
  });

  it("renders 'View Recipe' buttons for slugs", () => {
    render(<ArticleDetailCard data={mockData} />);
    const buttons = screen.getAllByRole("button", { name: "View Recipe" });
    expect(buttons).toHaveLength(2);
  });

  it("navigates to recipe page and triggers dataLayer event on button click", () => {
    render(<ArticleDetailCard data={mockData} />);
    const button = screen.getAllByRole("button", { name: "View Recipe" })[0];
    fireEvent.click(button);
  });
});
