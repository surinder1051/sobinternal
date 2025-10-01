"use client";
import ImageWrapper from "@/components/ImageWrapper";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { InnerBannerFull } from "@dxp-feed/ui/InnerBannerFull";
import React from "react";
import { AemHost } from "@/utils/constant";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";
import { usePathname } from "next/navigation";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const PageBanner = ({ props }: any) => {
  const currentImage = ResponsiveImage({
    mobileImage: props?.mobileimage,
    tabletImage: props?.tabletimage,
    src: props?.image,
    imagePath: props?.image,
  });
  const pathName = usePathname();
  const logoSizes: any = {
    compliments: {
      height: 88,
      width: 102,
    },
    panache: {
      height: 58,
      width: 159,
    },
  };
  return (
    <Box
      as="div"
      className="flex flex-col min-[1921px]:w-[1440px] min-[1921px]:mx-auto "
      style={{ backgroundColor: props?.themeBgColor }}
    >
      <InnerBannerFull
        imageSrc={currentImage}
        imageAlt={"BBQ Season"}
        color="transparent"
        className="custom-container-class"
        contentClass="gap-4 px-3 pt-6 pb-6 md:pt-12 2md:pb-12 pr-0 xl:pr-[122px] lg:pr-[60px] md:pb-12 lg:py-4 bg-tranparent"
        imageClass="h-[158px] md:h-[270px] lg:h-[350px]"
      >
        {props?.logoimage && (
          <ImageWrapper
            src={AemHost + props?.logoimage}
            height={logoSizes[pathName.slice(1)]?.height || 100}
            width={logoSizes[pathName.slice(1)]?.width || 100}
            alt={props?.imagealt}
          />
        )}
        <Text
          as="h1"
          className="font-sans text-3xl md:text-5xl lg:text-5xl font-bold text-brandWhite"
        >
          {props?.title}
        </Text>
        <Text
          as="p"
          className="text-base text-brandWhite"
        >{RenderHTML(props?.description)}</Text>
      </InnerBannerFull>
    </Box>
  );
};

export default PageBanner;
