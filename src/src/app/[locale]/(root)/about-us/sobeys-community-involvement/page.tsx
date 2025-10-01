import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import PageContainer from "@/components/Common/PageContainer";
import CommunityFundMap from "@/templates/communityActionFund/_components/CommunityFundMap";
import type { Metadata } from "next";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.COMMUNITY_ACTION_FUND);
  return {
    title: data?.brandSlug ?? "Sobeys Community Involvement",
    description:
      data?.description ?? "Sobeys Community Involvement Description",
    alternates: {
      canonical: `${webBaseUrl}/about-us/sobeys-community-involvement`,
    },
  };
}

const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Community Action Fund", href: null },
];
const CommunityActionFund = async () => {
  const res = await fetchAemContent(AEM_LAYOUT_PATH.COMMUNITY_ACTION_FUND);

  const { ItemsOrder, Items } = DestructureAEMLayout(res);
  return (
    <Box as="div">
      <SiteContainer>
        <AEMBreadcrumb breadcrumb={breadcrumb} data={res} />
      </SiteContainer>
      <PageContainer
        layout={ItemsOrder}
        props={Items}
        componentMap={CommunityFundMap}
      />
    </Box>
  );
};
export default CommunityActionFund;
