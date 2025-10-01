import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import PageContainer from "@/components/Common/PageContainer";
import CompionentMap from "@/templates/timeline/_components/ComponentMap";
import type { Metadata } from "next";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Sobeys 110 Timeline", href: null },
];

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.TIMELINE);
  return {
    title: data?.brandSlug ?? "Promtion Timeline",
    description: data?.description ?? "Description",
    alternates: {
      canonical: `${webBaseUrl}/promotions/timeline`,
    },
  };
}
const TimeLine: any = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.TIMELINE);

  const { ItemsOrder, Items } = DestructureAEMLayout(data);
  return (
    <Box>
      <Box>
        <SiteContainer>
          <AEMBreadcrumb breadcrumb={breadcrumb} data={data} />
        </SiteContainer>
      </Box>
      <Box as="div" className="overflow-hidden">
        <PageContainer
          componentMap={CompionentMap}
          layout={ItemsOrder}
          props={Items}
        />
      </Box>
    </Box>
  );
};
export default TimeLine;
