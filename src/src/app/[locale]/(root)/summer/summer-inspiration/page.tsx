import React from "react";
import SummerPage from "@/templates/summer";
import type { Metadata } from "next";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import { fetchAemContent } from "@/services/aem";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.SUMMER);
  return {
    title: data?.brandSlug ?? "Summer",
    description: data?.description ?? "descriptoin",
    alternates: {
      canonical: `${webBaseUrl}/summer`,
    },
  };
}

const SummerLandingPage = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.SUMMER);
  return <SummerPage data={data} />;
};
export default SummerLandingPage;
