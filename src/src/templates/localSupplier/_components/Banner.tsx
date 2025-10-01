import { RenderHTML } from "@/helpers/ServerFuncytions";
import { AemHost } from "@/utils/constant";
import { Box } from "@dxp-feed/ui/Box";
import { InnerBannerFull } from "@dxp-feed/ui/InnerBannerFull";
import { Text } from "@dxp-feed/ui/Text";
import React from "react";

const Banner: React.FC<any> = ({ props }) => {
  return (
    <Box
      as="div"
      className="flex flex-col [&>div.w-full]:flex [&>div.w-full>div]:flex-1
         [&>div.w-full>div>div>div]:w-[41%] md:&>div.w-full>div]:pl-[58px] lg:[&>div.w-full>div]:pl-[50px] 4xl:[&>div.w-full>div]:pl-[0px]
         md:[&>div.w-full>div]:pl-[58px] [&>div.w-full>div>.row>div]:w-full [&>div.w-full>div>.row>div]:absolute [&>div.w-full>div>.row>div]:h-auto [&>div.w-full>div>.row>div]:bottom-0
   lgs:[&>div.w-full>div>.row>div]:relative lgs:[&>div.w-full>div>.row>div]:h-full 
 lgs:[&>div.w-full>div>.row>div]:py-12 [&>div.w-full>div]:pl-[38px]  [&>div.w-full>div>.row>div]:py-6"
    >
      {props?.image && (
        <InnerBannerFull
          imageSrc={AemHost + props?.image}
          imageAlt={props?.imagealt}
          className="custom-container-class bg-brandSecondary"
          contentClass="gap-4 px-3 pt-6 pb-20 md:pt-12 md:pb-28 md:pb-12 lg:py-4"
          imageClass="h-[158px] md:h-[270px] lg:h-full"
        >
          <Text
            as="h1"
            className="font-sans text-3xl md:text-5xl lg:text-3xl xl:text-5xl font-bold text-brandWhite  max-w-full lgs:max-w-[440px]"
          >
            {props?.imagealt}
          </Text>
          <Text
            as="p"
            className="text-base text-brandWhite  max-w-full lgs:max-w-[550px]"
          >
            {RenderHTML(props?.description)}
          </Text>
        </InnerBannerFull>
      )}
    </Box>
  );
};

export default Banner;
