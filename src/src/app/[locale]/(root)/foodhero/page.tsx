import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import PageContainer from "@/components/Common/PageContainer";
import ComponentMap from "@/templates/foodhero/_components/ComponentMap";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import type { Metadata } from "next";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Food Hero", href: null },
];

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.FOOD_HERO);
  return {
    title: data?.brandSlug ? data?.brandSlug : "Food Hero",
    description: data?.description ? data?.description : "description",
    alternates: {
      canonical: `${webBaseUrl}/foodhero`,
    },
  };
}

const FoodHero: any = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.FOOD_HERO);

  const { ItemsOrder, Items } = DestructureAEMLayout(data);

  return (
    <Box as="div" className="flex flex-col">
      <Box>
        <SiteContainer>
          <AEMBreadcrumb breadcrumb={breadcrumb} data={data} />
        </SiteContainer>
      </Box>
      <PageContainer
        componentMap={ComponentMap}
        layout={ItemsOrder}
        props={Items}
      />
    </Box>
  );
};
export default FoodHero;
