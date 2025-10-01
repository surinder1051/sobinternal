"use server";

import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import { SiteContainer } from "@/components/Container";
import RecipeGrid from "./_component/RecipeGrid";
import SeasonalProductListing from "./_component/SeasonalProductListing";
import BreadcrumbWrapper from "@/components/Breadcrumb";
const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Seasonal", href: null },
];
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH } from "@/utils/constant";
import PageContainer from "@/components/Common/PageContainer";
import ComponentMap from "./_component/ComponentMap";
import Recipescategories from "./_component/Recipescategories";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";

const Seasonal: any = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.SEASONAL);

  const { ItemsOrder, Items } = DestructureAEMLayout(data);
  return (
    <Box as="div" className="flex flex-col">
      <Box>
        <SiteContainer>
          <BreadcrumbWrapper breadcrumbList={breadcrumb} />
        </SiteContainer>
      </Box>
      
      <PageContainer
        componentMap={ComponentMap}
        layout={ItemsOrder}
        props={Items}
      />
      <RecipeGrid /> {/* Not provide yet */}
      <SeasonalProductListing /> {/* Not provide yet */}

      {/* <SiteContainer className="lg:my-12 my-6">
        <Box as="div" className="adSlot flex items-center justify-center">
          <ImageWrapper src="/adbanner.jpg" height={90} width={720} alt="Ad Banner" />
        </Box>
      </SiteContainer> */}
    </Box>
  );
};
export default Seasonal;
