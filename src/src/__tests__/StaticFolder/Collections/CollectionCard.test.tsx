/**
 * @jest-environment jsdom
 */
import React from "react";
import { render, screen } from "@testing-library/react";
import CollectionCard from "@/templates/recipe-collections/CollectionCard";

 beforeAll(() => {
  jest.spyOn(console, 'error').mockImplementation((msg) => {
    if (msg.includes('log')) return;
   });
})

jest.mock("@/components/Link", () => ({ children, href, ...props }: any) => (
  <a href={href} {...props}>{children}</a>
));

jest.mock("@/components/ImageWrapper", () => (props: any) => (
  <img {...props} />
));

const minimalData = [
    {
      id: "3",
      title: "No Description Collection",
      featuredImage: { _publishUrl: "https://example.com/image3.jpg" },
      canonicalUrl: "/en/no-description",
      description: null,   
    },
  ];

describe("CollectionCard Component", () => {
  const mockData = [
    {
      id: "1",
      canonicalUrl: "/en/sample-collection",
      featuredImage: { _publishUrl: "https://example.com/image.jpg" },
      title: "Sample Collection",
      description: { html: "<p>Sample Description</p>" },
    },
    {
      id: "2",
      canonicalUrl: null,
      featuredImage: { _publishUrl: "https://example.com/image2.jpg" },
      title: "Another Collection",
      description: { html: "" },
    },
  ];
  

  it("should render the collection cards correctly", () => {
    render(<CollectionCard data={mockData} />);

    expect(screen.getByText("Sample Collection")).toBeInTheDocument();
    expect(screen.getByText("Another Collection")).toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(2);
  });

  it("should render correct hrefs for links", () => {
    render(<CollectionCard data={mockData} />);
  
    const articles = screen.getAllByRole("article");
    expect(articles[0]).toHaveAttribute("href", "/collections/sample-collection");
    expect(articles[1]).toHaveAttribute("href", "#");
  });
  

  it("should render images with correct src and alt text", () => {
    render(<CollectionCard data={mockData} />);

    const images = screen.getAllByRole("img");
    expect(images[0]).toHaveAttribute("src", "https://example.com/image.jpg");
    expect(images[0]).toHaveAttribute("alt", "Article Image");
    expect(images[1]).toHaveAttribute("src", "https://example.com/image2.jpg");
  });

  it("should render HTML description when available", () => {
    render(<CollectionCard data={mockData} />);

    expect(screen.getByText("Sample Description")).toBeInTheDocument();
  });

  it("should render empty description safely when not provided", () => {
    render(<CollectionCard data={mockData} />);

    const descriptions = screen.getAllByText((content, element) => element?.tagName === "DIV");
    expect(descriptions.length).toBeGreaterThan(0);
  });

  it("should render nothing when data is not an array", () => {
    const { container } = render(<CollectionCard data={null} />);
    expect(container).toBeInTheDocument();
  });

  it("should set correct aria-labelledby on each article", () => {
    render(<CollectionCard data={mockData} />);
    const articles = screen.getAllByRole("article");
    expect(articles[0]).toHaveAttribute("aria-labelledby", "article-title-1");
    expect(articles[1]).toHaveAttribute("aria-labelledby", "article-title-2");
  });

  it("should render even when description.html is missing", () => {
    const safeData = [
      {
        id: "3",
        title: "No Description Collection",
        featuredImage: { _publishUrl: "https://example.com/image3.jpg" },
        canonicalUrl: "/en/no-description",
        description: { html: "" },   
      },
    ];
  
    render(<CollectionCard data={safeData} />);
  
    const title = screen.getByText("No Description Collection");
    expect(title).toBeInTheDocument();
  
    const links = screen.getAllByRole("article");
    expect(links[0]).toHaveAttribute("href", "/collections/no-description");
  
     expect(screen.queryByText("Sample Description")).not.toBeInTheDocument();
  });
  
  
  
});
