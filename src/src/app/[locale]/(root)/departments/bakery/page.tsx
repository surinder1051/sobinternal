import React from "react";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";

import { Metadata } from "next";
import Bakery from "@/templates/bakery";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.BAKE_SHOP);
  return {
    title: data?.brandSlug ?? "Bake Shop",
    description: data?.description ?? "description",
    alternates: {
      canonical: `${webBaseUrl}/departments/bakery`,
    },
  };
}

const BakeryPage = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.BAKE_SHOP);

  return <Bakery data={data} />;
};

export default BakeryPage;
