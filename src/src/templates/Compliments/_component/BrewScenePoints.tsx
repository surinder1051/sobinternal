import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const BrewScenePoints = ({ props }: any) => {
  return (
    <Box as="div" className="bg-[rgba(206,143,129,0.15)] py-6 lgs:py-12">
      <SiteContainer className="w-full">
        <Box
          as="div"
          className="flex gap-4 flex-col  justify-start items-start lgs:justify-center lgs:items-center"
        >
          <Text
            as="h3"
            className="text-brandBlack text-md 2xs:text-2xl  lgs:text-3xl font-sans leading-normal"
          >
            {props?.heading}
          </Text>

          <Box
            as="div"
            className="[&>p]:text-body [&>p>br]:hidden  
          2lg:[&>p>br]:block m-auto text-left lgs:text-center"
          >{RenderHTML( props?.description)}</Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default BrewScenePoints;
