import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const MiniRules = ({ props }: any) => {
  return (
    <Box
      as="div"
      className="bg-[rgba(206,143,129,0.15)] pt-[14px] pb-6 lgs:pt-[38px] lgs:pb-12 lg:mb-12 mb-6"
    >
      <SiteContainer className="w-full">
        <Box as="div" className="flex gap-4 flex-col">
          <Text
            as="h2"
            className="text-brandBlack text-md 2xs:text-2xl sm:text-2xl  lgs:text-3xl font-sans leading-normal"
          >
            {props?.heading}
          </Text>
          <Box
            as="div"
            className="[&>p]:text-body  [&>p]:font-normal [&>h3]:text-xl [&>h3]:font-sans [&>h3]:font-extrabold [&>h3]:mb-4"
          >{RenderHTML(props?.description)}</Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default MiniRules;
