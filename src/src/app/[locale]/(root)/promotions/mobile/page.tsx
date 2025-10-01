"use server";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import PageContainer from "@/components/Common/PageContainer";
import type { Metadata } from "next";
import PromotionMap from "@/templates/promotions/_components/PromotionsMap";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.PROMOTION_MOBILE);
  return {
    title: data?.brandSlug ?? "Promotion Mobile",
    description: data?.description ?? "Description",
    alternates: {
      canonical: `${webBaseUrl}/promotions/mobile`,
    },
  };
}

const breadcrumb: any = [{ text: "Home", href: "/" }];

const Promotions: any = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.PROMOTION_MOBILE);

  const { ItemsOrder, Items } = DestructureAEMLayout(data);

  return (
    <>
      <SiteContainer>
        <Box as="div" className="siteBreadcrumb">
          <AEMBreadcrumb breadcrumb={breadcrumb} data={data} />
        </Box>
      </SiteContainer>
      <PageContainer
        componentMap={PromotionMap}
        layout={ItemsOrder}
        props={Items}
      />
    </>
  );
};

export default Promotions;
