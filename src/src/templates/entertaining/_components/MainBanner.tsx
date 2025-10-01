"use client";
import { Box, Button, InnerBannerFull, Text } from "@dxp-feed/ui";
import Link from "@/components/Link";
import React from "react";
import { entertainingDataLayer } from "@/helpers/dataLayer";

const MainBanner = ({props}:any) => {
  const Banner = props
  return (
    <InnerBannerFull
      imageSrc={`${process.env.NEXT_PUBLIC_AEM_PATH_URL}${Banner?.image}`}
      imageAlt={Banner?.title}
      color="green"
      className="custom-container-class"
      contentClass="gap-4 px-3 py-6 md:py-12 lg:py-4"
      imageClass="h-[158px] md:h-[270px] lg:h-[350px]"
    >
      <Box as="div" role="banner" className="max-w-[488px]">
        <Text
          as="h1"
          className="font-sans text-3xl md:text-5xl lg:text-6xl font-extraBold text-brandWhite mb-4"
        >
          {Banner?.title}
        </Text>
        <Text as="p" className="text-base text-brandWhite mb-6">
          {Banner?.description}
        </Text>
        <Box as="div" className="d-inline-block mt-2">
          <Button
            asChild
            variant="outline"
            className="font-normal !text-body py-[9.5px] px-6 w-auto"
            onClick={() => {
          
              entertainingDataLayer({
                event: "entertaining_clicks",
                click_text : Banner?.linktitle,
                click_url : Banner?.link,
                page_title : document?.title,
              })
              
            }}
          >
            <Link
              href={Banner?.link}
              target={Banner?.linktarget}
              aria-label={Banner?.linkAreaLabel}
              className="!py-[9.5px] !px-6 text-body border-brandWhite hover:border-brandWhite focus:border-brandWhite"
            >
              {Banner?.linktitle}
            </Link>
          </Button>
        </Box>
      </Box>
    </InnerBannerFull>
  );
};

export default MainBanner;
