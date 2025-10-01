"use server";
import { Box } from "@dxp-feed/ui/Box";
import { Columns } from "@dxp-feed/ui/Columns";
import { Row } from "@dxp-feed/ui/Row";
import BreadcrumbWrapper from "@/components/Breadcrumb";
import React from "react";
import { SiteContainer } from "@/components/Container";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH, webBaseUrl } from "@/utils/constant";
import PageContainer from "@/components/Common/PageContainer";
import SupportingWomanMap from "@/templates/supporting/_components/SupportingWomanMap";
import type { Metadata } from "next";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.SUPPORTING_WOMEN_OWNED);
  return {
    title: data?.brandSlug ?? "Supporting Women Owned Business",
    description: data?.description ?? "descriptoin",
    alternates: {
      canonical: `${webBaseUrl}/supporting-women-owned-business`,
    },
  };
}

const supporting = async () => {
  const res = await fetchAemContent(AEM_LAYOUT_PATH.SUPPORTING_WOMEN_OWNED);

  const { ItemsOrder, Items } = DestructureAEMLayout(res);
  const breadcrumb = [
    { text: "Home", href: "/" },
    { text: "Supporting women owned business", href: null },
  ];
  return (
    <Box as="div">
      <Box>
        <SiteContainer>
          <Row>
            <Columns>
              <BreadcrumbWrapper breadcrumbList={breadcrumb} />
            </Columns>
          </Row>
        </SiteContainer>
      </Box>
      <PageContainer
        layout={ItemsOrder}
        props={Items}
        componentMap={SupportingWomanMap}
      />
    </Box>
  );
};
export default supporting;
