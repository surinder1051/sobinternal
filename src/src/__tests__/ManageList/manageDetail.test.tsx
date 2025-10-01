import ManageListPage, {
  generateMetadata,
} from "@/app/[locale]/(root)/shopping-list/page";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH } from "@/utils/constant";
import { render, screen } from "@testing-library/react";

jest.mock("@/services/aem", () => ({
  fetchAemContent: jest.fn(),
}));

jest.mock("@/templates/manageList/ManageListDetails", () => (props: any) => (
  <div data-testid="mock-manage-list-details">{JSON.stringify(props)}</div>
));

describe("generateMetadata", () => {
  it("should generate correct metadata for a simple slug", async () => {
    const params = Promise.resolve({ slug: "groceries_123" });
    const metadata = await generateMetadata({ params });

    expect(metadata).toEqual({
      title: `View & Edit Your Shopping List | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER}`,
      description: `View & Edit Your Shopping List | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER}`,
      alternates: {
        canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/shoppping-list/`,
      },
    });
  });

  it("should handle URL-encoded slugs", async () => {
    const params = Promise.resolve({ slug: "weekly%20meals_456" });
    const metadata = await generateMetadata({ params });

    expect(metadata.title).toBe(
      `View & Edit Your Shopping List | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER}`
    );
  });

  it("should handle hyphenated slugs", async () => {
    const params = Promise.resolve({ slug: "christmas-dinner_789" });
    const metadata = await generateMetadata({ params });

    expect(metadata.title).toBe(
      `View & Edit Your Shopping List | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER}`
    );
  });

  it("should handle mixed case slugs", async () => {
    const params = Promise.resolve({ slug: "My-Favorite-Foods_101" });
    const metadata = await generateMetadata({ params });

    expect(metadata.title).toBe(
      `View & Edit Your Shopping List | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER}`
    );
  });

  it("should handle empty slug", async () => {
    const params = Promise.resolve({ slug: "" });
    const metadata = await generateMetadata({ params });

    expect(metadata.title).toBe(
      `View & Edit Your Shopping List | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER}`
    );
    expect(metadata.alternates.canonical).toBe(
      `${process.env.NEXT_PUBLIC_BASE_URL}/shoppping-list/`
    );
  });
});

describe("ManageListPage", () => {
  const mockShoppingData = { items: ["apple", "banana"] };
  const mockDisclaimerData = { text: "Sample disclaimer" };

  beforeEach(() => {
    (fetchAemContent as jest.Mock)
      .mockResolvedValueOnce(mockShoppingData) // SHOPPING_DETAIL
      .mockResolvedValueOnce(mockDisclaimerData); // SHOPPING_LIST
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should fetch AEM content and call both endpoints", async () => {
    await ManageListPage();

    expect(fetchAemContent).toHaveBeenCalledTimes(2);
    expect(fetchAemContent).toHaveBeenCalledWith(AEM_LAYOUT_PATH.SHOPPING_DETAIL);
    expect(fetchAemContent).toHaveBeenCalledWith(AEM_LAYOUT_PATH.SHOPPING_LIST);
  });

  it("should render ManageListDetails with correct props", async () => {
    const page = await ManageListPage();
    render(page);

    const element = screen.getByTestId("mock-manage-list-details");
    const props = JSON.parse(element.textContent || "{}");

    expect(props.shoppingAemData).toEqual(mockShoppingData);
    expect(props.disclaimerData).toEqual(mockDisclaimerData);
  });

  it("should handle fetch errors gracefully", async () => {
    (fetchAemContent as jest.Mock)
      .mockRejectedValueOnce(new Error("API error")) // first call fails
      .mockResolvedValueOnce(mockDisclaimerData);

    await expect(ManageListPage()).resolves.not.toThrow();
  });
});
