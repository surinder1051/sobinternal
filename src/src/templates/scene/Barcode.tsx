"use client";
import { useState } from "react";

import ImageWrapper from "@/components/ImageWrapper";
import { Box, Button, Text, SlidePanel, Badge } from "@dxp-feed/ui";
import Link from "@/components/Link";

interface Params {
  cardNumber: string;
  cardInfo?: {
    dollarValue: number;
    pointBalance: number;
    digitalBarCode: string;
    fullName: string;
  };
}
export const ViewBarcode = (props: Params) => {
  const [isSlideOpen, setIsSlideOpen] = useState(false);
  return (
    <>
      <Button
        variant="primary"
        className="group flex gap-2 mt-3 [&>.icon-barcode:before]:text-[24px] [&>.icon-barcode:before]:!w-6 [&>.icon-barcode:before]:flex [&>.icon-barcode:before]:items-center [&>.icon-barcode:before]:h-6 [&>.icon-barcode:before]:hover:text-brandSecondary [&>.icon-barcode:before]:focus:text-brandSecondary "
        onClick={() => setIsSlideOpen(true)}
        aria-label="View Scene+ card"
      >
        <Text as="span" className="icon-barcode flex text-brandWhite text-3xl"/>
        View Scene+ card
      </Button>
      <SlidePanel
        side="bottom"
        isOpen={isSlideOpen}
        onClose={() => setIsSlideOpen(false)}
        overlayClass="bg-[#4C4C4C]"
        className="bg-[#F4F4F4] p-6 h-auto"
      >
        <Box className="flex justify-between items-center">
          <Text as="span">Scene+ balance:</Text>
          <Box className="flex items-center">
            <Text
              as="span"
              className="text-base font-bold border-r-[1px] border-solid border-brandBlackmr-2 pr-2 mr-2"
            >
              {props?.cardInfo?.dollarValue || props?.cardInfo?.dollarValue == 0
                ? "$" + props?.cardInfo?.dollarValue
                : "--"}
            </Text>
            <Text as="span" className="text-base font-bold  mr-2">
              {props?.cardInfo?.pointBalance ||
              props?.cardInfo?.pointBalance == 0
                ? props?.cardInfo?.pointBalance?.toLocaleString()
                : "--"}
            </Text>
            <Badge className="font-bold rounded-tl-[5px] rounded-br-[5px] text-[13px] rounded-tr-none rounded-bl-none !bg-[#9B43FF]">
              PTS
            </Badge>
          </Box>
        </Box>
        <Box className="rounded-[10px] overflow-hidden mt-6">
          <Box className="bg-brandBlack px-5 py-4 relative z-[1]">
            <Box className="flex justify-between items-center">
              <Link href="#">
                <ImageWrapper
                  src="/scene/sceneplus-logo.svg"
                  width={68}
                  height={20}
                  alt="Scene Plus Logo"
                />
              </Link>
              <Text
                as="span"
                className="text-base font-semibold text-right text-brandWhite"
              >
                {props?.cardInfo?.fullName ? props?.cardInfo?.fullName : "--"}
              </Text>
            </Box>
            <Box className="text-[30px] font-bold text-brandWhite text-center pt-[23px] pb-[7px]">
              {props?.cardInfo?.pointBalance
                ? props?.cardInfo?.pointBalance?.toLocaleString()
                : "--"}{" "}
              <Text as="sub" className="text-sm font-normal bottom-0">
                points
              </Text>
            </Box>
            <Box calssName="absolute  top-0 left-0 w-full h-full">
              <ImageWrapper src="/scene/dotted.svg" alt="dotted" fill className="z-[-1]"/>
            </Box>
          </Box>
          <Box className="min-h-[126px] bg-brandWhite px-10 py-7">
            <ImageWrapper
              src={`data:image/png;base64,${props?.cardInfo?.digitalBarCode}`}
              width={398}
              height={68}
              className="mx-auto"
              alt="Barcode"
            />
            <Text
              as="span"
              className="tracking-[3px] block text-sm font-light text-center"
            >
              {props?.cardNumber ? props?.cardNumber : "--"}
            </Text>
          </Box>
        </Box>
      </SlidePanel>
    </>
  );
};
