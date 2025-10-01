import NotFound from "@/app/not-found";
import MealPlan from "@/templates/mealPlan/MealPlan";
import { WEB_META_TITLE, webBaseUrl } from "@/utils/constant";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: `Weekly Meal Planning Made Easy | ${WEB_META_TITLE}`,
  description:
    "Simplify your week with Sobeys’s meal planner. Customize your meals, explore recipes, and create a grocery list for fast and easy shopping.",
  alternates: {
    canonical: `${webBaseUrl}/recipes/meal-plan`,
  },
};

const MealPlanPage = () => {
   return <MealPlan />;
  // return <NotFound />;
};

export default MealPlanPage;
