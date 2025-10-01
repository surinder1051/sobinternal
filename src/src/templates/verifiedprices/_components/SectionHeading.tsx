import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";
const SectionHeading = (props: any) => {
  const SectionHeading = props?.props;
  return (
    <SiteContainer className="w-full">
      <Box className="flex flex-col lg:pt-12 pt-6 w-full">
        <Box
          as="div"
          className="w-full md:max-w-[650px] mx-auto flex flex-col gap-4"
        >
          <Text
            as="h1"
            className="text-2xl font-sans  text-center max-w-[300px] md:max-w-full m-auto"
          >
            {SectionHeading?.heading}
          </Text>
          <Text
            as="p"
            className="text-body text-center"
          >{RenderHTML(SectionHeading?.description)}</Text>
        </Box>
      </Box>
    </SiteContainer>
  );
};

export default SectionHeading;
