import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import PageContainer from "@/components/Common/PageContainer";
import ValueFlyerMap from "@/templates/valueflyer/_components/ValueFlyerMap";
import type { Metadata } from "next";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.VALUE_FLYER);
  return {
    title: data?.brandSlug ?? "Value Flyer",
    description: data?.description ?? "descriptoin",
    alternates: {
      canonical: `${webBaseUrl}/value-flyer`,
    },
  };
}

const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Value Flyer", href: null },
];

const ValueFlyer = async () => {
  const res = await fetchAemContent(AEM_LAYOUT_PATH.VALUE_FLYER);

  const { ItemsOrder, Items } = DestructureAEMLayout(res);
  return (
    <Box as="div" className="">
      <Box>
        <SiteContainer>
          <AEMBreadcrumb data={res} breadcrumb={breadcrumb} />
        </SiteContainer>
      </Box>
      <PageContainer
        layout={ItemsOrder}
        props={Items}
        componentMap={ValueFlyerMap}
      />
    </Box>
  );
};
export default ValueFlyer;
