import { formatUTCDate } from "@/helpers/useCommonFunctions";
import { getMealCategoryName } from "../commonFunctions/mealPlanUtils";
import { decodeHtml } from "@/templates/recipes/common/commonRecipeFunctions";

export const mealPlanPlainTextTemplate = (mealPlanData: any[],rawMealCategories:any[]) => {
  let plain = "";

  Object.entries(mealPlanData).forEach(([date, mealTypes]) => {
    plain += `\n${formatUTCDate(date)}\n`;

    Object.entries(mealTypes).forEach(([mealType, meals]: any) => {
      plain += `\n${getMealCategoryName(Number(mealType),rawMealCategories )}:\n`;

      meals.forEach((meal: any) => {
        const mealTitle = decodeHtml(meal?.title || "");
        plain += `${mealTitle} (${process.env.NEXT_PUBLIC_BASE_URL}${
          meal?.pageSlug ? `/recipes/${meal.pageSlug}` : `/not-found`
        })\n`;
      });
    });

    plain += "\n"; // spacing between days
  });

  return plain.trim();
};