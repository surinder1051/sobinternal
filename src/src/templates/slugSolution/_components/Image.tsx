"use client"
import ImageWrapper from "@/components/ImageWrapper";
import { Box } from "@dxp-feed/ui/Box";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";
const Image = ({ props }: any) => {
  const currentImage = ResponsiveImage({
    mobileImage: props?.mobileImage,
    tabletImage: props?.tabletImage,
    src: props?.src,
    imagePath: props?.componentData?.image?.["repo:path"],
  });

  return (
    <Box as="div" className="mx-auto max-w-[1920px]  pb-3 lg:pb-6">
      <ImageWrapper
        src={currentImage}
        height={350}
        width={1950}
        className="m-auto"
        alt={props?.alt ?? "Banner"}
      />
    </Box>
  );
};

export default Image;
