jest.mock("@azure/identity", () => ({
  __esModule: true,
  DefaultAzureCredential: jest.fn(),
}));

import { render, screen } from "@testing-library/react";
import ReadyForYouSinglePage, {
  generateMetadata,
} from "@/app/[locale]/(root)/ready-for-you/[slug]/page";
import { fetchAemContent } from "@/services/aem";
import { toSlug } from "@/templates/readyForYou/CommonFunctions";
import { webBaseUrl } from "@/utils/constant";

jest.mock("@/services/aem");
jest.mock("@/templates/readyForYou/CommonFunctions");
jest.mock("@/templates/readyForYou/ReadyForYouSingle", () => ({
  __esModule: true,
  default: ({ slug, data }: { slug: string; data: any }) => (
    <div data-testid="ready-for-you-single-template">
      Ready For You Single Template - {slug} - {JSON.stringify(data)}
    </div>
  ),
}));

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<
  typeof fetchAemContent
>;
const mockToSlug = toSlug as jest.MockedFunction<typeof toSlug>;

describe("ReadyForYouSinglePage", () => {
  const mockParams = { slug: "test-recipe" };
  const mockRecipeData = {
    data: {
      readyForYouModelList: {
        items: [
          {
            title: "Test Recipe",
            metaTitle: "Test Recipe Meta Title",
            metaDescription: "Test Recipe Meta Description",
          },
        ],
      },
    },
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockToSlug.mockImplementation(
      (str) => str?.toLowerCase().replace(/\s+/g, "-") || ""
    );
  });

  it("should render ReadyForYouSingle template with correct props", async () => {
    mockFetchAemContent.mockResolvedValue({ layoutData: "test" });
    render(
      await ReadyForYouSinglePage({ params: Promise.resolve(mockParams) })
    );
    expect(
      screen.getByTestId("ready-for-you-single-template")
    ).toBeInTheDocument();
    expect(screen.getByText(/test-recipe/)).toBeInTheDocument();
  });

  it("should handle empty slug gracefully", async () => {
    mockFetchAemContent.mockResolvedValue({});
    render(
      await ReadyForYouSinglePage({ params: Promise.resolve({ slug: "" }) })
    );
    expect(
      screen.getByTestId("ready-for-you-single-template")
    ).toBeInTheDocument();
  });

  it("should generate correct metadata for found recipe", async () => {
    mockFetchAemContent.mockResolvedValue(mockRecipeData);
    mockToSlug.mockReturnValue("test-recipe");
    const metadata = await generateMetadata({
      params: Promise.resolve(mockParams),
    });
    expect(metadata).toEqual({
      title: "Test Recipe Meta Title",
      description: "Test Recipe Meta Description",
      alternates: {
        canonical: `${webBaseUrl}/ready-for-you/test-recipe`,
      },
    });
  });

  it("should use fallbacks when recipe not found", async () => {
    mockFetchAemContent.mockResolvedValue(null);
    const metadata = await generateMetadata({
      params: Promise.resolve(mockParams),
    });
    expect(metadata).toEqual({
      title: "Ready for you",
      description: "description",
      alternates: {
        canonical: `${webBaseUrl}/ready-for-you/test-recipe`,
      },
    });
  });

  it("should use fallbacks when AEM data is empty", async () => {
    mockFetchAemContent.mockResolvedValue(null);
    const metadata = await generateMetadata({
      params: Promise.resolve(mockParams),
    });
    expect(metadata).toEqual({
      title: "Ready for you",
      description: "description",
      alternates: {
        canonical: `${webBaseUrl}/ready-for-you/test-recipe`,
      },
    });
  });

  it("should handle partial recipe data", async () => {
    mockFetchAemContent.mockResolvedValue({
      data: {
        readyForYouModelList: {
          items: [{ title: "Partial Recipe" }],
        },
      },
    });
    const metadata = await generateMetadata({
      params: Promise.resolve(mockParams),
    });
    expect(metadata).toEqual({
      title: "Ready for you",
      description: "description",
      alternates: {
        canonical: `${webBaseUrl}/ready-for-you/test-recipe`,
      },
    });
  });

  it("should handle AEM fetch errors in metadata", async () => {
    mockFetchAemContent.mockRejectedValue(new Error("AEM Error"));
    await expect(
      generateMetadata({ params: Promise.resolve(mockParams) })
    ).rejects.toThrow("AEM Error");
  });

  it("should work with complete data flow", async () => {
    mockFetchAemContent
      .mockResolvedValueOnce(mockRecipeData)
      .mockResolvedValueOnce({ layout: "data" });
    const metadata = await generateMetadata({
      params: Promise.resolve(mockParams),
    });
    expect(metadata.title).toBe("Test Recipe Meta Title");
    render(
      await ReadyForYouSinglePage({ params: Promise.resolve(mockParams) })
    );
    expect(
      screen.getByTestId("ready-for-you-single-template")
    ).toBeInTheDocument();
  });

  it("should work with fallback data flow", async () => {
    mockFetchAemContent.mockResolvedValueOnce(null).mockResolvedValueOnce({});
    const metadata = await generateMetadata({
      params: Promise.resolve(mockParams),
    });
    expect(metadata.title).toBe("Ready for you");
    render(
      await ReadyForYouSinglePage({ params: Promise.resolve(mockParams) })
    );
    expect(
      screen.getByTestId("ready-for-you-single-template")
    ).toBeInTheDocument();
  });
});
