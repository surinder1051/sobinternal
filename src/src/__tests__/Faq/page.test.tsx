import { generateMetadata } from "@/app/[locale]/(root)/entertaining/faq/page";
import { fetchAemContent } from "@/services/aem";

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

describe("generateMetadata", () => {
  const OLD_ENV = process.env;

  beforeEach(() => {
    jest.resetModules();
    process.env = { ...OLD_ENV };
    process.env.NEXT_PUBLIC_DEFAULT_BANNER = "Test Banner";
    process.env.NEXT_PUBLIC_BASE_URL = "https://example.com";
  });

  afterAll(() => {
    process.env = OLD_ENV;
  });

  it("returns expected metadata from fetchAemContent", async () => {
    (fetchAemContent as jest.Mock).mockResolvedValueOnce({
      brandSlug: "Mock Brand",
      description: "Mock Description",
    });

    const metadata = await generateMetadata();

    expect(metadata).toEqual({
      title: "Mock Brand",
      description: "Mock Description",
      alternates: {
        canonical: "https://example.com/entertaining/faq",
      },
    });
  });

  it("uses fallback metadata when fetchAemContent returns empty object", async () => {
    (fetchAemContent as jest.Mock).mockResolvedValueOnce({});

    const metadata = await generateMetadata();

    expect(metadata).toEqual({
      title: "Entertaining FAQ | Test Banner Inc.",
      description: "Find answers to common questions about | Test Banner",
      alternates: {
        canonical: "https://example.com/entertaining/faq",
      },
    });
  });
});
