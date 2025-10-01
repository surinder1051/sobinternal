"use client";
import { AemHost } from "@/utils/constant";
import { Box, InnerBannerBox, Text } from "@dxp-feed/ui";
import Link from "@/components/Link";
import React from "react";

const BannerBottom: React.FC<any> = ({ props }) => {
  return (
    <Box className="flex flex-col lg:mt-12 mt-6 lg:mb-6 mb-0">
      <InnerBannerBox
        imageUrl={AemHost + props?.image}
        altText={props?.imagealt}
        bgColor="green"
        className="max-w-[100%]"
        contentClassName="md:w-full !p-6 md:!p-8 lg:!p-[60px] bg-brandSecondary"
        imgClassName="md:w-full md:min-h-[240px] lg:order-0 lg:w-[50%]"
      >
        <Box as="div" className="flex flex-col gap-4">
          <Text
            as="h2"
            className="text-brandWhite text-2xl md:text-3xl font-sans font-extrabold lg:max-w-[350px]"
          >
            {props?.title}
          </Text>
          <Box
            as="div"
            className="flex flex-col 2xs:flex-row items-center gap-4"
          >
            <Text className="font-normal text-[14px] text-brandWhite">
              {props?.description}
            </Text>
          </Box>
          <Link
            href={props?.link}
            className="font-body !text-base  w-full 2xs:w-auto max-w-max text-brandWhite flex gap-2 mt-2"
          >
            <Text as="span" className="font-bold">
              {props?.linktitle}
            </Text>
            <Text as="span" className="icon icon-right-arrow"></Text>
          </Link>
        </Box>
      </InnerBannerBox>
    </Box>
  );
};

export default BannerBottom;
