import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import { fetchAemContent } from "@/services/aem";
import { AEM_LAYOUT_PATH } from "@/utils/constant";
import PageContainer from "@/components/Common/PageContainer";
import LocalSupplierMap from "./_components/ComponentMap";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";
import { DestructureAEMLayout } from "@/helpers/ServerFuncytions";
const breadcrumb = [
  { text: "Home", href: "/" },
  { text: "Local Supplier", href: null },
];

const LocalSupplier: any = async () => {
  const data = await fetchAemContent(AEM_LAYOUT_PATH.LOCAL_SUPPLIER);

  
  const { ItemsOrder, Items } = DestructureAEMLayout(data);

  return (
    <Box as="div" className="flex flex-col">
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
        componentMap={LocalSupplierMap}
        layout={ItemsOrder}
        props={Items}
      />
    </Box>
  );
};

export default LocalSupplier;
