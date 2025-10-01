import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import { Box } from "@dxp-feed/ui/Box";
import { Separator } from "@dxp-feed/ui/Separator";
import { Text } from "@dxp-feed/ui/Text";
import React from "react";

const ContentList = (props?: any) => {
  const ListData = props?.props;
  return (
    <SiteContainer>
      <Box>
        {ListData?.heading && (
          <Text as="h2" className="font-bold text-2xl mb-4 font-sans">
            {ListData?.heading}
          </Text>
        )}
        {ListData?.description && (
          <Box
            as="div"
            className="[&>p]:text-body [&>p]:py-4 [&>ul]:text-body [&>ul]:flex [&>ul]:flex-col [&>ul]:gap-4 [&>ul>li]:flex  [&>ul>li]:gap-4  [&>ul>li]:before:content-[''] [&>ul>li]:before:w-[24px] [&>ul>li]:before:h-[24px]  [&>ul>li]:before:basis-[24px] [&>ul>li]:before:bg-[url('/gift-card/check-icon.svg')] [&>ul>li]:before:bg-no-repeat [&>ul>li]:before:flex-shrink-0 [&>ul>li]:before:flex-grow-0 "
          >{RenderHTML(ListData?.description)}</Box>
        )}
      </Box>
      <Separator className="bg-grey350 lg:my-12 my-6" />
    </SiteContainer>
  );
};

export default ContentList;
