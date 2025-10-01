import React from "react";
import Contests from "@/templates/contests";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.CONTESTS);
  return {
    title: data?.brandSlug ?? "Contests",
    description: data?.description ?? "descriptoin",
    alternates: {
      canonical: `${webBaseUrl}/contests`,
    },
  };
}
const ContestsLandingPage = () => {
  return <Contests />;
};

export default ContestsLandingPage;
