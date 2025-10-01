import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import React from "react";

const SectionHeading = (props?: any) => {
  const heading = props?.props;
  return (
    <Box>
      <SiteContainer>
        {heading && (
          <Box className="mt-6 lg:mt-12">
            <Text as="h2" className=" font-sans text-2xl font-bold">
              {heading?.heading}
            </Text>
          </Box>
        )}
      </SiteContainer>
    </Box>
  );
};
export default SectionHeading;
