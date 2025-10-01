
jest.mock("@/services/algolia/config", () => ({
    algoliaConfig: {
      indexNames: {
        articles: "articles_index",
        recipeSort: {
          titleAsc: "mocked_recipe_title_asc",
          titleDesc: "mocked_recipe_title_desc",
          newest: "mocked_recipe_newest",
          oldest: "mocked_recipe_oldest",
        },
        articleSort: {
          titleAsc: "mocked_article_title_asc",
          titleDesc: "mocked_article_title_desc",
          newest: "mocked_article_newest",
          oldest: "mocked_article_oldest",
        },
        productSort: {
          titleAsc: "mocked_product_title_asc",
          titleDesc: "mocked_product_title_desc",
          newest: "mocked_product_newest",
          oldest: "mocked_product_oldest",
        },
      },
    },
  }));
  
  import React from "react";
  import { render, screen, fireEvent } from "@testing-library/react";
  import ArticleCard from "@/templates/articles/_components/ArticleCard";
  import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
  import * as analytics from "@/services/algolia/analytics";

  beforeAll(() => {
    jest.spyOn(console, 'error').mockImplementation((msg) => {
      // suppress specific known errors/warnings if needed
      if (msg.includes('not wrapped in act')) return;
     });
  });
  
  // Mocks
  jest.mock("@/components/Link", () => ({ children, ...rest }: any) => (
    <a {...rest}>{children}</a>
  ));
  
  jest.mock("@/components/ImageWrapper", () => (props: any) => (
    <img {...props} data-testid="image-wrapper" />
  ));
  
  jest.mock("@/utils/hooks/reactUseCustomHooks", () => ({
    useAppSelector: jest.fn(),
  }));
  
  jest.mock("@/services/algolia/analytics", () => ({
    analyticsClickEventAfterSearch: jest.fn(),
    analyticsClickEventBeforeSearch: jest.fn(),
  }));
  
  describe("ArticleCard", () => {
    const defaultProps = {
      data: {
        title: "Test Article",
        objectID: "123",
        pageSlug: "test-article",
        bannerImage: "test.jpg",
        videoUrl: "",
        __position: 1,
        __queryID: "query123",
      },
    };
  
    beforeEach(() => {
      (useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
        selectorFn({
          gigyaslice: { uid: "user-123" },
          AemArticledataSlice: { buttonText: "Read More" },
        })
      );
      jest.clearAllMocks();
    });
  
    it("renders article title and button text", () => {
      render(<ArticleCard {...defaultProps} />);
      expect(screen.getByText("Test Article")).toBeInTheDocument();
      expect(screen.getByRole("link", { name: "Read More" })).toBeInTheDocument();
    });
  
    it("renders article image if bannerImage is present", () => {
      render(<ArticleCard {...defaultProps} />);
      const image = screen.getByTestId("image-wrapper");
      expect(image).toHaveAttribute("src", expect.stringContaining("test.jpg"));
    });
  
    it("calls analyticsClickEventAfterSearch if searchQuery is present", () => {
      render(<ArticleCard {...defaultProps} searchQuery="vegan" />);
      const link = screen.getByRole("link", { name: /Test Article/i });
      fireEvent.click(link);
  
      expect(analytics.analyticsClickEventAfterSearch).toHaveBeenCalledWith(
        expect.objectContaining({
          kind: "articles",
          objectIDs: ["123"],
          positions: [1],
          queryID: "query123",
          userToken: "user-123",
        })
      );
    });
  
    it("calls analyticsClickEventBeforeSearch if searchQuery is not present", () => {
      render(<ArticleCard {...defaultProps} />);
      const link = screen.getByRole("link", { name: /Test Article/i });
      fireEvent.click(link);
  
      expect(analytics.analyticsClickEventBeforeSearch).toHaveBeenCalledWith(
        expect.objectContaining({
          kind: "articles",
          objectIDs: ["123"],
          userToken: "user-123",
        })
      );
    });
  
    it("falls back to objectID in article link if pageSlug is missing", () => {
      const props = {
        data: {
          ...defaultProps.data,
          pageSlug: undefined,
        },
      };
      render(<ArticleCard {...props} />);
      const link = screen.getByRole("link", { name: /Test Article/i });
      expect(link).toHaveAttribute("href", "/articles/123");
    });
  
    it("renders video thumbnail if videoUrl is provided", () => {
      const props = {
        data: {
          ...defaultProps.data,
          videoUrl: "https://example.com/video.mp4",
          videoThumbnail: "thumb.jpg",
        },
      };
      render(<ArticleCard {...props} />);
      const image = screen.getByTestId("image-wrapper");
      expect(image).toHaveAttribute("src", expect.stringContaining("thumb.jpg"));
    });
  
    it("uses fallback button text if AEM text is empty", () => {
      (useAppSelector as jest.Mock).mockImplementation((selectorFn) =>
        selectorFn({
          gigyaslice: { uid: "user-123" },
          AemArticledataSlice: { buttonText: "" }, // simulate missing
        })
      );
  
      render(<ArticleCard {...defaultProps} />);
      const links = screen.getAllByRole("link", { name: /Learn more/i });
      expect(links.length).toBeGreaterThanOrEqual(1);
    });
  });
  