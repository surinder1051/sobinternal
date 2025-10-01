"use client";
import React from "react";
import "@/styles/emblaShopSlider.css";
import "@/styles/emblaArticleSlider.css";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import banners from "@/utils/bannerData";
import EmblaSlider from "@/components/EmblaSlider";
import AnimatedQuantityButton from "@/components/QuantityButton";
import FavoriteButton from "@/components/FavoriteButton";
import Link from "@/components/Link";
import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";

export default function SeasonalProductListing() {
  // Directly calling the hook in the component body (not inside a callback)
  return (
    <>
      <SiteContainer>
        {/* <Box as="div" className="adSlot flex items-center justify-center">
          <ImageWrapper src="/adBanner-728_90.png" height={90} width={720} alt="Ad Banner" />
        </Box> */}
      </SiteContainer>
      <Box as="div">
        <SiteContainer className="w-full mx-auto !pl-6 !pr-0 md:!pl-12 lgs:!px-[48px]">
          <Box as="div" className="flex flex-col lg:gap-8 gap-6 lg:mt-12 mt-6">
            <Box as="div" className="flex flex-row items-center justify-between">
              <Text as="h3" className="text-brandBlack text-md 2xs:text-2xl xs:text-3xl font-sans leading-normal common-sec-title">
                More inspiration
              </Text>
              <Box as="div" className="recipes-view-all-btn">
                <Link href="#" className="text-brandSecondary min-w-[90px] text-body font-bold leading-normal text-center py-2.5 px-3 flex items-center justify-center">
                  View All
                </Link>
              </Box>
            </Box>
            <EmblaSlider
              align="center"
              options={{ loop: false, align: "start", dragFree: true }}
              slidesPerView={{ base: 4, sm: 2, md: 2, lg: 3, xl: 4, xxl: 5 }}
              slidesToScroll={{ base: 6, sm: 2, md: 4, lg: 4, xl: 5, xxl: 6 }}
              showControls={true}
              thumbnails={false}
              className="embla_ShopSlider embla_ArticleSlider"
            >
              {banners.shopBannerData?.map((shopData: any, index: number) => (
                <Box as="div" className="shopproduct px-[0px] mb-[8px] lg:mb-[10px]" key={shopData.alt + index}>
                  <Box as="div" className="card offersinner mb-[0px] w-full rounded-[12px] bg-brandWhite ">
                    <Box as="div" className="offerstop bg-[#000] flex flex-row items-center justify-center gap-[8px] rounded-t-[12px] min-h-[32px]">
                      <Text
                        as="span"
                        className="bg-yellow150 text-brandBlack inline-flex font-semibold text-body px-[8px] rounded-tl-[5px] rounded-br-[5px] h-[20px]"
                      >
                        BUY 1 GET 1
                      </Text>
                      <Text as="span" className="count text-brandWhite font-bold text-[14px]">
                        FREE
                      </Text>
                    </Box>
                    <Box as="div" className="imagemid items-center justify-center p-[16px] relative">
                      <Box as="div" className="absolute top-2 left-2">
                        <Text as="p" className="font-normal text-[12px] text-grey700">
                          Offer Expires
                          <Text as="span" className="font-bold text-[12px] text-grey700 ml-1">
                            Dec 20
                          </Text>
                        </Text>
                      </Box>
                      <ImageWrapper src={shopData.src} width={188} height={128} className="mx-auto relative top-2" alt={shopData.alt} />
                      <Box as="div" className="right absolute right-[10px] top-[15px] h-full items-end justify-between flex flex-col">
                        <FavoriteButton />
                        <AnimatedQuantityButton className="text-right" />
                      </Box>
                    </Box>
                    <Box as="div" className="bottom p-[16px] mt-[6px]">
                      <Text as="h4" className="text-[#9C42FF] text-[16px] font-bold">
                        3 For
                        <Text as="span" className="text-brandBlack">
                          <Text className="text-base"> {shopData.sale_price}</Text>
                        </Text>
                      </Text>
                      <Text as="p" className="text-[12px] font-normal text-brandBlack pt-[4px] pb-[8px]">
                        {shopData.weight}
                      </Text>
                      <Text as="p" className="text-[12px] text-brandBlack py-[0px] font-bold">
                        {shopData.title}
                      </Text>
                      <Text as="p" className="text-[14px] font-normal text-brandBlack pt-[4px] pb-[0px]">
                        {shopData.description}
                      </Text>
                    </Box>
                  </Box>
                </Box>
              ))}
            </EmblaSlider>
          </Box>
        </SiteContainer>
      </Box>
    </>
  );
}
