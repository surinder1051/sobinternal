"use client";
import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { addDataLayer } from "@/helpers/dataLayer";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import { Button } from "@dxp-feed/ui/Button";
import { getUTMParameter } from "@/helpers/getUTMParameters";
import { useAppSelector, useEffect } from "@/utils/hooks/reactUseCustomHooks";
import AdSlot from "@/helpers/gpt";
import { adsScript } from "@/utils/adsTempConstant";
import Link from "@/components/Link";
import ImageWrapper from "@/components/ImageWrapper";
import { stripHtmlTags } from "@/helpers/useCommonFunctions";

interface LatestCatchUp {
  columnControl: any;
}

export default function LatestCatchUp({ columnControl }: LatestCatchUp) {
  const path = useAppSelector((state) => state?.adsSclice?.page ?? "");
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
  // Intersection observer callback
  const observeTile = (
    entries: IntersectionObserverEntry[],
    observer: IntersectionObserver
  ) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const { dataset } = entry.target as HTMLElement;

        addDataLayer({
          event: "tile_view",
          click_text: dataset.clickText,
          click_url: dataset.clickUrl,
          page_title: document.title,
        });

        sendSalesforceInteraction({
          name: "homepage_view",
          banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
          text: dataset.clickText,
          isAnonymous: Uid ? 0 : 1,
          gigyaUid: Uid,
          section: "tile",
          utmSource: getUTMParameter("utm_source"),
          utmMedium: getUTMParameter("utm_medium"),
          utmCampaign: getUTMParameter("utm_campaign"),
        });

        // Stop observing the tile once it has been intersected
        observer.unobserve(entry.target);
      }
    });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(observeTile, {
      threshold: 0.5, // Trigger when 50% of the tile is visible
    });

    const tiles = document.querySelectorAll(".observable-tile");
    tiles.forEach((tile) => observer.observe(tile));

    return () => {
      tiles.forEach((tile) => observer.unobserve(tile));
    };
  }, [Uid]);

  return (
    <Box as="div" className="recipes-outer-section bg-brandWhite">
      <Box as="div" className="recipes-for-you-section pb-[0px] lg:pb-[0px]">
        <Box
          as="div"
          className="recipes-items-outer grid xl:grid-cols-2 gap-[8px] md:gap-[16px] lg:gap-[24px]"
        >
          {/* <AdSlot
              id={adsScript?.[path]?.Middle_mobile?.id}
              Fallback={ */}
          <Box
            as="div"
            className="recipes-featured-block scene-featured-dark-card relative bg-brandBlack md:pt-[50px] md:px-[53px] lg:px-[60px] lg:pb-[90px] pt-8 pb-[42px] xs:px-9 px-6 rounded-xl overflow-hidden flex items-start justify-between flex-col observable-tile h-full"
            tabIndex={0}
            data-click-text="scene-card-logo-image"
            data-click-url="1"
            onClick={() => {
              addDataLayer({
                event: "tile_click",
                click_text: stripHtmlTags(`${columnControl?.["column-1"]?.[":items"]?.scenetile?.sceneheading}`),
                click_url: `1`,
                page_title: document.title,
              });
              sendSalesforceInteraction({
                name: "homepage_clicks",
                banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
                clickText: stripHtmlTags(`${columnControl?.["column-1"]?.[":items"]?.scenetile?.sceneheading}`),
                clickUrl: `${columnControl?.["column-1"]?.[":items"]?.scenetile?.link}`,
                isAnonymous: Uid ? 0 : 1,
                gigyaUid: Uid,
                section: "tile",
                utmSource: getUTMParameter("utm_source"),
                utmMedium: getUTMParameter("utm_medium"),
                utmCampaign: getUTMParameter("utm_campaign"),
              });
            }}
          >
            <Box as="div" className="scene-card-logo-image">
              <ImageWrapper
                src={`${process.env.NEXT_PUBLIC_AEM_PATH_URL}${columnControl?.["column-1"]?.[":items"]?.scenetile?.sceneLogo}`}
                width={163}
                height={48}
                className="w-[100px] md:w-[163px]"
                alt="scene plus image"
              />
            </Box>
            <Box
              as="div"
              className="scene-logo-dots-img absolute xs:right-[48px] right-[28px] md:right-[80px] xs:top-[25%] top-[16%] xl:top-[12%] 2xl:top-[25%]"
            >
              <ImageWrapper
                src={`${process.env.NEXT_PUBLIC_AEM_PATH_URL}${columnControl?.["column-1"]?.[":items"]?.scenetile?.scenedotimg}`}
                width={81}
                height={81}
                className="w-[50px] md:w-[81px]"
                alt="scene plus image"
              />
            </Box>
            <Box
              as="div"
              className="recipes-featured-block-desc xs:pt-[78px] lg:pt-[110px] 2lg:pt-[58px] pt-[58px]"
            >
              <Text
                as="h3"
                className="text-brandWhite text-[32px] md:text-[48px] leading-none uppercase mb-[20px] md:mb-[35px] lg:mb-[32px] font-bold max-w-[600px]"
              >
                {columnControl?.["column-1"]?.[":items"]?.scenetile
                  ?.sceneheading
                  ? new DOMParser().parseFromString(
                      columnControl?.["column-1"]?.[":items"]?.scenetile
                        ?.sceneheading,
                      "text/html"
                    )?.body?.textContent
                  : ""}

                {/* <Text as="span" className="block font-neo font-medium">
                    Rewards?
                  </Text> */}
              </Text>
              <Text
                as="p"
                className="text-brandWhite text-base font-normal leading-normal mb-[30px] md:mb-[53px] lg:mb-[48px] max-w-[220px] md:max-w-[400px] lg:max-w-[330px]"
              >
                {columnControl?.["column-1"]?.[":items"]?.scenetile?.sceneDes}
              </Text>
              <Button variant="outline" asChild>
                {columnControl?.["column-1"]?.[":items"]?.scenetile
                  ?.linkTitle && (
                  <Link
                    className="font-normal bg-brandWhite text-brandblack border-[1px]  hover:text-brandWhite border-brandWhite 
                    before:bg-brandBlack  hover:border-brandWhite !text-body  px-[24px] focus:bg-brandWhite text-brandwhite focus:border-brandWhite"
                    aria-label={columnControl?.["column-1"]?.[":items"]?.scenetile
                    ?.linkTitle}
                    href={
                      columnControl?.["column-1"]?.[":items"]?.scenetile
                        ?.link || "#"
                    }
                    target={
                      columnControl?.["column-1"]?.[":items"]?.scenetile?.target
                    }
                  >
                    {
                      columnControl?.["column-1"]?.[":items"]?.scenetile
                        ?.linkTitle
                    }
                  </Link>
                )}
              </Button>
            </Box>
            <Box
              as="div"
              className="bottom-right-fixed-img absolute right-0 bottom-0"
            >
              <ImageWrapper
                src={`${process.env.NEXT_PUBLIC_AEM_PATH_URL}${columnControl?.["column-1"]?.[":items"]?.scenetile?.sceneBucketImg}`}
                width={220}
                height={183}
                className="xs:w-[134px] md:w-[220px] w-[104px]"
                alt="scene plus image"
              />
            </Box>
          </Box>
          {/* }
            /> */}
          <Box
            as="div"
            className="recipes-featured-cards-row grid gap-[8px] md:gap-[16px] lg:gap-[30px] mb-[0px]"
          >
            <Link
              href={
                columnControl?.["column-2"]?.[":items"]?.teaser?.linkURL || "#"
              }
            >
              <Box
                as="div"
                className="latest-offer-card w-full rounded-[12px] bg-orange50 observable-tile flex items-center h-full"
                data-click-text="compliments-tile"
                data-click-url="2"
                onClick={() => {
                  addDataLayer({
                    event: "tile_click",
                    click_text: "compliments-tile",
                    click_url: `1`,
                    page_title: document.title,
                  });
                  sendSalesforceInteraction({
                    name: "homepage_clicks",
                    banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
                    clickText: "compliments-tile",
                    clickUrl: `${process.env.NEXT_PUBLIC_BASE_URL}/${columnControl?.["column-2"]?.[":items"]?.teaser?.linkURL}`,
                    isAnonymous: Uid ? 0 : 1,
                    gigyaUid: Uid,
                    section: "tile",
                    utmSource: getUTMParameter("utm_source"),
                    utmMedium: getUTMParameter("utm_medium"),
                    utmCampaign: getUTMParameter("utm_campaign"),
                  });
                }}
              >
                <ImageWrapper
                  src={`${process.env.NEXT_PUBLIC_AEM_PATH_URL}${columnControl?.["column-2"]?.[":items"]?.teaser?.fileReference}`}
                  width={423}
                  height={138}
                  className="rounded-xl w-full h-full object-cover"
                  alt="We all deserve compliments"
                />
              </Box>
            </Link>
            <AdSlot
            className="grid w-full"
              Fallback={
                columnControl?.["column-2"]?.[":items"]?.columncontrol && (
                  <Box
                    as="div"
                    className="grid grid-cols-2 gap-[8px] md:gap-[16px] lg:gap-[24px]"
                  >
                    <Link
                      href={
                        columnControl?.["column-2"]?.[":items"]
                          ?.columncontrol?.[":items"]?.["column-1"]?.[":items"]
                          ?.teaser?.linkURL || "#"
                      }
                    >
                      <Box
                        as="div"
                        className="latest-offer-tile observable-tile rounded-[12px] overflow-hidden h-full"
                        data-click-text="fresh-guarantee-card"
                        data-click-url="3"
                        onClick={() => {
                          addDataLayer({
                            event: "tile_click",
                            click_text: "free-delivery-voila",
                            click_url: `3`,
                            page_title: document.title,
                          });
                          sendSalesforceInteraction({
                            name: "homepage_clicks",
                            banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
                            clickText: "free-delivery-voila",
                            clickUrl: `${process.env.NEXT_PUBLIC_BASE_URL}${columnControl?.["column-2"]?.[":items"]?.columncontrol?.[":items"]?.["column-1"]?.[":items"]?.teaser?.linkURL}`,
                            isAnonymous: Uid ? 0 : 1,
                            gigyaUid: Uid,
                            section: "tile",
                            utmSource: getUTMParameter("utm_source"),
                            utmMedium: getUTMParameter("utm_medium"),
                            utmCampaign: getUTMParameter("utm_campaign"),
                          });
                        }}
                      >
                        <ImageWrapper
                          src={`${process.env.NEXT_PUBLIC_AEM_PATH_URL}${
                            columnControl?.["column-2"]?.[":items"]
                              ?.columncontrol?.[":items"]?.["column-1"]?.[
                              ":items"
                            ]?.teaser?.fileReference
                          }`}
                          width={342}
                          height={285}
                          className="rounded-xl w-full h-full object-cover"
                          alt="We all deserve compliments"
                        />
                      </Box>
                    </Link>
                    <Link
                      href={
                        columnControl?.["column-2"]?.[":items"]
                          ?.columncontrol?.[":items"]?.["column-2"]?.[":items"]
                          ?.teaser?.linkURL || "#"
                      }
                    >
                      <Box
                        as="div"
                        className="latest-offer-tile observable-tile rounded-[12px] overflow-hidden h-full"
                        data-click-text="free-delivery-voila"
                        data-click-url="4"
                        onClick={() => {
                          addDataLayer({
                            event: "tile_click",
                            click_text: "fresh-guarantee-card",
                            click_url: `4`,
                            page_title: document.title,
                          });
                          sendSalesforceInteraction({
                            name: "homepage_clicks",
                            banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
                            clickText: "fresh-guarantee-card",
                            clickUrl: `${process.env.NEXT_PUBLIC_BASE_URL}${columnControl?.["column-2"]?.[":items"]?.columncontrol?.[":items"]?.["column-2"]?.[":items"]?.teaser?.linkURL}`,
                            isAnonymous: 1,
                            gigyaUid: "",
                            section: "tile",
                            utmSource: getUTMParameter("utm_source"),
                            utmMedium: getUTMParameter("utm_medium"),
                            utmCampaign: getUTMParameter("utm_campaign"),
                          });
                        }}
                      >
                        <ImageWrapper
                          src={`${process.env.NEXT_PUBLIC_AEM_PATH_URL}${
                            columnControl?.["column-2"]?.[":items"]
                              ?.columncontrol?.[":items"]?.["column-2"]?.[
                              ":items"
                            ]?.teaser?.fileReference
                          }`}
                          width={342}
                          height={285}
                          className="rounded-xl w-full h-full object-cover"
                          alt="We all deserve compliments"
                        />
                      </Box>
                    </Link>
                  </Box>
                )
              }
              id={adsScript?.[path]?.double_image?.id}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
