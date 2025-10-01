"use server";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import PageContainer from "@/components/Common/PageContainer";
import GiftCardBreezeMap from "@/templates/giftCardBreeze/_components/GiftCardBreezeMap";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import type { Metadata } from "next";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.MAKE_GIFTING_A_BREEZE);
  return {
    title: data?.brandSlug ?? "Make gifting a breeze",
    description: data?.description ?? "description",
    alternates: {
      canonical: `${webBaseUrl}/gift-cards-every-occasion/make-gifting-a-breeze`,
    },
  };
}

const GiftCardOccassion = async () => {
  const breadcrumb = [
    { text: "Home", href: "/" },
    { text: "Gift Card", href: "/gift-cards-every-occasion" },
  ];
  const data = await fetchAemContent(AEM_LAYOUT_PATH.MAKE_GIFTING_A_BREEZE);
  const { ItemsOrder, Items } = DestructureAEMLayout(data);
  return (
    <Box>
      <Box>
        <SiteContainer>
          <Row>
            <Columns>
              <AEMBreadcrumb breadcrumb={breadcrumb} data={data} />
            </Columns>
          </Row>
        </SiteContainer>
      </Box>
      <PageContainer
        layout={ItemsOrder}
        componentMap={GiftCardBreezeMap}
        props={Items}
      />
    </Box>
  );
};

export default GiftCardOccassion;
