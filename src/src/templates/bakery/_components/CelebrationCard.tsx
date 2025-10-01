import React from "react";
import "@/styles/emblaShopSlider.css";
import "@/styles/emblaArticleSlider.css";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import Link from "@/components/Link";
import { InnerBannerBox } from "@dxp-feed/ui/InnerBannerBox";
import { SiteContainer } from "@/components/Container";
import { AemHost } from "@/utils/constant";
 
export default function CelebrationCard({ props }: any) {
  return (
    <SiteContainer className="w-full  pb-6 lgs:pb-6">
      <Box
        className={`flex flex-col flex-wrap   rounded-xl lg:rounded-3xl overflow-hidden lg:flex-nowrap xl:max-w-[1536px]  mx-auto [&>div>div>div]:mb-0 [&>div]:w-full [&>div]:lg:p-0  [&>div]:p-0
             ${props?.layout === "leftimage" ? "flex-row" : "[&>div>div>div]:flex-row-reverse [&>div>div>div]:flex-wrap xl:[&>div>div>div>div:first-child]:!min-h-[240px] [&>div>div>div>div:first-child]:!min-h-min [&>div>div>div]:lg:flex-nowrap"}`}
        style={
          props?.contentBgImage
            ? {
                backgroundImage: `url(${AemHost + props?.contentBgImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {
                backgroundColor: props?.themeBgColor,
              }
        }
      >
        <InnerBannerBox
          imageUrl={AemHost + props?.image}
          altText={props?.imagealt}
          className="max-w-[100%]"
          contentClassName="md:w-full !p-6 md:!p-8 lg:!p-[60px] lg:w-[50%] bg-transparent min-h-min"
          imgClassName="md:w-full md:!min-h-[350px] lg:order-0 lg:w-[50%]"
        >
          <Box as="div" className="flex flex-col  gap-1 sm:gap-2 md:gap-4 px-3">
            <Text
              as="h2"
              className="text-brandBlack  text-2xl md:text-3xl xl:text-4xl 2xl:text-5xl font-sans"
            >
              {props?.title}
            </Text>
            {props?.description && (
              <Box
                as="div"
                className="flex flex-col 2xs:flex-row items-center gap-4"
              >
                <Text className="font-normal  text-body lgs:text-base text-brandBlack">
                  {props?.description}
                </Text>
              </Box>
            )}
 
            {props?.linktitle && (
              <Link
                href={
                  props?.link?.includes(".pdf")
                    ? AemHost + props?.link
                    : (props?.link ?? "#")
                }
                target={props?.linktarget ?? "_blank"}
                className={`font-body !text-base w-full 2xs:w-auto max-w-max text-brandWhite flex gap-2  mt-3 sm:mt-0 ${props?.description && "mt-3 md:mt-2"}`}
              >
                <Text
                  as="span"
                  className="font-bold text-base text-brandSecondary"
                >
                  {props?.linktitle}
                </Text>
                <Text
                  as="span"
                  className="icon icon-right-arrow text-brandSecondary"
                ></Text>
              </Link>
            )}
          </Box>
        </InnerBannerBox>
      </Box>
    </SiteContainer>
  );
}