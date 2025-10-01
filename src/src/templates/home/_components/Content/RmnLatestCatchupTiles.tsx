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

interface RmnLatestCatchUp {
  columnControl: any;
}

export default function RmnLatestCatchUp({ columnControl }: RmnLatestCatchUp) {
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
          click_text: dataset.clickText ? dataset.clickText : "default",
          click_url: dataset.clickUrl,
          page_title: document.title,
        });

        sendSalesforceInteraction({
          name: "homepage_view",
          banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
          text: dataset.clickText ? dataset.clickText : "default",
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
  }, []);

  return (
    <Box as="div" className="recipes-outer-section bg-brandWhite">
      <Box as="div" className="recipes-for-you-section pb-[0px] lg:pb-[0px]">
        <Box
          as="div"
          className="recipes-items-outer grid xl:grid-cols-2 gap-[8px] md:gap-[16px] lg:gap-[24px]"
        >
         
         <Box
            as="div"
            className="recipes-featured-cards-row grid gap-[8px] md:gap-[16px] lg:gap-[30px]"
          >
             <AdSlot Fallback={<Box
              as="div"
              className="grid grid-cols-2 gap-[8px] md:gap-[16px] lg:gap-[24px]"
            >
              <Box
                as="div"
                className="latest-offer-tile observable-tile rounded-[12px] overflow-hidden h-full"
                tabIndex={0}
                data-click-text="fresh-guarantee-card"
                data-click-url="3"
                onClick={() => {
                  addDataLayer({
                    event: "tile_click",
                    click_text: "free-delivery-voila",
                    click_url: "3",
                    page_title: document.title,
                  });
                  sendSalesforceInteraction({
                    name: "homepage_clicks",
                    banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
                    clickText: "free-delivery-voila",
                    clickUrl: "/home/free-delivery-voila.jpg",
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
                  src="/home/fresh-guarantee-card.jpg"
                  width={342}
                  height={285}
                  className="rounded-xl w-full h-full object-cover"
                  alt="We all deserve compliments"
                />
              </Box>
              <Box
                as="div"
                className="latest-offer-tile observable-tile rounded-[12px] overflow-hidden"
                tabIndex={0}
                data-click-text="free-delivery-voila"
                data-click-url="4"
                onClick={() => {
                  addDataLayer({
                    event: "tile_click",
                    click_text: "fresh-guarantee-card",
                    click_url: "4",
                    page_title: document.title,
                  });
                  sendSalesforceInteraction({
                    name: "homepage_clicks",
                    banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
                    clickText: "fresh-guarantee-card",
                    clickUrl: "/home/fresh-guarantee-card.jpg",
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
                  src="/home/free-delivery-voila.jpg"
                  width={342}
                  height={285}
                  className="rounded-xl w-full h-full object-cover"
                  alt="We all deserve compliments"
                />
              </Box>
            </Box>}
            id={adsScript?.[path]?.double_image?.id}
            />
            <Box
              as="div"
              className="latest-offer-card py-[36px] md:py-[62px] lg:py-[70px] px-[72px] md:px-[125px] lg:px-[142px] w-full rounded-[12px] bg-orange50 observable-tile flex items-center"
              tabIndex={0}
              data-click-text="compliments-tile"
              data-click-url="2"
              onClick={() => {
                addDataLayer({
                  event: "tile_click",
                  click_text: "compliments-tile",
                  click_url: "2",
                  page_title: document.title,
                });
                sendSalesforceInteraction({
                  name: "homepage_clicks",
                  banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
                  clickText: "compliments-tile",
                  clickUrl: "/home/compliments-tile.svg",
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
                src="/home/compliments-tile.svg"
                width={423}
                height={138}
                className="m-auto"
                alt="We all deserve compliments"
              />
            </Box>
           
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
