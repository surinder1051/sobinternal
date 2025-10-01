"use client";
import { InnerBannerFull } from "@dxp-feed/ui/InnerBannerFull";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import { Text } from "@dxp-feed/ui/Text";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";
import ToastMessage from "@/templates/common/ToastMessage";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const Banner = ({ props }: any) => {
  const bannerData = props;
  const currentImage = ResponsiveImage({
    mobileImage: bannerData?.mobileimage,
    tabletImage: bannerData?.tabletimage,
    src: bannerData?.image,
    imagePath: bannerData?.image,
  });

  return (
    <Box as="div" className="flex flex-col mx-auto max-w-[1920px]">
      <ToastMessage />
      {props?.image && (
        <InnerBannerFull
          imageSrc={currentImage}
          imageAlt={props?.title}
          color="green"
          className="custom-container-class bg-brandSecondary"
          contentClass="[&>p]:text-base [&>p]:text-white gap-4 px-3 pt-6  py-4 md:py-12 lg:py-4"
          imageClass="h-[158px] md:h-[270px] lg:h-[350px]"
        >
          <Text
            as="h1"
            className="text-3xl md:text-5xl lg:text-3xl xl:text-5xl font-sans text-brandWhite  max-w-[300px] sm:max-w-[660px] lg:max-w-[490px]"
          >
            {RenderHTML(props?.title)}
          </Text>
          {props?.description && (
            <Text as="p" className="text-base text-brandWhite">
              {RenderHTML(props?.description)}
            </Text>
          )}
        </InnerBannerFull>
      )}
    </Box>
  );
};

export default Banner;
