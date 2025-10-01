import React from "react";
import { SiteContainer } from "@/components/Container";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import PageContainer from "@/components/Common/PageContainer";
import CelebrationCakeMap from "@/templates/bakery/_components/CelebrationCakeMap";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { Box } from "@dxp-feed/ui/Box";
import { Metadata } from "next";
const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Bakery", href: null },
];
export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.CELEBRATION_CAKE);
  return {
    title: data?.brandSlug ?? "Celebration Cake",
    description: data?.description ?? "Description",
    alternates: {
      canonical: `${webBaseUrl}/departments/bakery/celebration-cakes`,
    },
  };
}

const CelebrationCakes = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.CELEBRATION_CAKE);
  const { ItemsOrder, Items } = DestructureAEMLayout(data);
  return (
    <>
      <SiteContainer>
        <AEMBreadcrumb breadcrumb={breadcrumb} data={data}></AEMBreadcrumb>
      </SiteContainer>

      <Box as="div" className="md:mb-6 mb-0">
        <PageContainer
          componentMap={CelebrationCakeMap}
          layout={ItemsOrder}
          props={Items}
        />
      </Box>
    </>
  );
};

export default CelebrationCakes;
