import { formatUTCDate } from "@/helpers/useCommonFunctions";
import { getMealCategoryName } from "../commonFunctions/mealPlanUtils";
import { decodeHtml } from "@/templates/recipes/common/commonRecipeFunctions";

export const mealPlanCopyTemplate = (mealPlanData: any[],rawMealCategories:any[] ) => {
  
  let html = "";
  html += `<!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
      <title>Meal Plan</title>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet" />
     
    </head>
    <body>
      <div class="container">`;
  Object.entries(mealPlanData).forEach(([date, mealTypes]: any) => {
    html += `<br>
                  <strong class="section-title">${formatUTCDate(date)}</strong>
                <div class="divider"></div><br>
                `;
    Object.entries(mealTypes).forEach(([mealType, meals]: any) => {
      html += `
                  <strong class="meal-title">${getMealCategoryName(Number(mealType), rawMealCategories)}</strong>`;
      meals.forEach((meal: any) => {
        const mealTitle = decodeHtml(meal?.title || "");
        html += `
                    <div class="meal-item">
                    <span class="dot"></span>
                    <a class="meal-name" target="_blank" href="${
                      meal?.pageSlug
                        ? `/recipes/${meal?.pageSlug}`
                        : `/not-found`
                    }"> ${mealTitle}</a>
                  </div>`;
      });
    });
  });
  html += `
</body>
  </html>
  `;

  return html;
};
