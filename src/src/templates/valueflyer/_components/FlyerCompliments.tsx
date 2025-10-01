"use client"
import React from "react";
import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";

const FlyerCompliments = ({ props }: any) => {
  const currentImage = ResponsiveImage({mobileImage: props?.mobileImage,
    tabletImage:props?.tabletImage,
    src: props?.src,
    imagePath:props?.componentData?.image?.["repo:path"]});
  return (
    <Box as="div">
      <SiteContainer className="md:mt-0 mt-6">
    
        <Box as="div">
          <ImageWrapper
              src={currentImage}
              height={250}
              width={1440}
              alt={props?.alt}
            />
             
        </Box>
     
      </SiteContainer>
    </Box>
  );
};

export default FlyerCompliments;