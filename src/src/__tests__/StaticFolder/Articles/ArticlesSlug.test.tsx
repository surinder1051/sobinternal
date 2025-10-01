import React from "react";
import { render } from "@testing-library/react";
import ArticleDetailPageV3, {
  generateMetadata,
} from "@/app/[locale]/(root)/articles/[slug]/page";
import { fetchAemContent } from "@/services/aem";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import { searchBySingleIndex } from "@/services/algolia/server";
import ArticlePage from "@/templates/articles/ArticleSingle/ArticlePage";
import {
  WEB_META_TITLE,
  DEFAULT_BANNER,
  AEM_LAYOUT_PATH,
} from "@/utils/constant";

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(),
  RenderHTML: jest.fn((html) => html),
}));


jest.mock("@/services/algolia/server", () => ({
  searchBySingleIndex: jest.fn(),
}));

jest.mock("@/templates/articles/ArticleSingle/ArticlePage", () => ({
  __esModule: true,
  default: jest.fn(() => <div data-testid="article-page" />),
}));

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<
  typeof fetchAemContent
>;
const mockDestructureAEMLayout = DestructureAEMLayout as jest.MockedFunction<
  typeof DestructureAEMLayout
>;
const mockSearchBySingleIndex = searchBySingleIndex as jest.MockedFunction<
  typeof searchBySingleIndex
>;

describe("ArticleDetailPageV3", () => {
  const mockArticle = {
    title: "Test Article",
    metaTitle: "Test Article | Sobeys Inc.",
    metaDescription: "<p>Test description</p>",
    canonicalUrl: "test-article",
    bannerImage: "/test-banner.jpg",
    videoThumbnail: "/test-thumbnail.jpg",
    postedDate: Date.now() / 1000,
  };

  const mockAemData = {
    ":items": {
      root: {
        ":itemsOrder": ["header", "content"],
        ":items": {
          header: { ":type": "header" },
          content: { ":type": "content" },
        },
      },
    },
  };

  const mockLayoutData = {
    Items: {
      header: { type: "header", props: {} },
      content: { type: "content", props: {} },
    },
    ItemsOrder: ["header", "content"],
    ItemsHeader: {
      logoImage: "/logo.png",
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockFetchAemContent.mockResolvedValue(mockAemData);
    mockDestructureAEMLayout.mockReturnValue(mockLayoutData);
    mockSearchBySingleIndex.mockResolvedValue({ hits: [mockArticle] });
  });

  describe("Component Rendering", () => {
    it("should render ArticlePage with correct props", async () => {
      render(
        await ArticleDetailPageV3({
          params: Promise.resolve({ slug: "test-article" }),
        })
      );

      expect(ArticlePage).toHaveBeenCalledWith(
        expect.objectContaining({
          data: mockArticle,
          slug: "test-article",
          layout: mockLayoutData.Items,
        }),
        expect.anything()
      );
    });

    it("should include schema markup", async () => {
      const { container } = render(
        await ArticleDetailPageV3({
          params: Promise.resolve({ slug: "test-article" }),
        })
      );
      const script = container.querySelector(
        'script[type="application/ld+json"]'
      );
      expect(script).toBeInTheDocument();
    });

    it("should handle missing article data", async () => {
      mockSearchBySingleIndex.mockResolvedValue({ hits: [] });
      render(
        await ArticleDetailPageV3({
          params: Promise.resolve({ slug: "invalid-article" }),
        })
      );

      expect(ArticlePage).toHaveBeenCalledWith(
        expect.objectContaining({
          data: undefined,
          slug: "invalid-article",
        }),
        expect.anything()
      );
    });
  });

  describe("generateMetadata", () => {
   

    it("should handle missing article with fallback metadata", async () => {
      mockSearchBySingleIndex.mockResolvedValue({ hits: [] });
      const metadata = await generateMetadata({
        params: Promise.resolve({ slug: "invalid-article" }),
      });

      expect(metadata.title).toContain("Page not found");
      expect(metadata.alternates.canonical).toBeDefined();
    });

    it("should use video thumbnail when banner is missing", async () => {
      const articleWithoutBanner = { ...mockArticle, bannerImage: undefined };
      mockSearchBySingleIndex.mockResolvedValue({
        hits: [articleWithoutBanner],
      });
      const metadata = await generateMetadata({
        params: Promise.resolve({ slug: "test-article" }),
      });

      expect(metadata.openGraph.images[0].url).toContain("/test-thumbnail.jpg");
    });

    it("should fetch AEM content with correct path", async () => {
      await ArticleDetailPageV3({
        params: Promise.resolve({ slug: "test-article" }),
      });
      expect(mockFetchAemContent).toHaveBeenCalledWith(
        AEM_LAYOUT_PATH.ARTICLE_DETAIL
      );
    });
    it("should generate correct schema markup", async () => {
      const { container } = render(
        await ArticleDetailPageV3({
          params: Promise.resolve({ slug: "test-article" }),
        })
      );
      const script = container.querySelector(
        'script[type="application/ld+json"]'
      );
      const schema = JSON.parse(script?.textContent || "{}");

      expect(schema["@type"]).toBe("Article");
      expect(schema.headline).toContain("Test Article");
      expect(schema.image).toContain("/test-banner.jpg");
      expect(schema.author.name).toBe(WEB_META_TITLE);
      expect(schema.publisher.name).toBe(DEFAULT_BANNER);
    });

    it("should handle missing date", async () => {
      const articleWithoutDate = { ...mockArticle, postedDate: undefined };
      mockSearchBySingleIndex.mockResolvedValue({ hits: [articleWithoutDate] });
      const { container } = render(
        await ArticleDetailPageV3({
          params: Promise.resolve({ slug: "test-article" }),
        })
      );
      const schema = JSON.parse(
        container.querySelector("script")?.textContent || "{}"
      );

      expect(schema.datePublished).toBeNull();
    });
  });
});
