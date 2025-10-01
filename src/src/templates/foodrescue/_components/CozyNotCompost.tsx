"use client";
import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import Link from "@/components/Link";
import { InnerBannerBox } from "@dxp-feed/ui/InnerBannerBox";
import { Button } from "@dxp-feed/ui/Button";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";
const CozyNotCompost: React.FC = ({ props }: any) => {
  const bannerData = props;

  const currentImage = ResponsiveImage({
    mobileImage: bannerData?.mobileimage,
    tabletImage: bannerData?.tabletimage,
    src: bannerData?.image,

    imagePath: bannerData?.image,
  });
  return (
    <SiteContainer>
      <Box className="flex flex-col lg:mb-6 mb-0 [&>div]:w-full">
        {currentImage && (
          <InnerBannerBox
            imageUrl={currentImage}
            altText={"Make it cozy not compost"}
            bgColor="green"
            className="max-w-[100%] custom-container-class "
            contentClassName="md:w-full !p-6 md:!p-8 lg:!p-[60px] bg-brandSecondary lg:w-[60%] 2xl:w-[70%]"
            imgClassName="md:w-full md:min-h-[325px] lg:order-0 2xl:w-[30%] lg:w-[40%] [&_img]:!relative 2xl:[&_img]:object-cover [&_img]:object-contain bg-[#cde9e2]"
          >
            <Box as="div" className="flex flex-col">
              <Text
                as="h2"
                className="text-brandWhite text-2xl md:text-xl font-sans mb-4 font-extrabold lg:w-full"
              >
                {props?.title}
              </Text>
              <Box as="div" className="flex flex-col 2xs:flex-row items-center">
                <Text className="font-normal sm:text-base text-body text-brandWhite mb-4 lg:mb-6">
                  {props?.description?.split(".")[0]}
                  <span className="inline lg:block">
                    {props?.description?.split(".")[1]}
                  </span>
                </Text>
              </Box>
              <Button
                variant="outline"
                asChild
                className="max-w-max font-normal text-body &:hover![border-2] !border-brandWhite py-[10px] px-6"
              >
                <Link
                  href={props?.link ?? "#"}
                  target={props?.target ?? "_blank"}
                  className="font-body !text-base w-full 2xs:w-auto max-w-max flex gap-2"
                >
                  {props?.linktitle}
                </Link>
              </Button>
            </Box>
          </InnerBannerBox>
        )}
      </Box>
    </SiteContainer>
  );
};
export default CozyNotCompost;
