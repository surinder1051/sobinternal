"use client"
import { Box } from "@dxp-feed/ui/Box";
import PageWrapper from "./PageWrapper";
import { getComponentBySlug } from "./slugMap";
const Column = ({ props }: any) => {

  return (
    <Box as="div" className="pb-3 lg:pb-6">
        <PageWrapper
        layout={props?.[":itemsOrder"]}
        props={props?.[":items"]}
        componentMap={getComponentBySlug}
      />
    </Box>
  );
};

export default Column;
