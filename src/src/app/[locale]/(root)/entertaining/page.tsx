import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import React from "react";
import EntertainingMain from "@/templates/entertaining/EntertainingMain";
import type { Metadata } from "next";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH } from "@/utils/constant";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import PageContainer from "@/components/Common/PageContainer";
import EntertainmentMap, { BannerDynamicComponent } from "@/templates/entertaining/_components/EntertainmentMap";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
import { componentMap } from "@/utils/globalAemMapping";

// export async function generateMetadata(): Promise<Metadata> {
//   const data = await fetchAemContent(AEM_LAYOUT_PATH.ENTERTAINING);
//   return {
//     title:
//       data?.brandSlug ??
//       `Entertaining Trays | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
//     description: data?.description ?? "Your Region",
//     alternates: {
//       canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/entertaining`,
//     },
//   };
// }

export const metadata: Metadata = {
  title: `Entertaining Trays | ${process.env.NEXT_PUBLIC_DEFAULT_BANNER} Inc.`,
  description: `Explore a wide selection of entertaining trays from Sobeys—perfect for any occasion, from casual get-togethers to elegant celebrations.`,
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_BASE_URL}/entertaining`,
  },
};

const Entertaining = async () => {
  const breadcrumb = [{ text: "Home", href: "/" }, { text: "Entertaining" }];
  const data = await fetchAemContent(AEM_LAYOUT_PATH.ENTERTAINING);
  const { ItemsOrder, Items , Brochure } = DestructureAEMLayout(data);

  const componentMap: { [key: string]: React.ComponentType<any> } = {
    ...EntertainmentMap,
  };
  
  if (Brochure && typeof Brochure === "object") {
    const dynamicBannerKey = ItemsOrder.find((key: string) =>
      key.startsWith("banner_")
    );

    if (dynamicBannerKey) {
      componentMap[dynamicBannerKey] = BannerDynamicComponent;
    }
  }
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
      componentMap={componentMap}
      props={Items}
    />
  </Box>
  );
};

export default Entertaining;
