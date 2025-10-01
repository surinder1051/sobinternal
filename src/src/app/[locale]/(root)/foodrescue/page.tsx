import React from "react";
import FoodRescue from "@/templates/foodrescue";
import type { Metadata } from "next";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.FOOD_RESCUE);
  return {
    title: data?.brandSlug || "Food rescue",
    description: data?.description || "description",
    alternates: {
      canonical: `${webBaseUrl}/foodrescue`,
    },
  };
}

const FoodRescuePage = () => {
  return <FoodRescue />;
};

export default FoodRescuePage;
