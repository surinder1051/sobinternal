"use client";

import { Box, Badge, Text } from "@dxp-feed/ui";
import { ViewBarcode } from "./Barcode";
import useMediaQuery from "@/utils/hooks/useMediaQuery";

interface Params {
  cardNumber: string;
  cardInfo?: {
    dollarValue: number;
    pointBalance: number;
    digitalBarCode: string;
    fullName: string;
  };
}

export default function ScenePlusBalance(props: Params) {
  const mediaQuery: number = useMediaQuery() || 0;

  return (
    <>
      <Text as="h2" className="text-xl font-sans mb-6">
        Scene+ points balance:
      </Text>
      <Box className="mb-4">
        <Text
          as="span"
          className="text-base font-bold border-r-[1px] border-solid border-brandBlackmr-2 pr-2 mr-2"
        >
          {props?.cardInfo?.dollarValue || props?.cardInfo?.dollarValue == 0
            ? "$" + props?.cardInfo?.dollarValue
            : "--"}
        </Text>
        <Text as="span" className="text-base font-bold  mr-2">
          {props?.cardInfo?.pointBalance || props?.cardInfo?.pointBalance == 0
            ? props?.cardInfo?.pointBalance?.toLocaleString()
            : "--"}
        </Text>
        <Badge className="font-bold rounded-tl-[5px] rounded-br-[5px] text-[13px] rounded-tr-none rounded-bl-none !bg-[#9B43FF]">
          PTS
        </Badge>
      </Box>
      <Box className="mb-6">
        <Text as="p" className="text-sm font-normal mb-2">
          Scene+ Card Number
        </Text>
        <Text as="p" className="text-base font-bold">
          {props?.cardNumber.replace(
            /(\d{6})(\d{3})(\d{3})(\d{3})(\d{1})/,
            "$1 $2 $3 $4 $5"
          ) || ""}
        </Text>
        {mediaQuery <= 767 && props.cardInfo ? (
          <ViewBarcode {...props} />
        ) : (
          <></>
        )}
      </Box>
    </>
  );
}
