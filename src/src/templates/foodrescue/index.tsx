import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { AEM_LAYOUT_PATH } from "@/utils/constant";
import { fetchAemContent } from "@/services/aem";
import PageContainer from "@/components/Common/PageContainer";
import ComponentMap from "./_components/ComponentMap";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Foodrescue", href: null },
];
const FoodRescue: any = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.FOOD_RESCUE);
  const { ItemsOrder, Items } = DestructureAEMLayout(data);
  return (
    <Box as="div" className="lg:pb-6">
      <SiteContainer>
        <AEMBreadcrumb breadcrumb={breadcrumb} data={data} />
      </SiteContainer>
      <PageContainer
        componentMap={ComponentMap}
        layout={ItemsOrder}
        props={Items}
      />
    </Box>
  );
};
export default FoodRescue;
