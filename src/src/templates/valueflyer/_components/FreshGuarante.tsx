"use client"
import React from "react";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";
const FreshGuarante = (props: any) => {
  const data = props?.props;
  const currentImage = ResponsiveImage({mobileImage: data?.mobileImage,
    tabletImage:data?.tabletImage,
    src: data?.src,
    imagePath:data?.componentData?.image?.["repo:path"]});
  return (
    <Box as="div" className="mt-6 lgs:mt-8">
      <SiteContainer>
        <Box
          as="div"
          className="flex justify-center  items-center  gap-6 lgs:gap-8 flex-col"
        >
          <Box as="div" className="flex justify-center">
            <ImageWrapper
              src={currentImage}
              height={250}
              width={1440}
              className="hidden lg:block"
              alt="Fresh Banner"
            />
            <ImageWrapper
              src="/value-flyer/fresh-banner-mobile.jpg"
              height={250}
              width={1440}
              className="block lg:hidden"
              alt="Fresh Banner"
            />
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default FreshGuarante;
