"use client";

import FavoriteButton from "@/components/FavoriteButton";
import AnimatedQuantityButton from "@/components/QuantityButton";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { useState } from "react";
import OffersCardHeader from "./OffersCardHeader";
import ImageWrapper from "@/components/ImageWrapper";

export default function TermsOffersCard({ TermsOffers }: any) {
  const [isActive, setIsActive] = useState(false);

  const toggleActiveState = () => {
    setIsActive(!isActive);
  };

  // Determine if the title exists to conditionally apply the border classes
  const borderClasses = TermsOffers?.title
    ? "border-purple300 shadow-GlowOfferShadow border-[1px]"
    : "";

  return (
    <Box
      as="div"
      className={`relative overflow-hidden offersinner mb-[0px] w-full rounded-[12px] bg-brandWhite h-full ${borderClasses}`}
    >
      <Box
        as="div"
        className="offersinner mb-[0px] w-full rounded-[12px] bg-brandWhite"
      >
        <OffersCardHeader headerOffers={TermsOffers} />
        <Box
          as="div"
          className="imagemid relative items-center justify-center p-[16px]"
        >
          <Text as="p" className="absolute text-sm text-grey700 top-[2px]">
            Loaded on <strong>Dec 20</strong>
          </Text>
          <ImageWrapper
            src={TermsOffers?.src}
            width={188}
            height={120}
            className="mx-auto  object-contain h-[120px]"
            alt={TermsOffers?.alt ?? ""}
          />

          <Box
            as="div"
            className="right absolute right-[10px] top-[15px] h-full items-end justify-between flex flex-col z-0"
          >
            <Box as="div" className="top-0">
              {TermsOffers?.wishlist && <FavoriteButton />}
            </Box>
            <Box as="div" className="bottom-0">
              
                <AnimatedQuantityButton
                  className="text-right"
                  maxQuantity={1}
                />
           
            </Box>
          </Box>
        </Box>
        <Box as="div" className="bottom p-[15px] mt-[0px]">
          {TermsOffers?.title && (
            <Text as="h4" className="text-brandBlack text-[16px] font-bold">
              {TermsOffers?.title}
            </Text>
          )}
          <Box
            as="div"
            className="mt-[0px] py-[16px] px-[8px] border-t-[1px] border-grey350 text-center"
          >
            {TermsOffers?.limit_src && (
              <ImageWrapper
                src={TermsOffers?.limit_src ?? ""}
                width={84}
                height={12}
                className="mx-auto"
                alt={TermsOffers?.alt ?? ""}
              />
            )}
            <Text as="p" className="text-brandBlack text-xs">
              {TermsOffers?.limit_left_text}
            </Text>
          </Box>
          {/* <Box as="div" className="termsdata text-center">
            <button
              className="text-brandSecondary z-0 font-bold text-sm underline !px-0 !pt-[4px] mt-[8px] mb-[10px] !pb-[4px] w-full hover:no-underline"
              onClick={toggleActiveState}
            >
              {TermsOffers?.terms_btn_text}
            </button>
          </Box> */}
        </Box>
      </Box>

      {/* Slide-in Terms & Conditions */}
      {/* <Box
        as="div"
        className={`tab Terms-Slide absolute left-0 right-0 bg-brandWhite h-full p-0 transition-transform duration-300 ease-in-out ${
          isActive ? "translate-y-0" : "translate-y-full"
        }`}
        style={{ bottom: 0 }}
      >
        <Box
          as="div"
          className="offersCardHoverHeader flex items-center justify-center flex-col pt-[16px] px-4"
        >
          <button
            className="closer !p-0"
            onClick={toggleActiveState}
          >
            <span className="icon-arrow w-[14px] mr-[10px] text-sm text-brandBlack "></span>
          </button>
          <Text as="h4" className="font-bold text-sm mb-4">
            {TermsOffers?.terms_slide_header_text}
          </Text>
        </Box>
        <Box
          as="div"
          className="offersCardHoverContent overflow-auto max-h-[calc(100%-112px)] min-h-[calc(100%-112px)] mb-[0px] bg-grey100 py-[8px] px-[16px]"
        >
          <p className="text-sm mb-4">{TermsOffers?.terms_slide_desc_text}</p>
        </Box>
        <Box
          as="div"
          className="text-sm relative offersCardHoverFooter flex items-center justify-between bottom-[0px] w-full py-2 xs:px-4 px-2"
        >
          <Text as="p" className="text-xs">
            {TermsOffers?.terms_start_head}{" "}
            <strong>{TermsOffers?.terms_start_date} </strong>
          </Text>
          <Text as="p" className="text-xs">
            {TermsOffers?.terms_end_head}{" "}
            <strong>{TermsOffers?.terms_end_date}</strong>
          </Text>
        </Box>
      </Box> */}
    </Box>
  );
}
