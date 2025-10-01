"use client";
import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { InnerBannerBox } from "@dxp-feed/ui/InnerBannerBox";
import { SiteContainer } from "@/components/Container";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";
import Link from "next/link";
import { convertColor, RenderHTML } from "@/helpers/ServerFuncytions";
import FullWeidthBanner from "./FullWeidthBanner";
import ToastMessage from "@/templates/common/ToastMessage";

export default function Banner({ props }: any) {
  const currentImage = ResponsiveImage({
    mobileImage: props?.mobileimage,
    tabletImage: props?.tabletimage,
    src: props?.image,
    imagePath: props?.image,
  });
  let colorCode = "";
  if (typeof props?.themeBgColor !== "undefined") {
    colorCode = convertColor(props?.themeBgColor);
  }
  let textColor = "";
  if (typeof props?.textColor !== "undefined") {
    textColor = convertColor(props?.textColor);
  }

  const contentBgClass = props?.themeBgColor ? `bg-[${colorCode}]` : "";
  return (
    <>
      {props?.bannerwidth !== "fullBanner" ? (
        <SiteContainer className="w-full">
          <ToastMessage />
          <Box
            className={`flex rounded-xl flex-col flex-wrap lg:flex-nowrap xl:max-w-[1536px] max-w-[calc(100%-20px)] mx-auto [&>div>div>div]:mb-0 [&>div]:w-full [&>div]:lg:p-0  [&>div]:p-0 
             ${props?.layout === "leftimage" ? "flex-row" : "[&>div>div>div]:flex-row-reverse [&>div>div>div]:flex-wrap  [&>div>div>div>div:first-child]:!min-h-min   xl:[&>div>div>div>div:first-child]:!min-h-[240px]   [&>div>div>div]:lg:flex-nowrap"}`}
          >
            <InnerBannerBox
              imageUrl={currentImage}
              altText={props?.imagealt}
              className="max-w-[100%]"
              contentClassName={`md:w-full !p-6 md:!p-8 lg:!p-[60px] lg:w-[50%] min-h-min ${contentBgClass}`}
              imgClassName="md:w-full md:!min-h-[350px] lg:order-0 lg:w-[50%]"
            >
              <Box as="div" className="flex flex-col gap-2 md:gap-4">
                <Text
                  as="h2"
                  className={`text-xl 3xs:text-2xl md:text-3xl font-sans`}
                  style={{ color: textColor }}
                >
                  {RenderHTML(props?.title)}
                </Text>
                {props?.description && (
                  <Box
                    as="div"
                    className="flex flex-col 2xs:flex-row items-center gap-4"
                  >
                    <Text
                      as="p"
                      className="font-normal  text-body [&>a]:text-brandSecondary [&>a]:underline [&>a:hover]:no-underline"
                      style={{ color: textColor }}
                    >
                      {RenderHTML(props?.description)}
                    </Text>
                  </Box>
                )}
                {props?.linktitle && (
                  <Link
                    href={props?.link ?? "#"}
                    target={props?.linktarget ?? "_blank"}
                    aria-label={props?.linkAreaLabel}
                    className={`font-body !text-base w-full 2xs:w-auto max-w-max flex gap-2 ${props?.description && "mt-3 md:mt-2"}`}
                  >
                    <Text
                      as="span"
                      className="font-bold text-base"
                      style={{ color: textColor }}
                    >
                      {RenderHTML(props?.linktitle)}
                    </Text>
                    <Text
                      as="span"
                      className="icon icon-right-arrow"
                      style={{ color: textColor }}
                    ></Text>
                  </Link>
                )}
              </Box>
            </InnerBannerBox>
          </Box>
        </SiteContainer>
      ) : (
        <FullWeidthBanner props={props} />
      )}
    </>
  );
}
