"use client";
import ImageWrapper from "@/components/ImageWrapper";
import { InnerBannerFull } from "@dxp-feed/ui/InnerBannerFull";
import { Box } from "@dxp-feed/ui/Box";
import { Button } from "@dxp-feed/ui/Button";
import React from "react";
import { AemHost, RecipeImage } from "@/utils/constant";
import Link from "@/components/Link";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";

const Banner = ({ props }: any) => {
  const data = props;
  const currentImage = ResponsiveImage({
    mobileImage: data?.mobileimage,
    tabletImage: data?.tabletimage,
    src: data?.image,
    imagePath: data?.image,
  });

  return (
    <Box
      as="div"
      className="flex flex-col [&>div.w-full]:flex [&>div.w-full>div]:flex-1
         [&>div.w-full>div>div>div]:w-[41%] md:&>div.w-full>div]:pl-[58px] lg:[&>div.w-full>div]:pl-[50px] 4xl:[&>div.w-full>div]:pl-[0px] md:[&>div.w-full>div]:pl-[58px] [&>div.w-full>div>.row>div]:w-full [&>div.w-full>div>.row>div]:absolute [&>div.w-full>div>.row>div]:h-auto [&>div.w-full>div>.row>div]:bottom-0lgs:[&>div.w-full>div>.row>div]:relative lgs:[&>div.w-full>div>.row>div]:h-full lgs:[&>div.w-full>div>.row>div]:py-12 [&>div.w-full>div]:pl-[38px] [&>div.w-full>div>.row>div]:py-6"
    >
      <InnerBannerFull
        imageSrc={currentImage}
        imageAlt={"rachelle bery"}
        className="custom-container-class !bg-orange250"
        contentClass="gap-4 px-3 py-6 md:py-12 md:pb-28 md:pb-12 items-center  lg:items-start lg:py-4"
        imageClass="h-[158px] md:h-[270px] lg:h-[350px]"
      >
        <ImageWrapper
          src={AemHost + props?.logoimage}
          height={193}
          width={256}
          alt={props?.logoimagealt ?? "rachelle bery"}
          className="w-auto lg:h-[192px] h-[127px]"
        />
        {props?.link && props?.linktitle && (
          <Box as="div">
            <Button
              variant="outline"
              className="max-w-max  font-normal text-body before:bg-orange250 &:hover![border-2] !border-brandWhite"
              aria-label={props?.linkAreaLabel}
              asChild
            >
              <Link
                href={data?.link ? RecipeImage + data?.link : "#"}
                target="_blank"
              >
                {props?.linktitle}
              </Link>
            </Button>
          </Box>
        )}
      </InnerBannerFull>
    </Box>
  );
};

export default Banner;
