import React from "react";
import { render, screen } from "@testing-library/react";
import RelatedArticles from "@/templates/articles/ArticleSingle/_component/RelatedArticles";

// Mock dependencies
jest.mock("@/components/EmblaSlider", () => ({
  __esModule: true,
  default: ({ children }: any) => <div data-testid="embla-slider">{children}</div>,
}));

jest.mock("@/components/ImageWrapper", () => ({
  __esModule: true,
  default: ({ src, alt }: any) => <img src={src} alt={alt} data-testid="article-image" />,
}));

jest.mock("@/components/Link", () => ({
  __esModule: true,
  default: ({ href, children }: any) => <a href={href}>{children}</a>,
}));

jest.mock("@/utils/constant", () => ({
  RecipeImage: "https://example.com/images/",
}));

describe("RelatedArticles", () => {
  it("renders with image, title and button", () => {
    const mockData = [
      {
        image: "article1.jpg",
        title: "How to cook pasta",
        altText: "Pasta",
        slug: "how-to-cook-pasta",
      },
    ];

    const mockLayout = {
      button: {
        text: "Read More",
      },
    };

    render(<RelatedArticles data={mockData} layout={mockLayout} />);

    expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
    expect(screen.getByTestId("article-image")).toHaveAttribute(
      "src",
      "https://example.com/images/article1.jpg"
    );
    expect(screen.getByText("How to cook pasta")).toBeInTheDocument();
    expect(screen.getByText("Read More")).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute("href", "/articles/how-to-cook-pasta");
  });

  it("renders without image and without button", () => {
    const mockData = [
      {
        image: "",
        videoThumbnail: "",
        title: "No Image Article",
        slug: "no-image-article",
        altText: "No image",
      },
    ];

    render(<RelatedArticles data={mockData} layout={{}} />);

    expect(screen.getByText("No Image Article")).toBeInTheDocument();
    expect(screen.queryByTestId("article-image")).not.toBeInTheDocument();
    expect(screen.queryByText("Read More")).not.toBeInTheDocument();
  });
});
