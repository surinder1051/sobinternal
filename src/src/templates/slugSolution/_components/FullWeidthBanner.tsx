"use client";
import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";
import { convertColor, RenderHTML } from "@/helpers/ServerFuncytions";
import { InnerBannerFull } from "@dxp-feed/ui";

export default function FullWeidthBanner({ props }: any) {
  const currentImage = ResponsiveImage({
    mobileImage: props?.mobileimage,
    tabletImage: props?.tabletimage,
    src: props?.image,
    imagePath: props?.image,
  });
  let colorCode = "";
  if (typeof props?.themeBgColor !== "undefined") {
    colorCode = convertColor(props?.themeBgColor);
  }
  let textColor = "";
  if (typeof props?.textColor !== "undefined") {
    textColor = convertColor(props?.textColor);
  }

  return (
    <Box as="div" className="pb-3 lg:pb-6 max-w-[1920px] mx-auto">
      {currentImage && (
        <InnerBannerFull
          imageSrc={currentImage}
          altText={props?.imagealt}
          color="green"
          className="custom-container-class bg-brandSecondary"
          contentClass="lg:w-[37%] gap-[10px] md:gap-4  p-4 sm:px-3 pt-6 py-6 sm:py-12 mb-2 lg:py-4"
          imageClass="h-[158px] md:h-[270px] lg:h-[350px]"
        >
          <Text
            as={props?.bannerwidth === "fullBanner" ? "h1" : "h2"}
            className="font-sans text-3xl md:text-5xl lg:text-4xl xl:text-5xl  max-w-[440px] sm:max-w-full lg:max-w-[490px]"
            style={{ color: textColor }}
          >
            {props?.title}
          </Text>
          <Text as="p" className="text-base" style={{ color: textColor }}>
            {RenderHTML(props?.description)}
          </Text>
        </InnerBannerFull>
      )}
    </Box>
  );
}
