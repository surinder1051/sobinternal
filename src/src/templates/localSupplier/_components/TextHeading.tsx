import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";

const TextHeading: React.FC<any> = ({ props }) => {
  return (
    <Box as="section" className="bg-brandWhite pt-6 lgs:pt-12">
      <SiteContainer>
        <Text as="h2"  className="text-brandBlack font-sans font-extrabold text-3xl text-left lgs:text-center"> {props?.heading}</Text>
      </SiteContainer>
    </Box>
  );
};

export default TextHeading;
