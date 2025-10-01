"use client";
import Link from "@/components/Link";
import React, { useEffect, useState } from "react";
import { Text, Box, Columns, Row } from "@dxp-feed/ui";
import { SiteContainer } from "@/components/Container";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import {
  addDataLayer,
  addDataLayerPersistantbanner,
} from "@/helpers/dataLayer";
import { generateNonce } from "@/helpers/noncehelper";

export default function HeaderTopBar() {
  const [isClosed, setIsClosed] = useState(false);
  const [alertData, setAlertData] = useState<any>(null);
  const { data: selectedStore } = useAppSelector(
    (state) => state.selectedStore
  );
  const { isLoading: isloading } = useAppSelector((state) => state.gigyaslice);

  useEffect(() => {
    if (typeof window != "undefined") {
      const isBannerClosed = sessionStorage.getItem("alertBannerClosed");
      if (isBannerClosed === "true") {
        setIsClosed(true);
      }
    }
  }, []);

  useEffect(() => {
    const fetchAlert = async () => {
      try {
        const response = await fetch(
          `/api/bannerAlert`,
          {
            method: "POST",
            body: JSON.stringify({province: `${(selectedStore as any)?.address?.province || "ON"}`}),
            headers: {
              "x-nonce-token": generateNonce(),
            },
          }
        );
        const { data } = await response.json();
        if (response.ok && data) {
          setAlertData(data?.getAlert?.[0]);
        }
      } catch (error) {
        console.error("Failed to fetch alert:", error);
      }
    };
    if ((selectedStore as any)?.address) {
      fetchAlert().catch(() => { });
    }
  }, [selectedStore]);

  useEffect(() => {
    const isAlertVisited = sessionStorage.getItem("alertBannerClosed")
    if (!isloading) {
      if (alertData && isAlertVisited !== "true") {
        addDataLayerPersistantbanner({
          event: "popup_view",
          popup_name: `${alertData.descriptionText}`,
        });
      }
    }
  }, [alertData, isloading]);

  const handleClick = () => {
    setIsClosed(true);
    sessionStorage.setItem("alertBannerClosed", "true");
  };

  if (isClosed || !alertData) return null;

  return (
    <Box
      id="alert-bar"
      as="div"
      role="alert"
      aria-live="assertive"
      className="alert-top-bar py-[14px] md:py-[3.5px] bg-red300"
    >
      <SiteContainer>
        <Row>
          <Columns className="col-12">
            <Box
              as="div"
              className="alert-bar-inner flex items-center justify-between"
            >
              <p className="text-brandWhite text-sm md:text-body lg:text-base font-[700] leading-normal mb-0 custom-max-sm:pe-[28px] md:pe-[0]">
                {alertData.descriptionText ||
                  "Severe weather ahead! Keep track of real-time flood alerts in your area."}
              </p>
              <Box as="div" className="view-details-alert flex items-center gap-[10px]">
                {alertData.ctaUrl && (
                  <Link
                    href={alertData?.ctaUrl || "#"}
                    className="text-brandWhite text-[12px] 2xs:text-[14px] font-[700] leading-normal underline py-[10px] px-3 whitespace-nowrap hover:no-underline"
                    aria-label={alertData.ctaLabel || "View Details"}
                    onClick={() => {
                      addDataLayer({
                        event: "popup_click",
                        click_text: `${alertData?.descriptionText}`,
                        click_url: `${alertData?.ctaUrl}`,
                        page_title: document.title,
                      });
                    }}
                  >
                    {alertData.ctaLabel || "View Details"}
                  </Link>
                )}
                <button
                  className="bg-transparent notificationclose w-10 h-10"
                  onClick={handleClick}
                  aria-label="Close alert"
                >
                  <Text
                    as="span"
                    className="pl-[0px] text-brandWhite icon-close"
                  ></Text>
                </button>
              </Box>
            </Box>
          </Columns>
        </Row>
      </SiteContainer>
    </Box>
  );
}