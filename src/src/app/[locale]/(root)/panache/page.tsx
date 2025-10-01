import Panache from "@/templates/panache";
import type { Metadata } from "next";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.PANACHE);
  return {
    title: data?.brandSlug ?? "Panache",
    description: data?.description ?? "descriptoin",
    alternates: {
      canonical: `${webBaseUrl}/panache`,
    },
  };
}

const PanacheLandingPage = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.PANACHE);
  return <Panache data={data} />;
};

export default PanacheLandingPage;
