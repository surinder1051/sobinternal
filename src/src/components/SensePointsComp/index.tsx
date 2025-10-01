import React from "react";
import ImageWrapper from "../ImageWrapper";
import { Box } from "@dxp-feed/ui";
import { Text } from "@dxp-feed/ui/Text";
interface ProductData {
  productData: {
    articleNumber: number;
    promotions: {
      EndDate: string;
    }[];
  };
}
const SensePointsComp = ({ productData }: ProductData) => {
  console.log("productData==>", productData);
  const articaleNumber = productData?.articleNumber;

  const lastDate = productData?.promotions?.[0]?.EndDate;

  const date = new Date(Number(lastDate) * 1000);
  // console.log('endDate==>', lastDate,date);

  const setDate = {
    month: "short" as const,
    day: "2-digit" as const,
  };

  const expireDate = date.toLocaleDateString("en-US", setDate);
  return (
    <>
      {articaleNumber === 999801 && (
        <Box
          as="div"
          className="px-6 bg-brandBlack inline-flex items-center justify-center rounded-full min-h-[32px]"
        >
          <ImageWrapper
            src="/home/scene-plus.svg"
            width={16}
            height={16}
            className="mr-2"
            alt="scene plus image"
          />
          <Text
            as="span"
            className="count text-brandWhite font-bold xs:text-body text-sm mr-2"
          >
            500
          </Text>
          <Text
            as="span"
            className="bg-purple300 xs:text-body text-sm inline-flex text-brandWhite px-[3.5px] font-bold items-center rounded-tl-[5px] max-h-[18px] rounded-br-[5px]"
          >
            PTS
          </Text>
        </Box>
      )}
      {articaleNumber === 999838 && (
        <Box
          as="div"
          className="px-6 mb-[8px] lg:mb-[0px] bg-brandBlack inline-flex text-center items-center justify-center rounded-full min-h-[32px] py-[4px]"
        >
          <ImageWrapper
            src="/home/scene-plus.svg"
            width={16}
            height={16}
            className="mr-2"
            alt="scene plus image"
          />
          <Text
            as="span"
            className="count text-brandWhite font-bold xs:text-body text-sm mr-2"
          >
            500
          </Text>
          <Text
            as="span"
            className="bg-purple300 xs:text-body text-sm inline-flex text-brandWhite px-[3.5px] font-bold items-center rounded-tl-[5px] max-h-[18px]"
          >
            PTS
          </Text>
          <Text
            as="span"
            className="bg-yellow150 text-brandBlack inline-flex xs:text-body text-sm px-[3px] rounded-br-[5px] h-[20px] max-h-[18px] items-center font-bold"
          >
            Buy More, Save More
          </Text>
        </Box>
      )}
      {articaleNumber === 999803 && (
        <Box
          as="div"
          className="px-6  mb-[8px] lg:mb-[0px] bg-brandBlack inline-flex text-center items-center justify-center rounded-full min-h-[32px] py-[4px]"
        >
          <ImageWrapper
            src="/home/scene-plus.svg"
            width={16}
            height={16}
            className="mr-2"
            alt="scene plus image"
          />
          <Text
            as="span"
            className="bg-yellow150 text-brandBlack inline-flex xs:text-body text-sm px-[3px] rounded-tl-[5px] rounded-br-[5px] h-[20px] max-h-[18px] items-center font-bold"
          >
            Buy More, Save More
          </Text>
        </Box>
      )}
      {articaleNumber === 999862 && (
        <Box
          as="div"
          className="px-6 xs:gap-2 gap-1 mb-[8px] lg:mb-[0px] bg-brandBlack inline-flex text-center items-center justify-center rounded-full min-h-[32px] py-[4px]"
        >
          <ImageWrapper
            src="/home/scene-plus.svg"
            width={16}
            height={16}
            className="mr-2"
            alt="scene plus image"
          />
          <Text
            as="span"
            className="count text-brandWhite font-bold xs:text-body text-sm mr-2"
          >
            500
          </Text>
          <Text
            as="span"
            className="bg-purple300 xs:text-body text-sm inline-flex text-brandWhite px-[3.5px] font-bold items-center rounded-tl-[5px] max-h-[18px] rounded-br-[5px] mr-1"
          >
            PTS
          </Text>
          <Box as="span" className="icon-plus text-brandWhite mr-1 text-body"></Box>
          <Text
            as="span"
            className="bg-yellow150 text-brandBlack inline-flex xs:text-body text-sm px-[3px] rounded-tl-[5px] rounded-br-[5px] h-[20px] max-h-[18px] items-center font-bold"
          >
            BUY 1 GET 1
          </Text>
        </Box>
      )}
      {articaleNumber === 999914 && (
        <Box
          as="div"
          className="offerstop px-6 bg-brandBlack inline-flex items-center justify-center rounded-full min-h-[32px]"
        >
          <ImageWrapper
            src="/home/scene-plus.svg"
            width={16}
            height={16}
            className="mr-2"
            alt="scene plus image"
          />
          <Text
            as="span"
            className="bg-yellow150 mr-2 text-brandBlack inline-flex xs:text-body text-sm px-[3px] rounded-tl-[5px] rounded-br-[5px] h-[20px] max-h-[18px] items-center font-bold"
          >
            BUY 1 GET 1
          </Text>
          <Text
            as="span"
            className="text-brandWhite inline-flex uppercase font-bold xs:text-body text-sm"
          >
            FREE
          </Text>
        </Box>
      )}
      {articaleNumber === 999930 && (
        <Box
          as="div"
          className="offerstop px-6 bg-brandBlack inline-flex items-center justify-center rounded-full min-h-[32px]"
        >
          <ImageWrapper
            src="/home/scene-plus.svg"
            width={16}
            height={16}
            className="mr-2"
            alt="scene plus image"
          />
          <Text
            as="span"
            className="text-brandWhite inline-flex uppercase font-bold xs:text-body text-sm mr-2"
          >
            Member Price
          </Text>
          <Text
            as="span"
            className="text-brandWhite inline-flex font-bold xs:text-body text-sm bg-red200 px-2 py-[2px] rounded"
          >
            $2.35
          </Text>
        </Box>
      )}
      <Box as="div" className="pl-3 inline-flex">
        <Box as="div" className="flex items-center">
       { productData.promotions.length > 0 &&  (<Text
            as="span"
            className="text-grey700 inline-flex font-bold xs:text-body text-sm"
          >
            <Box as="span" className="font-normal mr-1">Offer Expires</Box> {expireDate}
          </Text>)}
        </Box>
      </Box>
    </>
  );
};

export default SensePointsComp;
