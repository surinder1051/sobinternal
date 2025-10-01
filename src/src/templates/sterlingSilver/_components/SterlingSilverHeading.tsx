import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";

const SterlingSilverHeading: React.FC<any> = ({ props }) => {
  return (
    <SiteContainer>
      <Box as="div">
        <Box
          as="div"
          className="text-2xl xs:text-3xl text-left sm:text-center mb-6 font-sans md:[&>h2]:!text-center [&>h2]:!text-left"
        >{RenderHTML(props?.text)}</Box>
      </Box>
    </SiteContainer>
  );
};

export default SterlingSilverHeading;
