"use client";

import ImageWrapper from "@/components/ImageWrapper";
import { Box } from "@dxp-feed/ui/Box";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";

const HeroBannerVerfied = (props: any) => {
  const bannerImage = props?.props;

  const currentImage = ResponsiveImage({
    mobileImage: bannerImage?.mobileImage,
    tabletImage: bannerImage?.tabletImage,
    src: bannerImage?.src,
    imagePath: bannerImage?.componentData?.image?.["repo:path"],
  });
  return (
    <Box as="div" className="mx-auto max-w-[1920px] ">
      {bannerImage?.src && (
        <ImageWrapper
          src={currentImage}
          height={350}
          width={1920}
          className="max-h-[350px] object-cover w-full h-auto"
          alt={bannerImage?.alt}
        />
      )}
    </Box>
  );
};

export default HeroBannerVerfied;
