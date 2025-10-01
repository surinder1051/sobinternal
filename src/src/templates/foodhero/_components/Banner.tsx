"use client";
import React from "react";
import { Text } from "@dxp-feed/ui/Text";
import { InnerBannerFull } from "@dxp-feed/ui/InnerBannerFull";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";

const Banner = ({ props }: any) => {
  const bannerData = props;

  const currentImage = ResponsiveImage({
    mobileImage: bannerData?.mobileimage,
    tabletImage: bannerData?.tabletimage,
    src: bannerData?.image,
    imagePath: bannerData?.image,
  });
  return (
    <>
      {currentImage && (
        <InnerBannerFull
          imageSrc={currentImage}
          imageAlt={"foodhero-banner"}
          color="green"
          className="custom-container-class"
          contentClass="lg:w-[37%] gap-4 px-3 sm:px-3 pt-6 py-6 sm:py-12 lg:py-4"
          imageClass="xl:h-[350px] 2md:h-[300px] ml-auto w-full lg:w-[65%] 2lg:w-[55%] lg:mt-0 mt-12 2md:[&>img]:object-cover [&>img]:object-contain [&>img]:w-full [&>img]:mx-auto"
        >
          <Text
            as="h1"
            className="font-sans text-3xl md:text-4xl lg:text-5xl font-bold text-brandWhite"
          >
            {props?.title}
          </Text>
        </InnerBannerFull>
      )}
    </>
  );
};
export default Banner;
