import React from "react";
import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const SceneReward = (data: any) => {
  return (
    <Box as="div" className="flex flex-col mt-8">
      <SiteContainer>
        <Box className="flex  items-center justify-center py-4 border-b-[1px]  border-t-[1px] border-grey350 border-solid">
          <Text
            as="p"
            className=" font-normal text-body text-brandBlack [&>p>a]:underline [&>p>a]:leading-normal
                       [&>p>a]:hover:no-underline [&>p>a]:text-purple300"
          >{RenderHTML( data?.data?.scenefaq)}</Text>
        </Box>
        <Box className="flex  py-6 lgs:py-12">
          <Text
            as="p"
            className="text-body  font-normal  [&>p>a]:leading-normal
                       [&>p>a]:text-purple300 [&>p>a:hover]:no-underline [&>p>a]:underline"
          >{RenderHTML(data?.data?.scenebottomdes)}</Text>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default SceneReward;
