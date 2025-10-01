import React from "react";
import GrillingGuide from "@/templates/grilling-guide";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.GRILLING_GUIDE);
  return {
    title: data?.brandSlug ?? "Grilling Guide",
    description: data?.description ?? "descriptoin",
    alternates: {
      canonical: `${webBaseUrl}/summer/summers-best-grilling-guide`,
    },
  };
}

const SeasonalLandingPage = () => {
  return <GrillingGuide />;
};

export default SeasonalLandingPage;
