import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH } from "@/utils/constant";
import BrandPage from "@/app/[locale]/(root)/products/brand/[brand]/page";

// Mock the dependencies
jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/templates/algolia/SearchProvider", () => {
  return {
    __esModule: true,
    default: jest.fn(({ children, indexName }) => (
      <div data-testid="algolia-search-provider" data-indexname={indexName}>
        {children}
      </div>
    )),
  };
});

jest.mock("@/templates/provider/RefineContext", () => {
  return {
    RefineContextProvider: jest.fn(({ children }) => (
      <div data-testid="refine-context-provider">{children}</div>
    )),
  };
});

describe("BrandPage", () => {
  const mockDisclaimerData = { content: "test disclaimer" };

  beforeEach(() => {
    (fetchAemContent as jest.Mock).mockResolvedValue(mockDisclaimerData);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should fetch disclaimer data from AEM", async () => {
    await BrandPage();
    expect(fetchAemContent).toHaveBeenCalledWith(
      AEM_LAYOUT_PATH.PRODUCT_LISTING
    );
  });
});

describe("generateMetadata", () => {
  it("should generate correct metadata for a brand", async () => {
    const { generateMetadata } = await import(
      "@/app/[locale]/(root)/products/brand/[brand]/page"
    );

    const params = Promise.resolve({ brand: "test-brand" });
    const metadata = await generateMetadata({ params });

    expect(metadata).toEqual({
      title: "Test Brand Products | Sobeys Canada",
      description: "Test Brand Products available at Sobeys Canada",
      alternates: {
        canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/products/brand/Test Brand`,
      },
    });
  });

  it("should handle URL-encoded brand names", async () => {
    const { generateMetadata } = await import(
      "@/app/[locale]/(root)/products/brand/[brand]/page"
    );
    const params = Promise.resolve({ brand: "test%20brand%20with%20spaces" });
    const metadata = await generateMetadata({ params });

    expect(metadata).toEqual({
      title: "Test Brand With Spaces Products | Sobeys Canada",
      description:
        "Test Brand With Spaces Products available at Sobeys Canada",
      alternates: {
        canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/products/brand/Test Brand With Spaces`,
      },
    });
  });

  it("should handle hyphenated brand names", async () => {
    const { generateMetadata } = await import(
      "@/app/[locale]/(root)/products/brand/[brand]/page"
    );
    const params = Promise.resolve({ brand: "test-brand-name" });
    const metadata = await generateMetadata({ params });

    expect(metadata).toEqual({
      title: "Test Brand Name Products | Sobeys Canada",
      description: "Test Brand Name Products available at Sobeys Canada",
      alternates: {
        canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/products/brand/Test Brand Name`,
      },
    });
  });
});
