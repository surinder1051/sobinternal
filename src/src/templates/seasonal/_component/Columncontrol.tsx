"use client";

import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import { Box, Button, Text } from "@dxp-feed/ui";
import React from "react";

const Columncontrol: React.FC<any> = ({ props }) => {
  return (
    <SiteContainer>
      <Box as="div" className="grid md:grid-cols-2 grid-cols-1 gap-6">
        <Box as="div" className="col-span-1 flex flex-col gap-6">
          <ImageWrapper
            src={AemHost + props?.[":items"]?.["column-1"]?.[":items"]?.["bscards"]?.image}
            height={500}
            width={720}
            alt="Banner"
          ></ImageWrapper>
          <Box as="div" className="flex flex-col gap-2">
            <Text as="h3" className="text-brandBlack font-extrabold text-2xl">
              {props?.[":items"]?.["column-1"]?.[":items"]?.["bscards"]?.heading}
            </Text>
            <Text
              as="p"
              className="text-brandBlack font-normal text-body"
              dangerouslySetInnerHTML={{ __html: props?.[":items"]?.["column-1"]?.[":items"]?.["bscards"]?.description }}
            ></Text>
          </Box>
          <Button
            variant="primary"
            className="max-w-max font-normal text-[14px]"
            aria-label={props?.[":items"]?.["column-1"]?.[":items"]?.["bscards"]?.ctaList?.[0]?.ariaLabel}
          >
            {props?.[":items"]?.["column-1"]?.[":items"]?.["bscards"]?.ctaList?.[0]?.linkTitle}
          </Button>
        </Box>

        <Box as="div" className="col-span-1 flex flex-col gap-6">
          <ImageWrapper src="/grilled-mashroom.jpg" height={500} width={720} alt="Banner"></ImageWrapper>
          <Box as="div" className="flex flex-col gap-2">
            <Text as="h3" className="text-brandBlack font-extrabold text-2xl">
            {props?.[":items"]?.["column-2"]?.[":items"]?.["bscards_copy"]?.heading}
            </Text>
            <Text as="p" className="text-brandBlack font-normal text-body" dangerouslySetInnerHTML={{ __html: props?.[":items"]?.["column-2"]?.[":items"]?.["bscards_copy"]?.description }}>
            </Text>
          </Box>
          <Button variant="primary" className="max-w-max font-normal text-[14px]" aria-label={props?.[":items"]?.["column-2"]?.[":items"]?.["bscards_copy"]?.ctaList?.[0]?.ariaLabel}>
            {props?.[":items"]?.["column-2"]?.[":items"]?.["bscards_copy"]?.ctaList?.[0]?.linkTitle}
          </Button>
        </Box>
      </Box>
    </SiteContainer>
  );
};

export default Columncontrol;
