"use client";
import { useState } from "react";

import ImageWrapper from "@/components/ImageWrapper";
import { Box, Button, Text, SlidePanel, Badge } from "@dxp-feed/ui";
import Link from "@/components/Link";
interface ViewSceneCardBarcodeProps {
  userInfo: any; // You can replace `any` with a more specific type if you know it
}
export const ViewSceneCardBarcode: React.FC<ViewSceneCardBarcodeProps> = ({
  userInfo,
}) => {
  const [isSlideOpen, setIsSlideOpen] = useState(false);
  return (
    <>
      <Button
        variant="outline"
        className="group flex gap-2 py-1 mt-3"
        onClick={() => setIsSlideOpen(true)}
        aria-label="View Scene+ Card"
      >
        <ImageWrapper
          src="/scene/barcode.svg"
          alt="View Scene+ Card Barcode"
          width={27}
          height={27}
          className="invert-0 group-hover:invert duration-300"
        />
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
              {userInfo?.cardInfo?.data?.dollarValue ||
              userInfo?.cardInfo?.data?.dollarValue == 0
                ? "$" + userInfo?.cardInfo?.data?.dollarValue
                : "--"}
            </Text>
            <Text as="span" className="text-base font-bold  mr-2">
              {userInfo?.cardInfo?.data?.pointBalance ||
              userInfo?.cardInfo?.data?.pointBalance == 0
                ? userInfo?.cardInfo?.data?.pointBalance?.toLocaleString()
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
                {userInfo?.cardInfo?.data?.fullName
                  ? userInfo?.cardInfo?.data?.fullName
                  : "--"}
              </Text>
            </Box>
            <Box className="text-[30px] font-bold text-brandWhite text-center pt-[23px] pb-[7px]">
              {userInfo?.cardInfo?.data?.pointBalance
                ? userInfo?.cardInfo?.data?.pointBalance?.toLocaleString()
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
              src={`data:image/png;base64,${userInfo?.cardInfo?.data?.digitalBarCode}`}
              width={398}
              height={68}
              className="mx-auto"
              alt="Barcode"
            />
            <Text
              as="span"
              className="tracking-[3px] block text-sm font-light text-center"
            >
              {userInfo?.scene?.cardNumber ? userInfo?.scene?.cardNumber : "--"}
            </Text>
          </Box>
        </Box>
      </SlidePanel>
    </>
  );
};
