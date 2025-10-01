"use client";
import { AemHost } from "@/utils/constant";
import { Box, InnerBanner } from "@dxp-feed/ui";
import React from "react";

const Bannerwithbackground: React.FC<any> = ({ props }) => {
  return (
    <Box
      as="div"
      className="flex flex-col [&>div.w-full]:flex [&>div.w-full>div]:flex-1
     [&>div.w-full>div>div>div]:w-[41%] md:&>div.w-full>div]:pl-[58px] lg:[&>div.w-full>div]:pl-[50px] 4xl:[&>div.w-full>div]:pl-[0px]
     md:[&>div.w-full>div]:pl-[58px] [&>div.w-full>div>.row>div]:w-full [&>div.w-full>div>.row>div]:absolute [&>div.w-full>div>.row>div]:h-auto [&>div.w-full>div>.row>div]:bottom-0
lgs:[&>div.w-full>div>.row>div]:w-[41%] lgs:[&>div.w-full>div>.row>div]:relative lgs:[&>div.w-full>div>.row>div]:h-full 
lgs:[&>div.w-full>div>.row>div]:py-12 [&>div.w-full>div]:pl-[38px]  [&>div.w-full>div>.row>div]:py-6"
    >
      <InnerBanner
        backgroundImage={AemHost+props?.bgimage}
        leftColumnContent={
          <Box as="div" className="flex flex-col gap-4">
            <h1 className="text-brandWhite xl:text-6xl md:text-4xl text-3xl font-extrabold">{props?.title}</h1>
            <p className="text-brandWhite text-base" dangerouslySetInnerHTML={{ __html: props?.description }}></p>
          </Box>
        }
        color="purple300"
        padding="LeftSideNone"
        width="small"
        borderRadius="right"
        withBefore="purple300"
        withAfter="green"
        className="!max-w-full !rounded-none h-full"
      />
    </Box>
  );
};

export default Bannerwithbackground;
