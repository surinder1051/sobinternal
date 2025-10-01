// Mock problematic ES module dependencies first
jest.mock("@dxp-feed/algolia", () => ({}));
jest.mock("@/services/algolia/index.ts", () => ({}));
jest.mock("instantsearch.js", () => ({}));

import { mealPlanPlainTextTemplate } from "@/templates/mealPlan/_components/mealPlanPlainTextTemplate";
import { formatUTCDate } from "@/helpers/useCommonFunctions";
import { getMealCategoryName } from "@/templates/mealPlan/commonFunctions/mealPlanUtils";
import { decodeHtml } from "@/templates/recipes/common/commonRecipeFunctions";

// Mock the external dependencies
jest.mock("@/helpers/useCommonFunctions");
jest.mock("@/templates/mealPlan/commonFunctions/mealPlanUtils");
jest.mock("@/templates/recipes/common/commonRecipeFunctions");
jest.mock("@/utils/aemDefaultData");
jest.mock("@/utils/hooks/reactUseCustomHooks");

const mockFormatUTCDate = formatUTCDate as jest.MockedFunction<
  typeof formatUTCDate
>;
const mockGetMealCategoryName = getMealCategoryName as jest.MockedFunction<
  typeof getMealCategoryName
>;
const mockDecodeHtml = decodeHtml as jest.MockedFunction<typeof decodeHtml>;

// Mock environment variables
const originalEnv = process.env;

describe("mealPlanPlainTextTemplate", () => {
  beforeEach(() => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});
    jest.clearAllMocks();
    process.env = {
      ...originalEnv,
      NEXT_PUBLIC_BASE_URL: "https://example.com",
    };

    mockFormatUTCDate.mockImplementation((date) => `Formatted: ${date}`);
    mockGetMealCategoryName.mockImplementation((id) => `Meal Category ${id}`);
    mockDecodeHtml.mockImplementation((html) => html || "");
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("should return empty string when meal plan data is empty", () => {
    const result = mealPlanPlainTextTemplate({} as any, []);

    expect(result).toBe("");
  });

  it("should generate plain text for single date with single meal", () => {
    const mealPlanData = {
      "2024-01-15": {
        "1": [
          {
            title: "Grilled Chicken Salad",
            pageSlug: "grilled-chicken-salad",
          },
        ],
      },
    };
    const rawMealCategories = [{ id: 1, name: "Lunch" }];

    mockFormatUTCDate.mockReturnValue("January 15, 2024");
    mockGetMealCategoryName.mockReturnValue("Lunch");
    mockDecodeHtml.mockReturnValue("Grilled Chicken Salad");

    const result = mealPlanPlainTextTemplate(
      mealPlanData as any,
      rawMealCategories
    );

    expect(mockFormatUTCDate).toHaveBeenCalledWith("2024-01-15");
    expect(mockGetMealCategoryName).toHaveBeenCalledWith(1, rawMealCategories);
    expect(mockDecodeHtml).toHaveBeenCalledWith("Grilled Chicken Salad");

    expect(result).toBe(`January 15, 2024

Lunch:
Grilled Chicken Salad (https://example.com/recipes/grilled-chicken-salad)`);
  });

  it("should generate plain text for multiple dates with multiple meals", () => {
    const mealPlanData = {
      "2024-01-15": {
        "1": [
          {
            title: "Breakfast Oatmeal",
            pageSlug: "breakfast-oatmeal",
          },
        ],
        "2": [
          {
            title: "Lunch Salad",
            pageSlug: "lunch-salad",
          },
        ],
      },
      "2024-01-16": {
        "3": [
          {
            title: "Dinner Pasta",
            pageSlug: "dinner-pasta",
          },
        ],
      },
    };
    const rawMealCategories: any[] = [];

    mockFormatUTCDate.mockImplementation((date) => {
      if (date === "2024-01-15") return "January 15, 2024";
      if (date === "2024-01-16") return "January 16, 2024";
      return date;
    });

    mockGetMealCategoryName.mockImplementation((id) => {
      if (id === 1) return "Breakfast";
      if (id === 2) return "Lunch";
      if (id === 3) return "Dinner";
      return `Meal ${id}`;
    });

    mockDecodeHtml.mockImplementation((html) => html);

    const result = mealPlanPlainTextTemplate(
      mealPlanData as any,
      rawMealCategories
    );

    expect(result).toContain("January 15, 2024");
    expect(result).toContain("January 16, 2024");
    expect(result).toContain("Breakfast:");
    expect(result).toContain("Lunch:");
    expect(result).toContain("Dinner:");
    expect(result).toContain(
      "Breakfast Oatmeal (https://example.com/recipes/breakfast-oatmeal)"
    );
    expect(result).toContain(
      "Lunch Salad (https://example.com/recipes/lunch-salad)"
    );
    expect(result).toContain(
      "Dinner Pasta (https://example.com/recipes/dinner-pasta)"
    );
  });

  it("should handle missing pageSlug by using /not-found", () => {
    const mealPlanData = {
      "2024-01-15": {
        "1": [
          { title: "Test Meal" }, // No pageSlug
        ],
      },
    };

    mockFormatUTCDate.mockReturnValue("January 15, 2024");
    mockGetMealCategoryName.mockReturnValue("Breakfast");
    mockDecodeHtml.mockReturnValue("Test Meal");

    const result = mealPlanPlainTextTemplate(mealPlanData as any, []);

    expect(result).toContain("Test Meal (https://example.com/not-found)");
    expect(result).not.toContain("/recipes/");
  });

  it("should handle null or empty pageSlug", () => {
    const mealPlanData = {
      "2024-01-15": {
        "1": [
          { title: "Test Meal 1", pageSlug: null },
          { title: "Test Meal 2", pageSlug: "" },
        ],
      },
    };

    mockDecodeHtml.mockImplementation((html) => html);

    const result = mealPlanPlainTextTemplate(mealPlanData as any, []);

    expect(result).toContain("Test Meal 1 (https://example.com/not-found)");
    expect(result).toContain("Test Meal 2 (https://example.com/not-found)");
  });

  it("should handle missing or empty meal title", () => {
    const mealPlanData = {
      "2024-01-15": {
        "1": [
          { pageSlug: "test-meal" }, // No title
          { title: "", pageSlug: "empty-title" }, // Empty title
        ],
      },
    };

    mockDecodeHtml.mockImplementation((html) => html || "");

    const result = mealPlanPlainTextTemplate(mealPlanData as any, []);

    expect(result).toContain("(https://example.com/recipes/test-meal)");
    expect(result).toContain("(https://example.com/recipes/empty-title)");
  });

  it("should decode HTML entities in meal titles", () => {
    const mealPlanData = {
      "2024-01-15": {
        "1": [
          {
            title: "Chicken &amp; Rice",
            pageSlug: "chicken-rice",
          },
        ],
      },
    };

    mockDecodeHtml.mockReturnValue("Chicken & Rice");

    const result = mealPlanPlainTextTemplate(mealPlanData as any, []);

    expect(mockDecodeHtml).toHaveBeenCalledWith("Chicken &amp; Rice");
    expect(result).toContain("Chicken & Rice");
  });

  it("should handle multiple meals under same category", () => {
    const mealPlanData = {
      "2024-01-15": {
        "1": [
          {
            title: "Meal 1",
            pageSlug: "meal-1",
          },
          {
            title: "Meal 2",
            pageSlug: "meal-2",
          },
          {
            title: "Meal 3",
            pageSlug: "meal-3",
          },
        ],
      },
    };

    mockDecodeHtml.mockImplementation((html) => html);

    const result = mealPlanPlainTextTemplate(mealPlanData as any, []);

    expect(result).toContain("Meal 1 (https://example.com/recipes/meal-1)");
    expect(result).toContain("Meal 2 (https://example.com/recipes/meal-2)");
    expect(result).toContain("Meal 3 (https://example.com/recipes/meal-3)");
  });

  // it("should maintain proper spacing between dates", () => {
  //   const mealPlanData = {
  //     "2024-01-15": {
  //       "1": [{ title: "Meal 1", pageSlug: "meal-1" }],
  //     },
  //     "2024-01-16": {
  //       "1": [{ title: "Meal 2", pageSlug: "meal-2" }],
  //     },
  //   };

  //   mockFormatUTCDate.mockImplementation((date) => `Date: ${date}`);
  //   mockDecodeHtml.mockImplementation((html) => html);

  //   const result = mealPlanPlainTextTemplate(mealPlanData as any, []);

  //   // Check that there's proper spacing between dates
  //   expect(result).toMatch(/Date: 2024-01-15\n\n.*\n\nDate: 2024-01-16/);
  // });

  it("should trim the final result", () => {
    const mealPlanData = {
      "2024-01-15": {
        "1": [{ title: "Test Meal", pageSlug: "test-meal" }],
      },
    };

    const result = mealPlanPlainTextTemplate(mealPlanData as any, []);

    // Result should not start or end with whitespace
    expect(result).toBe(result.trim());
  });
});
