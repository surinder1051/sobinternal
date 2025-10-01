import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import { Text } from "@dxp-feed/ui/Text";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const SectionHeadingLink = ({ props }: any) => {
  return (
    <Box as="div">
      <SiteContainer>
        <Box as="div" className="">
          <Text
            as="h2"
            className="font-sans text-2xl xs:text-3xl md:text-center mb-6 lg:mb-8  text-center text-grey950"
          >
            {" "}
            {props?.heading}
          </Text>
          <Box
            as="div"
            className="text-body text-center text-brandBlack mx-auto  max-w-full 2md:max-w-[1150px] text-grey950"
          >
            {RenderHTML(props?.description)}
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default SectionHeadingLink;
