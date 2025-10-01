import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import PageContainer from "@/components/Common/PageContainer";
import GiftCardMap from "@/templates/giftCard/_components/GiftcardMap";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import type { Metadata } from "next";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";

// export async function generateMetadata(): Promise<Metadata> {
//   const data = await fetchAemContent(AEM_LAYOUT_PATH.GIFT_CARD_EVERY_OCCASSION);
//   return {
//     title: data?.brandSlug ?? "Gift cards every occasion",
//     description: data?.description ?? "description",
//     alternates: {
//       canonical: `${webBaseUrl}/gift-cards-every-occasion`,
//     },
//   };
// }

export const metadata: Metadata = {
  title: `Gift Cards For Every Occasion | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
  description: `Explore Gift Cards For Every Occasion through this helpful guide. Learn key concepts, actionable strategies, and beginner-friendly explanations.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/gift-cards-every-occasion`,
  },
};

const GiftCardOccassion = async () => {
  const breadcrumb = [
    { text: "Home", href: "/" },
    { text: "Gift Card", href: null },
  ];
  const data = await fetchAemContent(AEM_LAYOUT_PATH.GIFT_CARD_EVERY_OCCASSION);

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
        componentMap={GiftCardMap}
        props={Items}
      />
    </Box>
  );
};

export default GiftCardOccassion;
