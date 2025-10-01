"use client";
import React from "react";
import ImageWrapper from "@/components/ImageWrapper";
import { Box } from "@dxp-feed/ui/Box";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";

const ImageComponet = ({ props }: any) => {
  const bannerImage = props;
  
  const currentImage = ResponsiveImage({mobileImage: bannerImage?.mobileImage,
    tabletImage: bannerImage?.tabletImage,
    src: bannerImage?.src,
    imagePath:bannerImage?.componentData?.image?.["repo:path"]});
  return (
    <Box
      as="div"
      className=" min-[1921px]:w-[1536px]  min-[1921px]:px-12 mx-auto"
    >
      {currentImage && (
        <ImageWrapper
          src={currentImage}
          height={350}
          width={1920}
          alt={bannerImage?.alt}
        />
      )}
    </Box>
  );
};
export default ImageComponet;
