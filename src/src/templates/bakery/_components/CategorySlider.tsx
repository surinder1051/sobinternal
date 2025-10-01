"use client";
import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import EmblaSlider from "@/components/EmblaSlider";
import "@/styles/emblaCategorySlider.css";
import ImageWrapper from "@/components/ImageWrapper";
import { SiteContainer } from "@/components/Container";
import { AemHost } from "@/utils/constant";

export default function EmblaCategorySlider({ props }: any) {
  return (
    <Box
      as="div"
      className="bg-[--grey100] py-6 lgs:py-12 lgs:pt-12 lgs:pb-[40px] w-full max-w-[1920px] mx-auto"
    >
      <SiteContainer>
        <Box as="div" className="categorySliderEmbla">
          <EmblaSlider
            align="center"
            options={{ loop: true, align: "start", dragFree: true }}
            slidesPerView={{ base: 3, sm: 4, md: 7, lg: 7, xl: 8, xxl: 8 }}
            slidesToScroll={{ base: 3, sm: 4, md: 7, lg: 7, xl: 2, xxl: 2 }}
            showControls={true}
            thumbnails={false}
            className="embla_CategorySlider [&>div>div>div]:!mb-0"
          >
            {Array?.isArray(props?.categorieslist) &&
              props?.categorieslist.map((cateData: any, index: number) => (
                <Box
                  as="div"
                  className="mb-[8px] lg:mb-[6px] mt-[4px]"
                  key={cateData.label + index}
                >
                  <Box className="flex flex-col items-center justify-center gap-[8px] cursor-pointer">
                    {cateData.image && (
                      <ImageWrapper
                        src={AemHost + cateData.image}
                        width={96}
                        height={96}
                        className="mobImageCat"
                        alt={cateData.imagealt ?? ""}
                      />
                    )}
                    <Text
                      as="p"
                      className="text-neutral800 3xs:text-base text-sm font-bold max-w-[120px] w-full mx-auto text-center"
                    >
                      {cateData.label}
                    </Text>
                  </Box>
                </Box>
              ))}
          </EmblaSlider>
        </Box>
      </SiteContainer>
    </Box>
  );
}
