"use client";
import { Box } from "@dxp-feed/ui/Box";
import banners from "@/utils/bannerData";
import useWindowSize from "@/utils/hooks/useWindowSize";
import EmblaSlider from "@/components/EmblaSlider";
import React, { useState, useEffect } from "react";
import { addDataLayer } from "@/helpers/dataLayer";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import { getUTMParameter } from "@/helpers/getUTMParameters";
import "@/styles/emblaMainSlider.css";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "@/components/Link";
import AdSlot from "@/helpers/gpt";
import { adsScript } from "@/utils/adsTempConstant";

interface emblaSlider {
  carouselData: any;
}

export default function EmblaMainSlider({ carouselData }: emblaSlider) {
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
  const { width } = useWindowSize();
  const [isClient, setIsClient] = useState(false);
  const [imageLoading, setImageLoading] = useState(true); // state to track image loading
  const bannerWidth = "100vw";

  const getImageUrl = (item: any) => {
    if (width <= 767) {
      return `${process.env.NEXT_PUBLIC_AEM_PATH_URL}${item?.mobileImage}`;
    } else if (width <= 1199) {
      return `${process.env.NEXT_PUBLIC_AEM_PATH_URL}${item?.tabletImage}`;
    } else {
      return `${process.env.NEXT_PUBLIC_AEM_PATH_URL}${item?.image}`;
    }
  };

  let bannerData;
  if (width <= 767) {
    bannerData = banners.fullWidthMobileBannerData;
  } else if (width <= 1199) {
    bannerData = banners.fullWidthIpadBannerData;
  } else {
    bannerData = banners.fullWidthBannerData;
  }

  useEffect(() => {
    setIsClient(true);
  }, [bannerData]);

  const handleImageLoad = () => {
    setImageLoading(false); // set to false when image is fully loaded
  };

  if (!isClient) {
    return null;
  }
  return (
    <Box as="div">
      <EmblaSlider
        align="center"
        options={{ loop: true, align: "start", dragFree: false }}
        slidesPerView={{ base: 1 }}
        slidesToScroll={{ base: 1 }}
        showControls={imageLoading ? false : true}
        thumbnails={false}
        className="embla_mainSlider"
        carouselData={carouselData}
        bannerKey={true}
      >
        {carouselData?.map((item: any, index: number) =>
          item?.gamId ? (
            <AdSlot
              className="relative w-full flex flex-row single-img"
              id={item?.gamId}
              key={item.alt + index}
              Fallback={
                <Box
                  as="div"
                  key={item.alt + index}
                  onClick={() => {
                    addDataLayer({
                      event: "banner_click",
                      click_text: item?.imagealt ? item?.imagealt : "default",
                      click_url: `${index + 1}`,
                      page_title: document.title,
                    });
                    sendSalesforceInteraction({
                      name: "homepage_clicks",
                      banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
                      clickUrl: `${process.env.NEXT_PUBLIC_BASE_URL}${item.carousellink}`,
                      clickText: item?.imagealt ? item?.imagealt : "default",
                      isAnonymous: Uid ? 0 : 1,
                      gigyaUid: Uid,
                      section: "banner",
                      utmSource: getUTMParameter("utm_source"),
                      utmMedium: getUTMParameter("utm_medium"),
                      utmCampaign: getUTMParameter("utm_campaign"),
                    });
                  }}
                >
                  <Link
                    href={item?.carousellink ? item?.carousellink : "#"}
                    className="w-full"
                    target={item?.carouseltarget ?? "_self"}
                  >
                    <ImageWrapper
                      src={getImageUrl(item)}
                      alt={`${item?.imagealt}`}
                      width="0"
                      height="0"
                      sizes={bannerWidth}
                      className="w-full min-h-auto"
                      priority
                      onLoad={handleImageLoad} // set the loader off when the image is loaded
                    />
                  </Link>
                </Box>
              }
            />
          ) : (
            <Box
              as="div"
              className="relative w-full flex flex-row single-img "
              key={item.alt + index}
              onClick={() => {
                addDataLayer({
                  event: "banner_click",
                  click_text: item?.imagealt ? item?.imagealt : "default",
                  click_url: `${index + 1}`,
                  page_title: document.title,
                });
                sendSalesforceInteraction({
                  name: "homepage_clicks",
                  banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
                  clickUrl: `${process.env.NEXT_PUBLIC_BASE_URL}${item.carousellink}`,
                  clickText: item?.imagealt ? item?.imagealt : "default",
                  isAnonymous: Uid ? 0 : 1,
                  gigyaUid: Uid,
                  section: "banner",
                  utmSource: getUTMParameter("utm_source"),
                  utmMedium: getUTMParameter("utm_medium"),
                  utmCampaign: getUTMParameter("utm_campaign"),
                });
              }}
            >
              <Link
                href={item?.carousellink ? item?.carousellink : "#"}
                className="w-full"
                target={item?.carouseltarget ?? "_self"}
              >
                <ImageWrapper
                  src={getImageUrl(item)}
                  alt={`${item?.imagealt}`}
                  width="0"
                  height="0"
                  sizes={bannerWidth}
                  className="w-full min-h-auto"
                  priority
                  onLoad={handleImageLoad} // set the loader off when the image is loaded
                />
              </Link>
            </Box>
          )
        )}
      </EmblaSlider>
    </Box>
  );
}
