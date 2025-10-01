// Mock problematic ES module dependencies first
jest.mock("@dxp-feed/algolia", () => ({}));
jest.mock("@/services/algolia/index.ts", () => ({}));
jest.mock("instantsearch.js", () => ({}));

import { mealPlanCopyTemplate } from "@/templates/mealPlan/_components/mealPlanCopyTemplate";
import { formatUTCDate } from "@/helpers/useCommonFunctions";
import { getMealCategoryName } from "@/templates/mealPlan/commonFunctions/mealPlanUtils";
import { decodeHtml } from "@/templates/recipes/common/commonRecipeFunctions";

// Mock the external dependencies
jest.mock("@/helpers/useCommonFunctions");
jest.mock("@/templates/mealPlan/commonFunctions/mealPlanUtils");
jest.mock("@/templates/recipes/common/commonRecipeFunctions");
jest.mock("@/utils/hooks/reactUseCustomHooks");
jest.mock("@/utils/aemDefaultData");

const mockFormatUTCDate = formatUTCDate as jest.MockedFunction<
  typeof formatUTCDate
>;
const mockGetMealCategoryName = getMealCategoryName as jest.MockedFunction<
  typeof getMealCategoryName
>;
const mockDecodeHtml = decodeHtml as jest.MockedFunction<typeof decodeHtml>;

describe("mealPlanCopyTemplate", () => {
  beforeEach(() => {
    jest.spyOn(console, "warn").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});
    jest.clearAllMocks();
    mockFormatUTCDate.mockImplementation((date) => `Formatted: ${date}`);
    mockGetMealCategoryName.mockImplementation((id) => `Meal Category ${id}`);
    mockDecodeHtml.mockImplementation((html) => html || "");
  });

  it("should generate valid HTML structure with empty meal plan data", () => {
    const result = mealPlanCopyTemplate({} as any, []);

    expect(result).toContain("<!DOCTYPE html>");
    expect(result).toContain('<html lang="en">');
    expect(result).toContain("<title>Meal Plan</title>");
    expect(result).toContain("fonts.googleapis.com");
    expect(result).toContain('<div class="container">');
    expect(result).toContain("</body>");
    expect(result).toContain("</html>");
  });

  it("should process single date with meal data correctly", () => {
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

    const result = mealPlanCopyTemplate(mealPlanData as any, rawMealCategories);

    expect(mockFormatUTCDate).toHaveBeenCalledWith("2024-01-15");
    expect(mockGetMealCategoryName).toHaveBeenCalledWith(1, rawMealCategories);
    expect(mockDecodeHtml).toHaveBeenCalledWith("Grilled Chicken Salad");

    expect(result).toContain("January 15, 2024");
    expect(result).toContain("Lunch");
    expect(result).toContain("Grilled Chicken Salad");
    expect(result).toContain("/recipes/grilled-chicken-salad");
  });

  it("should handle missing pageSlug by using /not-found", () => {
    const mealPlanData = {
      "2024-01-15": {
        "1": [{ title: "Test Meal" }], // No pageSlug
      },
    };

    mockDecodeHtml.mockReturnValue("Test Meal");

    const result = mealPlanCopyTemplate(mealPlanData as any, []);

    expect(result).toContain("/not-found");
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

    const result = mealPlanCopyTemplate(mealPlanData as any, []);

    // Should contain /not-found for both meals
    const notFoundCount = (result.match(/\/not-found/g) || []).length;
    expect(notFoundCount).toBe(2);
  });

  it("should include correct CSS classes and HTML structure", () => {
    const mealPlanData = {
      "2024-01-15": {
        "1": [{ title: "Test Meal", pageSlug: "test-meal" }],
      },
    };

    const result = mealPlanCopyTemplate(mealPlanData as any, []);

    expect(result).toContain('class="section-title"');
    expect(result).toContain('class="divider"');
    expect(result).toContain('class="meal-title"');
    expect(result).toContain('class="meal-item"');
    expect(result).toContain('class="dot"');
    expect(result).toContain('class="meal-name"');
    expect(result).toContain('target="_blank"');
  });

  it("should correctly decode meal title using decodeHtml", () => {
    const mealPlanData = {
      "2024-01-15": {
        "1": [
          {
            title: "Grilled Chicken &amp; Salad",
            pageSlug: "grilled-chicken-salad",
          },
        ],
      },
    };
    const rawMealCategories = [{ id: 1, name: "Lunch" }];

    // Mock decodeHtml to return decoded string
    mockDecodeHtml.mockReturnValue("Grilled Chicken & Salad");

    const result = mealPlanCopyTemplate(mealPlanData as any, rawMealCategories);

    // Verify decodeHtml was called with the correct argument
    expect(mockDecodeHtml).toHaveBeenCalledWith("Grilled Chicken &amp; Salad");

    // Verify the decoded title appears in the output
    expect(result).toContain("Grilled Chicken & Salad");

    // Verify fallback for empty title
    mockDecodeHtml.mockReturnValue("");
    const mealPlanDataEmptyTitle = {
      "2024-01-15": {
        "1": [
          {
            title: null, // Simulating missing title
            pageSlug: "grilled-chicken-salad",
          },
        ],
      },
    };

    const resultEmptyTitle = mealPlanCopyTemplate(mealPlanDataEmptyTitle as any, rawMealCategories);

    // Verify decodeHtml was called with empty string fallback
    expect(mockDecodeHtml).toHaveBeenCalledWith("");

    // Verify the output does not contain undefined or null
    expect(resultEmptyTitle).not.toContain("undefined");
    expect(resultEmptyTitle).not.toContain("null");
  });
});
