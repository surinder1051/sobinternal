"use client";
import ImageWrapper from "@/components/ImageWrapper";
import { Box } from "@dxp-feed/ui/Box";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";

const FullBannerImage = ({ props }: any) => {
  const currentImage = ResponsiveImage({
    mobileImage: props?.mobileImage,
    tabletImage: props?.tabletImage,
    src: props?.src,
    imagePath: props?.componentData?.image?.["repo:path"],
  });
  return (
    <>
      {props?.src && (
        <Box as="div" className="flex flex-col lgs:pb-12 pb-6">
          <ImageWrapper
            src={currentImage}
            height={350}
            width={1920}
            className="max-h-[350px] object-cover w-full h-auto"
            alt={props?.alt}
          />
        </Box>
      )}
    </>
  );
};

export default FullBannerImage;
