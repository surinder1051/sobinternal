"use client";
import React from "react";
import "@/styles/emblaShopSlider.css";
import "@/styles/emblaArticleSlider.css";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { SiteContainer } from "@/components/Container";

interface HeadingProductProps {
  className?: string;
  props?: any;
}
export default function HeadingProduct({
  className,
  ...props
}: HeadingProductProps) {
  return (
    <>
      {props?.props?.heading && (
        <Box as="div" className={className}>
          <SiteContainer className="w-full mx-auto !pl-6 !pr-0 2md:!pl-12 2md:!px-[48px] lg:pt-12 pt-6">
            <Box as="div" className="flex flex-col">
              <Box
                as="div"
                className="flex flex-row items-center justify-between"
              >
                <Text
                  as="h2"
                  className="text-brandBlack text-2xl 2md:text-3xl lg:mb-6 mb-3 font-sans leading-normal common-sec-title"
                >
                  {props?.props?.heading}
                </Text>
              </Box>
            </Box>
          </SiteContainer>
        </Box>
      )}
    </>
  );
}
