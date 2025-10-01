"use client";
import React from "react";
import "@/styles/emblaShopSlider.css";
import "@/styles/emblaArticleSlider.css";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import Link from "@/components/Link";
import { InnerBannerBox } from "@dxp-feed/ui/InnerBannerBox";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";
import { SiteContainer } from "@/components/Container";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const BelowBanner = ({ props }: any) => {
  const bannerData = props;
  const currentImage = ResponsiveImage({
    mobileImage: bannerData?.mobileimage,
    tabletImage: bannerData?.tabletimage,
    src: bannerData?.image,
    imagePath: bannerData?.image,
  });
  return (
    <SiteContainer>
      <Box
        className={`flex flex-col [&>div]:mb-[10px] md:[&>div]:mb-[26px] lgs:[&>div]:mb-0 lgs:[&>div>div>div]:mb-12  [&>div]:w-full [&>div]:lg:m-0  [&>div]:lg:max-w-full
              ${props?.layout === "leftimage" ? "flex-row" : "[&>div>div>div]:flex-row-reverse [&>div>div>div]:lg:flex-nowrap [&>div>div>div]:flex-wrap"}`}
      >
        {currentImage && (
          <InnerBannerBox
            imageUrl={currentImage}
            altText={props?.imagealt}
            bgColor="green"
            className="max-w-[100%]"
            contentClassName="md:w-full bg-[#D44325] !p-6 md:!p-6 lg:!px-[60px] lg:w-[42%]"
            imgClassName="md:w-full md:min-h-[325px] xs:min-h-[240px] min-h-auto  lg:order-0 lg:w-[66%]"
          >
            <Box as="div" className="flex flex-col gap-4">
              <Text
                as="h3"
                className="text-brandWhite text-3xl font-sans font-extrabold lg:text-5xl lg:max-w-[98%]"
              >
                {props?.title}
              </Text>
              <Box
                as="div"
                className="flex flex-col 2xs:flex-row items-center gap-4"
              >
                <Text
                  as="p"
                  className="font-normal text-base text-brandWhite"
                >{RenderHTML( props?.description )}</Text>
              </Box>

              {props?.linktitle && (
                <Link
                  href={props?.link || "#"}
                  aria-label={props?.linktitle}
                  className="font-body !text-base w-full 2xs:w-auto max-w-max text-brandWhite flex gap-2 mt-2"
                >
                  <Text as="span" className="font-bold">
                    {props?.linktitle}
                  </Text>
                  <Text as="span" className="icon icon-right-arrow"></Text>
                </Link>
              )}
            </Box>
          </InnerBannerBox>
        )}
      </Box>
    </SiteContainer>
  );
};
export default BelowBanner;
