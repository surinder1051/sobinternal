"use server";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import PageContainer from "@/components/Common/PageContainer";
import BulkGiftCardMap from "@/templates/giftCardBulk/_components/BulkGiftCardMap";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import type { Metadata } from "next";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.BULK_GIFT_CARD_PROGRAM);
  return {
    title: data?.brandSlug ?? "Bulk Gift Catd",
    description: data?.description ?? "description",
    alternates: {
      canonical: `${webBaseUrl}/gift-cards-every-occasion/make-gifting-a-breeze/bulk-gift-card-discount-program`,
    },
  };
}

const GiftCardOccassion = async () => {
  const breadcrumb = [
    { text: "Home", href: "/" },
    { text: "Gift Card", href: "/gift-cards-every-occasion" },
  ];
  const data = await fetchAemContent(AEM_LAYOUT_PATH.BULK_GIFT_CARD_PROGRAM);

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
        componentMap={BulkGiftCardMap}
        props={Items}
      />
    </Box>
  );
};

export default GiftCardOccassion;
