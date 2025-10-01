"use client";
import React from "react";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { Button } from "@dxp-feed/ui/Button";
import { Text } from "@dxp-feed/ui/Text";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import Link from "@/components/Link";
import { RenderHTML } from "@/helpers/ServerFuncytions";
import { addDataLayer } from "@/helpers/dataLayer";

const BuyGiftCards = (props?: any) => {
  const cardData = props?.props?.[":items"];
  if (!cardData) return null;
  return (
    <SiteContainer>
      <Box
        className={`${Object.keys(cardData)?.length > 2 ? "grid grid-cols-1 md:grid-cols-3 gap-6 mb-6" : "grid grid-cols-1 md:grid-cols-2 gap-6 mb-6"}`}
      >
        {Object.keys(cardData).map((columnKey) => {
          const column =
            cardData[columnKey]?.[":items"]?.["bscards"] ||
            cardData[columnKey]?.[":items"]?.["bscards_copy"];

          return (
            <Box
              key={columnKey}
              className="card rounded-xl rounded-t-xl [&>div]:h-full relative"
            >
              {column?.image && (
                <ImageWrapper
                  alt={column?.imageAlt || column?.imagealt || "Gift Card"}
                  width={464}
                  src={AemHost + column.image}
                  height={218}
                  className="w-full rounded-t-xl"
                />
              )}

              <Box
                as="div"
                className={
                  column?.image
                    ? "p-4 lg:p-6 flex flex-col"
                    : "p-6 md:p-8 flex flex-col"
                }
              >
                {column?.heading && (
                  <Text
                    as="h2"
                    className="font-bold text-xl font-sans xl:max-w-full md:max-w-[290px] max-w-full mb-2"
                  >
                    {column.heading}
                  </Text>
                )}

                {column?.description && (
                  <Box
                    as="div"
                    className="[&>p>br]:hidden [&>p]:text-body [&>p]:text-brandBlack  lg:[&>p]:py-4 [&>p]:text-text-brandBlack [&>ul>li]:text-brandBlack [&>ul]:text-body [&>ul]:flex [&>ul]:flex-col [&>ul]:gap-2 [&>ul>li]:flex [&>ul>li]:gap-3 [&>ul>li]:items-center [&>ul>li]:before:content-[''] [&>ul>li]:before:w-[24px] [&>ul>li]:before:h-[24px] [&>ul>li]:before:bg-[url('/gift-card/check-icon.svg')] [&>ul>li]:bg-no-repeat [&>ul>li]:bg-left [&>p:last-child]:!mb-[70px]"
                  >
                    {RenderHTML(column?.description)}
                  </Box>
                )}

                {Array.isArray(column?.ctaList) &&
                  column?.ctaList.length > 0 && (
                    <Box className="mt-6 flex 2xs:gap-4 gap-1 items-end absolute bottom-6">
                      {column?.ctaList.map((cta: any, index: number) => (
                        <Button
                          key={index + "key"}
                          variant={
                            cta?.linkType === "themeBtn" ? "primary" : "outline"
                          }
                          asChild
                        >
                          <Link
                            className="max-w-max font-normal py-[10px] 2xs:px-6 px-4 text-[14px] max-h-12"
                            href={cta?.link || "#"}
                            aria-label={cta?.linkTitle || cta?.ariaLabel}
                            target={cta?.target || "_self"}
                            onClick={() => {
                              addDataLayer({
                                event: "giftcard_cta",
                                click_text: cta?.linkTitle,
                                click_url: cta?.link,
                                section: column?.heading,
                                page_title:
                                  typeof window != "undefined"
                                    ? document?.title
                                    : "",
                              });
                            }}
                          >
                            {cta?.linkTitle || "Default Title"}
                          </Link>
                        </Button>
                      ))}
                    </Box>
                  )}
              </Box>
            </Box>
          );
        })}
      </Box>
    </SiteContainer>
  );
};

export default BuyGiftCards;
