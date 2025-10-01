import { render, screen } from "@testing-library/react";
import SummerLandingPage, {
  generateMetadata,
} from "@/app/[locale]/(root)/summer/summer-inspiration/page";
import { fetchAemContent } from "@/services/aem";

jest.mock("@/services/aem");
jest.mock("@/templates/summer", () => ({
  __esModule: true,
  default: ({ data }: { data: any }) => (
    <div data-testid="summer-page" data-summer-data={JSON.stringify(data)}>
      Summer Page Component
    </div>
  ),
}));

jest.mock("@azure/identity", () => ({
  __esModule: true,
  DefaultAzureCredential: jest.fn(),
}));

jest.mock("@/utils/constant", () => ({
  AEM_LAYOUT_PATH: {
    SUMMER: "/content/summer-path",
  },
  webBaseUrl: "https://example.com",
}));

const mockFetchAemContent = fetchAemContent as jest.MockedFunction<
  typeof fetchAemContent
>;

describe("SummerLandingPage", () => {
  const mockAemData = {
    brandSlug: "Fresh Ideas for Summer | Safeway",
    description:
      "Summer is coming in hot! Whether you're by the grill, on a picnic, or by the lake – we have the food inspiration you need to make it a season to remember.",
    heroImage: "/images/summer-hero.jpg",
    seasonalItems: [
      "Grilling Essentials",
      "Picnic Favorites",
      "Cool Beverages",
    ],
  };

  beforeEach(() => {
    jest.clearAllMocks();
    mockFetchAemContent.mockResolvedValue(mockAemData);
  });

  it("should generate metadata with AEM data", async () => {
    const metadata = await generateMetadata();
    expect(metadata).toEqual({
      title: "Fresh Ideas for Summer | Safeway",
      description: mockAemData.description,
      alternates: { canonical: "https://example.com/summer" },
    });
  });

  it("should use fallback values when AEM data is empty", async () => {
    mockFetchAemContent.mockResolvedValue({});
    const metadata = await generateMetadata();
    expect(metadata).toEqual({
      title: "Summer",
      description: "descriptoin",
      alternates: { canonical: "https://example.com/summer" },
    });
  });

  it("should handle AEM service errors in metadata generation", async () => {
    mockFetchAemContent.mockRejectedValue(new Error("AEM service error"));
    await expect(generateMetadata()).rejects.toThrow("AEM service error");
  });

  it("should render SummerPage with correct data", async () => {
    render(await SummerLandingPage());
    const summerPage = screen.getByTestId("summer-page");
    const passedData = JSON.parse(summerPage.getAttribute("data-summer-data")!);
    expect(passedData).toEqual(mockAemData);
  });

  it("should handle empty data gracefully", async () => {
    mockFetchAemContent.mockResolvedValue(null);
    render(await SummerLandingPage());
    const summerPage = screen.getByTestId("summer-page");
    expect(JSON.parse(summerPage.getAttribute("data-summer-data")!)).toBeNull();
  });

  it("should pass seasonal items data correctly", async () => {
    render(await SummerLandingPage());
    const passedData = JSON.parse(
      screen.getByTestId("summer-page").getAttribute("data-summer-data")!
    );
    expect(passedData.seasonalItems).toEqual(mockAemData.seasonalItems);
  });

  it("should complete full render flow with data", async () => {
    const metadata = await generateMetadata();
    render(await SummerLandingPage());
    expect(metadata.title).toBe(mockAemData.brandSlug);
    expect(screen.getByTestId("summer-page")).toBeInTheDocument();
  });

  it("should handle concurrent metadata and component requests", async () => {
    const [metadata, component] = await Promise.all([
      generateMetadata(),
      SummerLandingPage(),
    ]);
    render(component);
    expect(metadata).toBeDefined();
    expect(screen.getByTestId("summer-page")).toBeInTheDocument();
  });
});
