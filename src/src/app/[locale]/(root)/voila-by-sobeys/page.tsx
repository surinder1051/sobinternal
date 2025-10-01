import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import PageContainer from "@/components/Common/PageContainer";
import VoilaDeliveryMap from "@/templates/VoilabySobeys/_components/VoilaDeliveryMap";
import type { Metadata } from "next";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
// Dummy video data (can be fetched from an API)
// export async function generateMetadata(): Promise<Metadata> {
//   const data = await fetchAemContent(AEM_LAYOUT_PATH.VOILA_SOBEYS_DELIVERY);
//   return {
//     title: data?.brandSlug ?? "Voila By Sobeys",
//     description: data?.description ?? "descriptoin",
//     alternates: {
//       canonical: `${webBaseUrl}/voila-by-sobeys`,
//     },
//   };
// }

export const metadata: Metadata = {
  title: `Voilà Online Grocery Shopping | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
  description: `Voilà by Sobeys grocery delivery service operates in the Greater Toronto Area. And we use cutting-edge technology with premium customer service.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/voila-by-sobeys`,
  },
};


const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Voila by Sobeys Grocery Delivery ", href: null },
];

const VerifiedPrices = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.VOILA_SOBEYS_DELIVERY);
  const { Items, ItemsOrder } = DestructureAEMLayout(data);
  return (
    <Box as="div">
      <Box>
        <SiteContainer>
          <AEMBreadcrumb data={data} breadcrumb={breadcrumb} />
        </SiteContainer>
      </Box>
      <PageContainer
        layout={ItemsOrder}
        componentMap={VoilaDeliveryMap}
        props={Items}
      />
    </Box>
  );
};
export default VerifiedPrices;
