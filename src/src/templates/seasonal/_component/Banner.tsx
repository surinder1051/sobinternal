"use client";
import { AemHost } from "@/utils/constant";
import { Button, InnerBannerFull, Text } from "@dxp-feed/ui";
import React from "react";

const Banner: React.FC<any> = ({ props }) => {
  return (
    <InnerBannerFull
      imageSrc={AemHost + props?.image}
    imageAlt={props?.imagealt}
    color="green"
    className="custom-container-class"
    contentClass="gap-4 px-3 pt-6 py-12 lg:py-4"
    imageClass="h-[158px] md:h-[270px] lg:h-[350px]"
  >
      <Text
        as="h2"
        className="font-sans text-3xl md:text-5xl lg:text-4xl font-bold text-brandWhite"
      >
      {props?.title}
    </Text>
    <Text as="p" className="text-base text-brandWhite">
      {props?.description}
    </Text>
      <Button
        aria-label={props?.linktitle}
        variant="outline"
        className="max-w-max font-normal text-body &:hover![border-2] !border-brandWhite"
      >
      {props?.linktitle}
    </Button>
  </InnerBannerFull>
  );
};

export default Banner;
