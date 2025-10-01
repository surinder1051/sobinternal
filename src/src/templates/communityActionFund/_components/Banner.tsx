"use client"
import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { InnerBannerFull } from "@dxp-feed/ui/InnerBannerFull";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";

const CommunityActionFund = ({ props }: any) => {
  const currentImage = ResponsiveImage({
    mobileImage: props?.mobileimage,
    tabletImage: props?.tabletimage,
    src: props?.image,
    imagePath: props?.image,
  });
  return (
    <Box className="flex flex-col mb-0 [&>div]:w-full">
      <Box
        as="div"
        className="flex flex-col [&>div.w-full]:flex [&>div.w-full>div]:flex-1
         [&>div.w-full>div>div>div]:w-[41%] md:&>div.w-full>div]:pl-[58px] lg:[&>div.w-full>div]:pl-[50px] 4xl:[&>div.w-full>div]:pl-[0px]
         md:[&>div.w-full>div]:pl-[58px] [&>div.w-full>div>.row>div]:w-full [&>div.w-full>div>.row>div]:absolute [&>div.w-full>div>.row>div]:h-auto [&>div.w-full>div>.row>div]:bottom-0
   lgs:[&>div.w-full>div>.row>div]:relative lgs:[&>div.w-full>div>.row>div]:h-full 
 lgs:[&>div.w-full>div>.row>div]:py-12 [&>div.w-full>div]:pl-[38px]  [&>div.w-full>div>.row>div]:py-4"
      >
        {props?.image && (
          <InnerBannerFull
            imageSrc={currentImage}
            imageAlt={props?.imagealt || "Community Action Fund"}
            className="custom-container-class"
            contentClass="gap-4 !px-3 p-6 md:p-12"
            imageClass="h-[158px] md:h-[270px] lg:h-[350px]"
          >
            <Text
              as="h1"
              className="font-sans text-xl xs:text-3xl md:text-5xl font-bold text-brandWhite  max-w-full 2lg:max-w-[350px]"
            >
              {props?.title}
            </Text>
          </InnerBannerFull>
        )}
      </Box>
    </Box>
  );
};
export default CommunityActionFund;
