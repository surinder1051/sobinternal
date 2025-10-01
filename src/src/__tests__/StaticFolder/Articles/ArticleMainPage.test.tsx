import { render, screen } from "@testing-library/react";
import ArticlesPage, {
  generateMetadata,
} from "@/app/[locale]/(root)/articles/page";

// Mock the dependencies FIRST
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/services/algolia/config", () => ({
  algoliaConfig: {
    indexNames: {
      articleSort: {
        newestDate: "test_articles_newest",
      },
    },
  },
}));

jest.mock("@/templates/algolia/SearchProvider", () => {
  return function MockSearchProvider({
    children,
    indexName,
  }: {
    children: React.ReactNode;
    indexName: string;
  }) {
    return (
      <div data-testid="search-provider" data-index={indexName}>
        {children}
      </div>
    );
  };
});

jest.mock("@/templates/articles/ArticleListing", () => {
  return function MockArticleListing({ searchQuery }: { searchQuery: string }) {
    return (
      <div data-testid="article-listing" data-query={searchQuery}>
        Articles List
      </div>
    );
  };
});

jest.mock("@/utils/constant", () => ({
  AEM_LAYOUT_PATH: {
    ARTICLES: "/content/articles",
  },
  webBaseUrl: "https://test.com",
}));

// Import the mocked function AFTER mocking
import { fetchAemContent } from "@/services/aem";
const mockFetchAemContent = fetchAemContent as jest.MockedFunction<typeof fetchAemContent>;

// Component rendering tests
describe("Articles Page Component", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("should render ArticlesPage component", () => {
    render(<ArticlesPage />);

    const searchProvider = screen.getByTestId("search-provider");
    const articleListing = screen.getByTestId("article-listing");

    expect(searchProvider).toBeInTheDocument();
    expect(articleListing).toBeInTheDocument();
  });

  test("should pass correct indexName to SearchProvider", () => {
    render(<ArticlesPage />);

    const searchProvider = screen.getByTestId("search-provider");
    expect(searchProvider).toHaveAttribute(
      "data-index",
      "test_articles_newest"
    );
  });

  test("should pass empty searchQuery to ArticleListing", () => {
    render(<ArticlesPage />);

    const articleListing = screen.getByTestId("article-listing");
    expect(articleListing).toHaveAttribute("data-query", "");
  });
});

// Metadata generation tests
describe("Generate Metadata", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("should generate metadata with AEM data", async () => {
    const mockData = {
      brandSlug: "Test Articles",
      description: "Test description",
    };

    mockFetchAemContent.mockResolvedValue(mockData);

    const metadata = await generateMetadata();

    expect(metadata.title).toBe("Test Articles");
    expect(metadata.description).toBe("Test description");
    expect(metadata.alternates?.canonical).toBe("https://test.com/articles");
  });

  test("should generate metadata with fallback values", async () => {
    mockFetchAemContent.mockResolvedValue(null);

    const metadata = await generateMetadata();

    expect(metadata.title).toBe("Articles");
    expect(metadata.description).toBe("description");
    expect(metadata.alternates?.canonical).toBe("https://test.com/articles");
  });

  test("should handle AEM fetch error", async () => {
    mockFetchAemContent.mockRejectedValue(new Error("Fetch failed"));

    await expect(generateMetadata()).rejects.toThrow("Fetch failed");
  });
});