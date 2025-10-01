/**
 * @jest-environment jsdom
 */

import { render, screen } from "@testing-library/react";
import { fetchAemContent } from "@/services/aem";
import { DestructureAEMLayout, parseHtml } from "@/helpers/ServerFuncytions";
import RecipeCollectionPage, {
  generateMetadata,
} from "@/app/[locale]/(root)/collections/[slug]/page";
// Mocks
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/utils/constant", () => ({
  AEM_DATA_PATH: {
    COLLECTION: "mock-collection-path",
  },
  AEM_LAYOUT_PATH: {
    RECIPE_COLLECTION_DETAIL: "mock-layout-path",
  },
  webBaseUrl: "https://dxp-qa.sobeys.com",
  WEB_META_TITLE: "Sobeys",
}));

jest.mock("@/components/AEMBreadcrumb", () => ({
  __esModule: true,
  default: function MockAEMBreadcrumb({ breadcrumb, data }: any) {
    return (
      <div data-testid="aem-breadcrumb">
        <span data-testid="breadcrumb-data">{JSON.stringify(breadcrumb)}</span>
        <span data-testid="breadcrumb-layout">{JSON.stringify(data)}</span>
      </div>
    );
  },
}));

jest.mock("@/components/Collection/CollectionDetail", () => ({
  __esModule: true,
  default: function MockCollectionDetail({
    searchQuery,
    collectionData,
    layoutData,
  }: any) {
    return (
      <div data-testid="collection-detail">
        <span data-testid="search-query">{searchQuery}</span>
        <span data-testid="collection-data">
          {JSON.stringify(collectionData)}
        </span>
        <span data-testid="layout-data">{JSON.stringify(layoutData)}</span>
      </div>
    );
  },
}));

jest.mock("@/components/Container", () => ({
  __esModule: true,
  SiteContainer: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="site-container">{children}</div>
  ),
}));

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<
  typeof fetchAemContent
>;

jest.mock("@/helpers/ServerFuncytions", () => ({
  DestructureAEMLayout: jest.fn(),
  parseHtml: jest.fn((html) => "Test Description"),
}));

const mockDestructureAEMLayout = DestructureAEMLayout as jest.MockedFunction<
  typeof DestructureAEMLayout
>;
const mockParams = { slug: "amazing-canadian-apps-snacks" };
const mockPromiseParams = Promise.resolve(mockParams);

const mockLayoutData = {
  data: {
    collectionsModelList: {
      items: [
        {
          id: "69044",
          title: "Amazing Canadian Apps and Snacks",
          description: {
            html: 'Make your backyard, poolside or cottage deck "happy hour" happier with these terrific Canadian-inspired apps and snacks. Your guests will be delighted you did!\r\n<div style="display: none;"></div>\r\n<div style="display: none;"></div>\r\n<div style="display: none;"></div>',
          },
          canonicalUrl: "/amazing-canadian-apps-snacks",
          postDategmt: "2017-04-02 04:00:00",
          relatedRecipes: ["55074", "56541", "55006"],
          featuredImage: {
            _publishUrl:
              "https://aem-qa.sobeys.com/content/dam/empire/sobeys/assets/images/uploads/2017/04/Creative_Snacks.jpg",
          },
          metaTitle: null,
          metaDescription: {
            html: null,
          },
          metaKeywords: "[]",
          additionalKeywords: '[""]',
          _tags: [],
        },
      ],
    },
  },
};

const mockCollectionData = {
  data: {
    collectionsModelList: {
      items: [
        {
          id: 1,
          name: "Recipe 1",
          tags: ["quick", "easy"],
          difficulty: "beginner",
        },
        {
          id: 2,
          name: "Recipe 2",
          tags: ["healthy", "vegan"],
          difficulty: "intermediate",
        },
        { id: 3, name: "Recipe 3", tags: ["dessert"], difficulty: "advanced" },
      ],
    },
  },
};

const mockDestructuredLayout: any = {
  ItemsOrder: ["item1", "item2"],
  Items: {
    columncontrol: {
      columns: 2,
      layout: "grid",
    },
  },
};
const mockParseHtml = parseHtml as jest.MockedFunction<typeof parseHtml>;
beforeEach(() => {
  jest.clearAllMocks();
  mockFetchAemContent.mockResolvedValue(mockLayoutData);
  mockDestructureAEMLayout.mockReturnValue(mockDestructuredLayout);
  mockParseHtml.mockImplementation((html) => "Test Description");
});

describe("Recipe Collection Detail Page", () => {
  describe("Page Rendering", () => {
    it("should throw if layout fetch fails", async () => {
      mockFetchAemContent
        .mockResolvedValueOnce(mockCollectionData)
        .mockRejectedValueOnce(new Error("Layout fetch failed"));

      await expect(
        RecipeCollectionPage({ params: mockPromiseParams })
      ).rejects.toThrow("Layout fetch failed");
    });

    it("should throw if DestructureAEMLayout fails", async () => {
      mockFetchAemContent
        .mockResolvedValueOnce(mockCollectionData)
        .mockResolvedValueOnce(mockLayoutData);
      mockDestructureAEMLayout.mockImplementation(() => {
        throw new Error("Destructuring error");
      });

      await expect(
        RecipeCollectionPage({ params: mockPromiseParams })
      ).rejects.toThrow("Destructuring error");
    });

    it("should show empty string for null items", async () => {
      const collectionData = {
        data: {
          collectionsModelList: {
            items: null,
          },
        },
      };

      mockFetchAemContent
        .mockResolvedValueOnce(collectionData)
        .mockResolvedValueOnce(mockLayoutData);

      const Component = await RecipeCollectionPage({
        params: mockPromiseParams,
      });
      render(Component);
    });
  });

  describe("generateMetadata", () => {
    it("should generate metadata with correct title and description", async () => {
      const metadata = await generateMetadata({ params: mockPromiseParams });
      expect(metadata.title).toBe("Amazing Canadian Apps and Snacks | Sobeys");
      expect(metadata.description).toBe("Test Description");
      expect(metadata.alternates?.canonical).toBe(
        "https://dxp-qa.sobeys.com/collections/amazing-canadian-apps-snacks"
      );
    });

    it("should generate metadata with correct title and description", async () => {
      const mockLayoutData = {
        data: {
          collectionsModelList: {
            items: [
              {
                id: "69044",
                title: "Amazing Canadian Apps and Snacks",
                description: null,
                canonicalUrl: "/amazing-canadian-apps-snacks",
                postDategmt: "2017-04-02 04:00:00",
              },
            ],
          },
        },
      };

      mockFetchAemContent.mockResolvedValueOnce(mockLayoutData);
      const metadata = await generateMetadata({ params: mockPromiseParams });

      expect(metadata.title).toBe("Amazing Canadian Apps and Snacks | Sobeys");
      expect(metadata.description).toBe("descriptoin");
      expect(metadata.alternates?.canonical).toBe(
        "https://dxp-qa.sobeys.com/collections/amazing-canadian-apps-snacks"
      );
    });

    it("should throw if fetch fails", async () => {
      mockFetchAemContent.mockRejectedValueOnce(new Error("AEM fetch failed"));
      await expect(
        generateMetadata({ params: mockPromiseParams })
      ).rejects.toThrow("AEM fetch failed");
    });
  });
});
