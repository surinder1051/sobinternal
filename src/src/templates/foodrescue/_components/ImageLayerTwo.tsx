"use client";
import ImageWrapper from "@/components/ImageWrapper";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";
export default function ImageLayerTwo({ props }: any) {
  const bannerImage = props;
  const currentImage = ResponsiveImage({mobileImage: bannerImage?.mobileImage,
    tabletImage:bannerImage?.tabletImage,
    src: bannerImage?.src,
    imagePath:bannerImage?.componentData?.image?.["repo:path"]});
  return (
    <Box
      as="div"
      className="food-rescue-generations bg-brandPrimary flex flex-col justify-center items-center lg:mb-6"
    >
    
       {currentImage && (
        <ImageWrapper
          src={currentImage}
          height={74}
          width={1920}
          alt={bannerImage?.alt}
        />
      )}
    </Box>
  );
}
