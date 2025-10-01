import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import { SiteContainer } from "@/components/Container";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import PageContainer from "@/components/Common/PageContainer";
import RachelleberyMap from "@/templates/rachellebery/_component/RachelleberyMap";
import type { Metadata } from "next";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Rachelle Béry", href: null },
];
export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.RACHELLEBERY);
  return {
    title: data?.brandSlug ?? "RACHELLEBERY",
    description: data?.description ?? "description",
    alternates: {
      canonical: `${webBaseUrl}/rachellebery`,
    },
  };
}

const rachelleberyPage = async () => {
  const res = await fetchAemContent(AEM_LAYOUT_PATH.RACHELLEBERY);

  const { ItemsOrder, Items } = DestructureAEMLayout(res);
  return (
    <Box>
      <Box>
        <SiteContainer>
          <Row>
            <Columns>
              <AEMBreadcrumb breadcrumb={breadcrumb} data={res} />
            </Columns>
          </Row>
        </SiteContainer>
      </Box>
      <PageContainer
        layout={ItemsOrder}
        props={Items}
        componentMap={RachelleberyMap}
      />
    </Box>
  );
};
export default rachelleberyPage;
