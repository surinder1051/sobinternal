"use server";

import React from "react";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH } from "@/utils/constant";
import PageContainer from "@/components/Common/PageContainer";
import ContestsMap from "./_component/ComponentMap";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";

const breadcrumbList: any = [{ text: "Home", href: "/" }, { text: "Contests" }];

const Contests: any = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.CONTESTS);
  const { Items, ItemsOrder } = DestructureAEMLayout(data);
  return (
    <>
      <SiteContainer>
        <Box as="div" className="siteBreadcrumb">
          <AEMBreadcrumb breadcrumb={breadcrumbList} data={data} />
        </Box>
      </SiteContainer>
      <PageContainer
        componentMap={ContestsMap}
        layout={ItemsOrder}
        props={Items}
      />
    </>
  );
};
export default Contests;
