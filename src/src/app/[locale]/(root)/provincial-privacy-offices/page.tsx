"use server";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import type { Metadata } from "next";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import PageContainer from "@/components/Common/PageContainer";
import ProvincialPrivacyMap from "@/templates/provincialPrivacyOffices/_component/ProvincialPrivacyMap";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(
    AEM_LAYOUT_PATH.PROVINCIAL_PRIVACY_OFFICES
  );
  return {
    title: data?.brandSlug ?? "Provincial privacy offices",
    description: data?.description ?? "descriptoin",
    alternates: {
      canonical: `${webBaseUrl}/provincial-privacy-offices`,
    },
  };
}

const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Services", href: null },
  { text: "Provincial Privacy Offices", href: null },
];

const Provincial = async () => {
  const data = await fetchAemContent(
    AEM_LAYOUT_PATH.PROVINCIAL_PRIVACY_OFFICES
  );
  const { Items } = DestructureAEMLayout(data);

  return (
    <Box as="div" className="flex flex-col md:pb-12 pb-6">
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
        layout={Items?.container?.[":itemsOrder"]}
        props={Items?.container?.[":items"]}
        componentMap={ProvincialPrivacyMap}
      />
    </Box>
  );
};
export default Provincial;
