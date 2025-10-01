"use server";
import Compliments from "@/templates/Compliments";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.COMPLIMENTS);
  return {
    title: data?.brandSlug ?? "Compliments",
    description: data?.description ?? "description",
    alternates: {
      canonical: `${webBaseUrl}/compliments`,
    },
  };
}

const SeasonalLandingPage = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.COMPLIMENTS);
  return <Compliments data={data} />;
};

export default SeasonalLandingPage;
