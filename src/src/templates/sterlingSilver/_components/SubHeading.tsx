
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import React from "react";

const SubHeading: React.FC<any> = ({ props }) => {
  return (
    <SiteContainer>

         <Box as="div" className="mb-6 lgs:mb-8 pt-6 lgs:pt-12">
        <Text as="h2" className="font-sans text-2xl sm:text-3xl  text-left md:text-center">{props?.heading}</Text>
      </Box>
    </SiteContainer>
  );
};

export default SubHeading;
