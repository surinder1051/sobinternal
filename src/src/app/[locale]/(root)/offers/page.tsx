import React from "react";
import OffersMain from "@/templates/offers/OffersMain";
import type { Metadata } from "next";
import AlgoliaSearchProvider from "@/templates/algolia/SearchProvider";
import { algoliaConfig } from "@/services/algolia/config";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, OFFERS_CONSTANTS } from "@/utils/constant";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.OFFERS_PAGE, OFFERS_CONSTANTS?.tag);
  return {
    title: data?.brandSlug ? data?.brandSlug : OFFERS_CONSTANTS?.metaData?.title,
    description: data?.description ? data?.description : OFFERS_CONSTANTS?.metaData?.description,
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/${OFFERS_CONSTANTS?.tag}`,
    },
  };
}

export default async function Offers() {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.OFFERS_PAGE, OFFERS_CONSTANTS?.tag);

  return (
    <AlgoliaSearchProvider indexName={algoliaConfig.indexNames.products}>
      <OffersMain aemData={data} />
    </AlgoliaSearchProvider>
  );
}
