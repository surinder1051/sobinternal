"use client";

import useWindowSize from "@/utils/hooks/useWindowSize";
import SplideSlider from "@/components/SplideSlider";
import React, { useState } from "react";
import "@/styles/emblaMainSlider.css";
import { Box, Button, Text } from "@dxp-feed/ui";
import Link from "@/components/Link";
import {
  useEffect,
  useLayoutEffect,
  useRef,
} from "@/utils/hooks/reactUseCustomHooks";
import { addDataLayer } from "@/helpers/dataLayer";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import { getUTMParameter } from "@/helpers/getUTMParameters";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import AdSlot from "@/helpers/gpt";
import { sanitizeHtmlString } from "../storeDetail/DepartmentsToggle";
import Image from "next/image";

interface EmblaSliderProps {
  carouselData: any;
  carouselWrapperData: any;
}

export default function HeroSlider({
  carouselData,
  carouselWrapperData,
}: EmblaSliderProps) {
  const { width } = useWindowSize();
  const isClient = typeof window !== "undefined";
  const themeBgColor = carouselWrapperData?.themeBgColor;
  const textColor = carouselWrapperData?.textColor;
  const Sliderref = useRef<HTMLDivElement>(null);
  const [gamval, setGamval] = useState("")
  if (!isClient) return null;
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);

  const getImageUrl = (item: any) => {
    if (width <= 767) {
      return `${process.env.NEXT_PUBLIC_AEM_PATH_URL}${item?.mobileImage}`;
    } else if (width <= 1199) {
      return `${process.env.NEXT_PUBLIC_AEM_PATH_URL}${item?.tabletImage}`;
    } else {
      return `${process.env.NEXT_PUBLIC_AEM_PATH_URL}${item?.image}`;
    }
  };

  useLayoutEffect(() => {
    if (Sliderref.current) {
      const targetEle = Sliderref.current.querySelectorAll(
        ".custom-container-class"
      );
      targetEle.forEach((slide) => {
        const element = slide as HTMLElement;
        element.classList.remove("bg-brandSecondary");
        element.style.setProperty(
          "background-color",
          themeBgColor,
          "important"
        );
      });
    }
  }, [themeBgColor]);

  useEffect(() => {
    const track = document.querySelector(".splide__track");
    if (track) {
      track.removeAttribute("style");
      const observer = new MutationObserver((mutationsList) => {
        for (const mutation of mutationsList) {
          if (mutation.attributeName === "style") {
            track.removeAttribute("style");
          }
        }
      });
      observer.observe(track, { attributes: true, attributeFilter: ["style"] });
      return () => {
        observer.disconnect();
      };
    }
  }, []);

  return (
    <Box as="div" className="bannerWrapper min-h-[394px]">
      <Box as="div" role="banner">
        <SplideSlider
          options={{
            loop: true,
            align: "start",
            drag: true,
            autoplay: true,
            interval: 7000,
            // lazyLoad: "nearby",
          }}
          slidesPerView={{ base: 1 }}
          slidesToScroll={{ base: 1 }}
          showControls={true}
          className="embla_mainSlider"
          carouselData={carouselData}
          bannerKey={true}
          isShowArrow={false}
          isCenterArrow={true}
          CenterArrowClassName={`hidden lg:flex`}
          GamIdval={gamval}
        >
          {carouselData?.map((item: any, index: number) => {
            const isImageLeft = item?.imagePosition?.toLowerCase() === "left";
            const imageUrl = getImageUrl(item);
            const addSuccess = (i: string) => {
              setGamval(i)
            }

            return (
              <AdSlot
                key={`${index}w`}
                id={item?.gamId}
                onAdsSucees={addSuccess}
                Fallback={
                  <div
                    key={`${item?.imagealt || "slide"}-${index}`}
                    className={`custom-container-class  ${!isImageLeft ? "first-slide-style" : "second-slide-style"}`}
                    style={{ backgroundColor: item?.bgColorCode ?? themeBgColor }}
                  >
                    {carouselWrapperData.carouselType === "textType" ? (
                      <div className="flex flex-col-reverse lg:flex-row w-full h-full md:min-h-[250px] lg:min-h-[300px] 2lg:min-h-[350px]">
                        {/* Image Section */}
                        <div
                          className={` w-full lg:w-[60%] lg:absolute ${!isImageLeft ? "order-1 right-0" : "order-2 left-0"}`}
                        >
                          <Image
                            src={imageUrl}
                            alt={item?.imagealt || "banner"}
                            className={`object-cover w-full h-[150px] 2xs:h-[180px] sm:h-[260px] md:h-[270px]  lg:min-h-[300px] 2lg:min-h-[350px]`}
                            // loading={index === 0 ? "eager" : "lazy"}
                            width={864}
                            height={350}
                            priority
                            fetchPriority="high"
                          />
                        </div>

                        {/* Content Section */}
                        <div
                          className={`flex min-w-[270px] min-h-[270px] md:min-h-[270px] lg:min-h-[300px] 2lg:min-h-[350px] flex-col justify-center w-full md:py-[24px] md:pl-[48px] md:pr-[32px] lg:w-[40%] gap-2 px-6 py-6 z-[999] ${!isImageLeft
                            ? "lg:pl-[7%] 2lg:pl-[8%] 5xl:pl-[7%] 7xl:pl-[10%] lg:pr-4 2lg:pr-[48px] 5xl:pr-[64px] lg:py-4 2lg:py-6 8xl:pl-[240px]"
                            : "lg:ml-[60%] lg:pr-[8%] 5xl:pr-[7%] 7xl:pr-[10%] lg:pl-[32px] 2lg:pl-[48px] 5xl:pl-[64px] lg:py-[24px] 8xl:pr-[240px]"

                            }`}
                        >
                          {/* Subheading */}
                          <Text
                            as="p"
                            className={`text-sm w-full [&>a]:underline [&>a:hover]:no-underline overflow-hidden  ${!isImageLeft ? "" : "lg:text-right"}`}
                            style={{ color: item?.textColorCode ?? textColor }}
                          >
                            {item?.subheading}
                          </Text>

                          {/* Title */}
                          <Text
                            as="p"
                            className={`font-sans text-xl lg:mt-[-5px] lg:text-2xl xl:text-3xl 5xl:text-4xl font-bold overflow-hidden lg:mb-0 [&>a]:underline [&>a:hover]:no-underline leading-[30px] xl:leading-[42px] 5xl:leading-[54px] ${!isImageLeft ? "text-left" : "lg:text-right"}`}
                            style={{ color: item?.textColorCode ?? textColor }}
                          >
                            {item?.title}
                          </Text>

                          {/* Description */}
                          <Text
                            as="p"
                            className={`text-body w-full lg:mb-1 overflow-hidden [&>a]:underline [&>a:hover]:no-underline ${!isImageLeft ? "text-left" : "lg:text-right"}`}
                            style={{ color: item?.textColorCode ?? textColor }}
                            dangerouslySetInnerHTML={{
                              __html: sanitizeHtmlString(
                                item?.description || ""
                              ),
                            }}
                          />
                          {/* Disclaimer */}
                          {item?.disclaimerText && (
                            <Text
                              as="p"
                              className={`text-sm w-full [&>a]:underline [&>a:hover]:no-underline overflow-hidden ${!isImageLeft ? "" : "lg:text-right"}`}
                              style={{ color: item?.textColorCode ?? textColor }}
                              dangerouslySetInnerHTML={{
                                __html: sanitizeHtmlString(
                                  item?.disclaimerText
                                ),
                              }}
                            />
                          )}
                          {/* Buttons */}
                          <div
                            className={`d-inline-block mt-2 flex gap-2 4xs:gap-[12px] ${!isImageLeft ? "" : "lg:justify-end"}`}
                          >
                            {item?.linktitle && (
                              <Button
                                asChild
                                variant="outline"
                                className="font-normal py-[9.5px] px-6 w-auto"
                                onClick={() => {
                                  addDataLayer({
                                    event: "banner_click",
                                    click_text: item?.imagealt || "default",
                                    click_url: `${index + 1}`,
                                    page_title: document.title,
                                  });
                                  sendSalesforceInteraction({
                                    name: "homepage_clicks",
                                    banner:
                                      process.env
                                        .NEXT_PUBLIC_MERCHANT_IDENTIFIER,
                                    clickUrl: `${item?.link}`,
                                    clickText: item?.imagealt || "default",
                                    isAnonymous: Uid ? 0 : 1,
                                    gigyaUid: Uid,
                                    section: "banner",
                                    utmSource: getUTMParameter("utm_source"),
                                    utmMedium: getUTMParameter("utm_medium"),
                                    utmCampaign:
                                      getUTMParameter("utm_campaign"),
                                  });
                                }}
                              >
                                <Link
                                  href={item?.link || "#"}
                                  target={item?.linktarget}
                                  aria-label={item?.linkAriaLabel}
                                  prefetch={false}
                                  className="xxss:text-[12px] xxss:px-[14px] 2xs:text-[14px]  4xs:!px-[15px] min-h-[40px] !pt-[8px] !pb-[8px] 2lg:!px-[20px] border-white hover:border-white focus:border-white hover:text-brandWhite focus:!text-brandWhite"
                                >
                                  {item?.linktitle}
                                </Link>
                              </Button>
                            )}

                            {item?.secondaryLinkTitle && (
                              <Button
                                asChild
                                variant="primary"
                                className="font-normal py-[9.5px] px-6 w-auto"
                                onClick={() => {
                                  addDataLayer({
                                    event: "banner_click",
                                    click_text: item?.title || "default",
                                    click_url: `${index + 1}`,
                                    page_title: document.title,
                                  });
                                  sendSalesforceInteraction({
                                    name: "homepage_clicks",
                                    banner:
                                      process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
                                    clickUrl: `${item?.secondaryLink}`,
                                    clickText: item?.title || "default",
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
                                  href={item?.secondaryLink || "#"}
                                  target={item?.secondaryLinkTarget}
                                  aria-label={item?.secondaryAriaLabel}
                                  prefetch={false}
                                  className="xxss:text-[12px] xxss:px-[14px] 2xs:text-body  4xs:!px-[15px] min-h-[40px] !pt-[8px] !pb-[8px] 2lg:!px-[20px] border-white text-brandWhite !bg-transparent focus:!text-brandSecondary hover:!text-brandSecondary before:!bg-white hover:!border-white"
                                >
                                  {item?.secondaryLinkTitle}

                                </Link>
                              </Button>
                            )}
                          </div>

                        </div>
                      </div>
                    ) : (
                      // IMAGE ONLY (non-textType)
                      <div className="w-full h-full">
                        <img
                          src={imageUrl}
                          fetchPriority="high"
                          alt={item?.imagealt || "banner"}
                          className="object-cover w-full h-[180px] md:h-[270px] lg:h-full"
                        // loading={index === 0 ? "eager" : "lazy"}
                        />
                      </div>
                    )}
                  </div>
                }
              />
            );
          })}
        </SplideSlider>
      </Box>
    </Box>
  );
}