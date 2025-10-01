"use server"
import React from "react";
import { SiteContainer } from "@/components/Container";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import PageContainer from "@/components/Common/PageContainer";
import SterlingMap from "@/templates/sterlingSilver/_components/ComponentMap";
import { Box } from "@dxp-feed/ui/Box";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.STERLING_SILVER);
  return {
    title: data?.brandSlug || "Sterling Silver",
    description: data?.description || "descriptoin",
    alternates: {
      canonical: `${webBaseUrl}/sterling-silver`,
    },
  };
}
const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Sterling Silver", href: null },
];
const SterlingSilver = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.STERLING_SILVER);
  const { Items, ItemsOrder } = DestructureAEMLayout(data);
  return (
    <>
      <Box className="border-t-[1px] border-solid border-[#C4C4C4]">
        <SiteContainer>
          <Row>
            <Columns>
              <AEMBreadcrumb data={data} breadcrumb={breadcrumb} />
            </Columns>
          </Row>
        </SiteContainer>
      </Box>
      <PageContainer
        componentMap={SterlingMap}
        layout={ItemsOrder}
        props={Items}
      />

      {/* <SteakHouseVideo /> */}
    </>
  );
};

export default SterlingSilver;
