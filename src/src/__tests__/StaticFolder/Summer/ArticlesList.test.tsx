import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import ArticleList from "@/templates/summer/_component/ArticlesList";

// Mock all the dependencies
jest.mock("@/styles/emblaShopSlider.css", () => {});
jest.mock("@/styles/emblaArticleSlider.css", () => {});

// Mock UI components
jest.mock("@dxp-feed/ui/Box", () => ({
  Box: ({ children, as = "div", className, role, ...props }: any) =>
    React.createElement(as, { className, role, ...props }, children),
}));

jest.mock("@dxp-feed/ui/Text", () => ({
  Text: ({ children, as = "p", className, id, ...props }: any) =>
    React.createElement(as, { className, id, ...props }, children),
}));

jest.mock("@dxp-feed/ui/Button", () => ({
  Button: ({ children, className, variant, asChild, ...props }: any) => {
    if (asChild) {
      // When asChild is true, the Button renders its children directly
      return React.cloneElement(children, {
        className: `${className} ${children.props.className || ""}`.trim(),
        ...props,
      });
    }
    return (
      <button className={className} {...props}>
        {children}
      </button>
    );
  },
}));

// Mock custom components
jest.mock("@/components/EmblaSlider", () => {
  return function MockEmblaSlider({
    showControls,
    slidesPerView,
    slidesToScroll,
    align,
    options,
    thumbnails,
    children,
    className,
    ...props
  }: any) {
    return (
      <div className={className} data-testid="embla-slider" {...props}>
        {children}
      </div>
    );
  };
});

jest.mock("@/components/Link", () => {
  return function MockLink({ children, href, className, ...props }: any) {
    return (
      <a href={href} className={className} {...props}>
        {children}
      </a>
    );
  };
});

jest.mock("@/components/Container", () => ({
  SiteContainer: ({ children, className }: any) => (
    <div className={className} data-testid="site-container">
      {children}
    </div>
  ),
}));

jest.mock("@/components/ImageWrapper", () => {
  return function MockImageWrapper({
    src,
    alt,
    width,
    height,
    className,
  }: any) {
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        data-testid="image-wrapper"
      />
    );
  };
});

// Mock constants
jest.mock("@/utils/constant", () => ({
  AemHost: "https://test-host.com",
}));

describe("ArticleList Component", () => {
  const mockArticleData = [
    {
      bannerImage: "/test-image-1.jpg",
      altText: "Test article 1 image",
      bannerText: "Test Article 1 Title",
      postedDate: "2024-01-15",
      pageSlug: "test-article-1",
    },
    {
      bannerImage: "/test-image-2.jpg",
      altText: "Test article 2 image",
      bannerText: "Test Article 2 Title",
      postedDate: "2024-01-16",
      pageSlug: "test-article-2",
    },
  ];

  const mockProps = {
    recipeDetailsList: mockArticleData,
    learnMoretext: "Learn More",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("Rendering", () => {
    it("renders without crashing", () => {
      render(<ArticleList props={mockProps} />);
      expect(screen.getByTestId("site-container")).toBeInTheDocument();
    });

    it("renders with correct container classes", () => {
      render(<ArticleList props={mockProps} />);
      const container = screen.getByTestId("site-container");
      expect(container).toHaveClass(
        "w-full",
        "mx-auto",
        "!pl-6",
        "!pr-0",
        "2md:!pl-12",
        "lgs:!px-[48px]"
      );
    });

    it("renders featuredIdeas section with correct classes", () => {
      render(<ArticleList props={mockProps} />);
      const featuredSection = screen
        .getByTestId("site-container")
        .querySelector(".featuredIdeas");
      expect(featuredSection).toHaveClass(
        "featuredIdeas",
        "flex",
        "flex-col",
        "lg:gap-8",
        "gap-4",
        "lg:mt-8",
        "lg:mb-10",
        "mt-6",
        "mb-4"
      );
    });

    it("renders EmblaSlider with correct props", () => {
      render(<ArticleList props={mockProps} />);
      const slider = screen.getByTestId("embla-slider");
      expect(slider).toBeInTheDocument();
      expect(slider).toHaveClass(
        "embla_ShopSlider",
        "embla_relatedArticle",
        "embla_summerArticleSlider"
      );
    });
  });

  describe("Article Cards", () => {
    it("renders all articles from props", () => {
      render(<ArticleList props={mockProps} />);

      expect(screen.getByText("Test Article 1 Title")).toBeInTheDocument();
      expect(screen.getByText("Test Article 2 Title")).toBeInTheDocument();
      expect(screen.getByText("2024-01-15")).toBeInTheDocument();
      expect(screen.getByText("2024-01-16")).toBeInTheDocument();
    });

    it("renders correct number of article cards", () => {
      render(<ArticleList props={mockProps} />);
      const articleCards = screen.getAllByRole("article");
      expect(articleCards).toHaveLength(2);
    });

    it("renders article cards with correct structure and classes", () => {
      render(<ArticleList props={mockProps} />);
      const articles = screen.getAllByRole("article");

      articles.forEach((article) => {
        expect(article).toHaveClass(
          "shopproduct",
          "h-full",
          "px-0",
          "4xs:pl-0",
          "lg:pr-0",
          "lg:pl-0"
        );
        expect(article).toHaveAttribute("aria-labelledby", "article-title");
      });
    });

    it("falls back to empty href when pageSlug is empty", () => {
      const props = {
        recipeDetailsList: [
          {
            bannerImage: "/img.jpg",
            altText: "Alt",
            bannerText: "Title",
            postedDate: "2024-01-15",
            pageSlug: "",
          },
        ],
        learnMoretext: "Learn More",
      };

      render(<ArticleList props={props} />);
      const link = screen.getByText("Learn More").closest("a")!;
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", "");
      expect(link).toHaveAttribute("aria-label", "Title");
    });

    it("renders card containers with correct classes", () => {
      render(<ArticleList props={mockProps} />);
      const cards = screen
        .getAllByRole("article")
        .map((article) => article.querySelector(".card"));

      cards.forEach((card) => {
        expect(card).toHaveClass(
          "card",
          "rounded-tr-[12px]",
          "rounded-tl-[12px]",
          "overflow-hidden",
          "mt-0.5",
          "mb-0",
          "w-full",
          "h-full",
          "flex-col",
          "flex",
          "justify-between",
          "rounded-lg",
          "bg-brandWhite",
          "shadow-md"
        );
      });
    });
  });

  describe("Images", () => {
    it("renders images with correct src, alt, and dimensions", () => {
      render(<ArticleList props={mockProps} />);
      const images = screen.getAllByTestId("image-wrapper");

      expect(images[0]).toHaveAttribute(
        "src",
        "https://test-host.com/test-image-1.jpg"
      );
      expect(images[0]).toHaveAttribute("alt", "Test article 1 image");
      expect(images[0]).toHaveAttribute("width", "342");
      expect(images[0]).toHaveAttribute("height", "158");

      expect(images[1]).toHaveAttribute(
        "src",
        "https://test-host.com/test-image-2.jpg"
      );
      expect(images[1]).toHaveAttribute("alt", "Test article 2 image");
    });

    it("renders image containers with correct classes", () => {
      render(<ArticleList props={mockProps} />);
      const imageContainers = screen
        .getAllByRole("article")
        .map((article) => article.querySelector(".imagemid"));

      imageContainers.forEach((container) => {
        expect(container).toHaveClass(
          "imagemid",
          "relative",
          "[&_img]:h-[200px]",
          "h-[200px]",
          "[&_img]:xs:h-[100%]",
          "xs:h-[200px]",
          "[&_img]2md:h-[242px]",
          "2md:h-[242px]",
          "[&_img]:lg:h-[158px]",
          "lg:h-[158px]",
          "overflow-hidden",
          "[&_img]:w-full",
          "[&_img]:object-cover",
          "flex",
          "items-center",
          "justify-center"
        );
      });
    });
  });

  describe("Article Titles", () => {
    it("renders article titles as h3 elements with correct classes and attributes", () => {
      render(<ArticleList props={mockProps} />);
      const titles = screen.getAllByRole("heading", { level: 3 });

      expect(titles).toHaveLength(2);
      titles.forEach((title) => {
        expect(title).toHaveAttribute("id", "article-title");
        expect(title).toHaveClass(
          "text-xl",
          "min-h-[60px]",
          "font-sans",
          "text-brandBlack",
          "line-clamp-2"
        );
      });
    });

    it("renders correct title texts", () => {
      render(<ArticleList props={mockProps} />);
      expect(screen.getByText("Test Article 1 Title")).toHaveAttribute(
        "id",
        "article-title"
      );
      expect(screen.getByText("Test Article 2 Title")).toHaveAttribute(
        "id",
        "article-title"
      );
    });
  });

  describe("Posted Dates", () => {
    it("renders posted dates with correct classes", () => {
      render(<ArticleList props={mockProps} />);
      const dateElements = [
        screen.getByText("2024-01-15"),
        screen.getByText("2024-01-16"),
      ];

      dateElements.forEach((dateEl) => {
        expect(dateEl).toHaveClass(
          "text-[14px]",
          "font-normal",
          "pb-4",
          "text-brandBlack"
        );
      });
    });
  });

  describe("Learn More Buttons", () => {
    it("renders learn more buttons with correct attributes", () => {
      render(<ArticleList props={mockProps} />);
      const links = screen.getAllByRole("link");

      expect(links).toHaveLength(2);
      links.forEach((link, index) => {
        // Check if the link has the button classes applied
        expect(link).toHaveClass(
          "py-[10px]",
          "px-[24px]",
          "rounded-full",
          "inline-flex",
          "items-center",
          "text-[14px]",
          "h-10",
          "border",
          "border-gray-300",
          "px-6"
        );
        expect(link).toHaveAttribute(
          "aria-label",
          mockArticleData[index].bannerText
        );
      });
    });

    it("renders correct links with proper hrefs", () => {
      render(<ArticleList props={mockProps} />);
      const links = screen.getAllByRole("link");

      expect(links).toHaveLength(2);
      expect(links[0]).toHaveAttribute("href", "/articles/test-article-1");
      expect(links[1]).toHaveAttribute("href", "/articles/test-article-2");
      expect(links[0]).toHaveClass("px-6");
      expect(links[1]).toHaveClass("px-6");
    });
  });

  describe("Edge Cases", () => {
    it("handles empty recipeDetailsList", () => {
      const emptyProps = {
        recipeDetailsList: [],
        learnMoretext: "Learn More",
      };

      render(<ArticleList props={emptyProps} />);
      expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
      expect(screen.queryByRole("article")).not.toBeInTheDocument();
    });

    it("handles undefined recipeDetailsList", () => {
      const undefinedProps = {
        recipeDetailsList: undefined,
        learnMoretext: "Learn More",
      };

      render(<ArticleList props={undefinedProps} />);
      expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
      expect(screen.queryByRole("article")).not.toBeInTheDocument();
    });

    it("handles null recipeDetailsList", () => {
      const nullProps = {
        recipeDetailsList: null,
        learnMoretext: "Learn More",
      };

      render(<ArticleList props={nullProps} />);
      expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
      expect(screen.queryByRole("article")).not.toBeInTheDocument();
    });

    it("handles null props", () => {
      render(<ArticleList props={null} />);
      expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
    });

    it("handles undefined props", () => {
      render(<ArticleList props={undefined} />);
      expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
    });

    it("handles missing optional fields in article data", () => {
      const incompleteData = {
        recipeDetailsList: [
          {
            bannerImage: "/test-image.jpg",
            // missing altText, bannerText, postedDate, pageSlug
          },
        ],
        learnMoretext: "Learn More",
      };

      render(<ArticleList props={incompleteData} />);
      expect(screen.getByTestId("embla-slider")).toBeInTheDocument();
      expect(screen.getByRole("article")).toBeInTheDocument();
    });

    // 🔧 CHANGED TEST (use text→anchor; expect empty href)
    it("handles empty pageSlug with fallback empty string", () => {
      const emptySlugData = {
        recipeDetailsList: [
          {
            bannerImage: "/test-image.jpg",
            altText: "Test alt",
            bannerText: "Test Title",
            postedDate: "2024-01-15",
            pageSlug: "",
          },
        ],
        learnMoretext: "Learn More",
      };

      render(<ArticleList props={emptySlugData} />);
      const link = screen.getByText("Learn More").closest("a")!;
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", "");
      expect(link).toHaveAttribute("aria-label", "Test Title");
    });


    it("handles missing pageSlug with fallback empty string", () => {
      const noSlugData = {
        recipeDetailsList: [
          {
            bannerImage: "/test-image.jpg",
            altText: "Test alt",
            bannerText: "Test Title",
            postedDate: "2024-01-15",
            // pageSlug omitted
          },
        ],
        learnMoretext: "Learn More",
      };

      render(<ArticleList props={noSlugData} />);
      const link = screen.getByText("Learn More").closest("a")!;
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute("href", "");
      expect(link).toHaveAttribute("aria-label", "Test Title");
    });

    it("renders with different learnMoretext", () => {
      const customProps = {
        ...mockProps,
        learnMoretext: "Read Article",
      };

      render(<ArticleList props={customProps} />);
      expect(screen.getAllByText("Read Article")).toHaveLength(2);
    });

    it("handles articles with special characters in data", () => {
      const specialCharData = {
        recipeDetailsList: [
          {
            bannerImage: "/test-image.jpg",
            altText: 'Test "image" & content',
            bannerText: 'Test <Title> & "Content"',
            postedDate: "2024-01-15",
            pageSlug: "test-article-special",
          },
        ],
        learnMoretext: "Learn More",
      };

      render(<ArticleList props={specialCharData} />);
      expect(screen.getByText('Test <Title> & "Content"')).toBeInTheDocument();
      expect(screen.getByAltText('Test "image" & content')).toBeInTheDocument();
    });
  });

  describe("Component Structure Integrity", () => {
    it("maintains proper nested structure", () => {
      render(<ArticleList props={mockProps} />);

      const container = screen.getByTestId("site-container");
      const featuredSection: any = container.querySelector(".featuredIdeas");
      const slider = screen.getByTestId("embla-slider");
      const articles = screen.getAllByRole("article");

      expect(container).toContainElement(featuredSection);
      expect(featuredSection).toContainElement(slider);
      articles.forEach((article) => {
        expect(slider).toContainElement(article);
      });
    });

    it("ensures all bottom content containers have correct structure", () => {
      render(<ArticleList props={mockProps} />);
      const articles = screen.getAllByRole("article");

      articles.forEach((article) => {
        const bottomSection = article.querySelector(".bottom");
        expect(bottomSection).toHaveClass("bottom", "p-4", "gap-2");

        const titleContainer = bottomSection?.querySelector(".pb-4");
        expect(titleContainer).toBeInTheDocument();

        const buttonContainer = bottomSection?.querySelector(".w-full");
        expect(buttonContainer).toHaveClass("w-full");
      });
    });
  });
});
