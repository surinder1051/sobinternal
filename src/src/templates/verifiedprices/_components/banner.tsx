"use client";
import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import Link from "@/components/Link";
import { InnerBannerBox } from "@dxp-feed/ui/InnerBannerBox";
import { SiteContainer } from "@/components/Container";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";

export default function Pricing(props: any) {
  const PriceData = props?.props;
  const currentImage = ResponsiveImage({
    mobileImage: PriceData?.mobileimage,
    tabletImage: PriceData?.tabletimage,
    src: PriceData?.image,
    imagePath: PriceData?.image,
  });

  return (
    <SiteContainer className="w-full">
      <Box className="flex flex-col lg:pb-12 pb-6 w-full">
        <Box className="w-full mt-6 lgs:mt-8 [&>div>div>div]:!mb-0">
          {PriceData?.image && (
            <InnerBannerBox
              imageUrl={currentImage}
              altText={PriceData.imagealt || "Pricing Image"}
              bgColor="green"
              className="max-w-[100%]"
              contentClassName="md:w-full !p-6 md:!p-8 lg:!p-[60px] lg:w-[50%] justify-start
            flex flex-col lg:flex-row items-start lg:items-center min-h-min"
              imgClassName="md:w-full lg:order-0 lg:w-[50%] [&_img]:!relative md:!min-h-min lg:!min-h-min !min-h-min"
            >
              <Box as="div" className="flex flex-col gap-1 md:gap-4 w-full">
                {PriceData?.title && (
                  <Text
                    as="h2"
                    className="text-brandWhite text-2xl md:text-3xl lgs:text-5xl font-sans lg:max-w-[350px] min-h-fit"
                  >
                    {PriceData.title}
                  </Text>
                )}
                {PriceData?.description && (
                  <Box
                    as="div"
                    className="flex flex-col 2xs:flex-row items-center gap-4"
                  >
                    <Text className="font-normal text-base text-brandWhite w-full md:max-w-[500px]">
                      {PriceData.description}
                    </Text>
                  </Box>
                )}
                {PriceData?.link && PriceData?.linktitle && (
                  <Link
                    href={PriceData.link || "#"}
                    aria-label={PriceData.linkAreaLabel}
                    className="font-body !text-base w-full 2xs:w-auto max-w-max text-brandWhite flex gap-2 mt-4 md:mt-2"
                  >
                    <Text as="span" className="font-bold text-base">
                      {PriceData.linktitle}
                    </Text>
                    <Text as="span" className="icon icon-right-arrow"></Text>
                  </Link>
                )}
              </Box>
            </InnerBannerBox>
          )}
        </Box>
      </Box>
    </SiteContainer>
  );
}
