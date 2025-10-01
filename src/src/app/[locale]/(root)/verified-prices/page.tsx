"use server";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import VerifiedMap from "@/templates/verifiedprices/_components/VerifiedPriceMap";
import PageContainer from "@/components/Common/PageContainer";
import type { Metadata } from "next";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Verified Price", href: null },
];

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.VERIFIED_PRICES);
  return {
    title: data?.brandSlug ?? "Verified Prices",
    description: data?.description ?? "Description",
    alternates: {
      canonical: `${webBaseUrl}/verified-prices`,
    },
  };
}

const VerifiedPrices = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.VERIFIED_PRICES);

  const { ItemsOrder, Items } = DestructureAEMLayout(data);
  return (
    <Box as="div" className="">
      <Box>
        <SiteContainer>
          <AEMBreadcrumb data={data} breadcrumb={breadcrumb} />
        </SiteContainer>
      </Box>
      <PageContainer
        layout={ItemsOrder}
        componentMap={VerifiedMap}
        props={Items}
      />
    </Box>
  );
};
export default VerifiedPrices;
