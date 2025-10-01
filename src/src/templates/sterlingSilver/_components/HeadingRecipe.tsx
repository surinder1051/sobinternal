
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import React from "react";

const HeadingRecipe: React.FC<any> = ({ props }) => {
  return (
    <SiteContainer>

         <Box as="div" className="my-6 lgs:mt-12 lgs:mb-8">
        <Text as="h3" className="font-sans text-2xl xs:text-3xl  text-left lg:text-center">{props?.heading}</Text>
      </Box>
    </SiteContainer>
  );
};

export default HeadingRecipe;
