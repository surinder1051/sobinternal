"use client";
import ImageWrapper from "@/components/ImageWrapper";
import { Box } from "@dxp-feed/ui/Box";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";

const ImageValueFlyer = (props: any) => {
  const data = props?.props;

  const currentImage = ResponsiveImage({
    mobileImage: data?.mobileImage,
    tabletImage: data?.tabletImage,
    src: data?.src,
    imagePath: data?.componentData?.image?.["repo:path"],
  });
  return (
    <Box as="div" className="mx-auto max-w-[1920px]">
      <ImageWrapper
        src={currentImage}
        height={350}
        width={1920}
        className="max-h-[350px] object-cover w-full h-auto"
        alt="Flyer Banner"
      />
    </Box>
  );
};
export default ImageValueFlyer;
