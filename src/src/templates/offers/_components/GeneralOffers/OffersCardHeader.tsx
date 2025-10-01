import ImageWrapper from "@/components/ImageWrapper";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import React from "react";

export default function OffersCardHeader({ headerOffers }: any) {
  return (
    <>
      {headerOffers?.scene_src && (
        <Box
          as="div"
          className="offerstop bg-brandBlack flex flex-row items-center justify-center xs:gap-2 gap-[2px] rounded-t-[8px] min-h-[32px]"
        >
          <ImageWrapper
            src={headerOffers?.scene_src ?? ""}
            width={16}
            height={16}
            className=""
            alt="scene plus image"
          />
          <Text
            as="span"
            className="count text-brandWhite font-bold xs:text-body text-sm"
          >
            {headerOffers?.scene_point}
          </Text>
          <Text
            as="span"
            className="bg-purple300 xs:text-body text-sm inline-flex items-center text-brandWhite rounded-tl-[5px] rounded-br-[5px] px-[6px] font-bold radiuslr"
          >
            {headerOffers?.scene_pts}
          </Text>
        </Box>
      )}
      {headerOffers?.buy_text && (
        <Box
          as="div"
          className="px-[0px] gap-[5px] mb-[8px] lg:mb-[0px] bg-brandBlack flex text-center items-center justify-center rounded-t-[8px] min-h-[32px] py-[4px]"
        >
          <Text
            as="span"
            className="bg-yellow150 text-brandBlack inline-flex items-center font-semibold xs:text-body text-sm px-[8px] rounded-tl-[5px] rounded-br-[5px] h-[20px]"
          >
            {headerOffers?.buy_text}
          </Text>
          <Text
            as="span"
            className="text-brandWhite inline-flex font-semibold xs:text-body text-sm"
          >
            {headerOffers?.free_text}
          </Text>
        </Box>
      )}
      {headerOffers?.retail_price && (
        <Box
          as="div"
          className="px-[0px] gap-[5px] mb-[8px] lg:mb-[0px] bg-brandBlack flex text-center items-center justify-center rounded-t-[12px] min-h-[32px] py-[4px]"
        >
          <Text
            as="span"
            className="text-brandWhite inline-flex font-semibold xs:text-body text-sm"
          >
            {headerOffers?.retail_price}
            <Text as="sup" className="text-xxs top-[6px] ml-[2px] mr-[4px]">
              {headerOffers?.retail_sup_text}
            </Text>
            {headerOffers?.retail_point_text}
          </Text>
        </Box>
      )}

      {headerOffers?.offer_percent_save_text && (
        <Box
          as="div"
          className="px-[0px] gap-[8px] mb-[8px] lg:mb-[0px] bg-brandBlack flex text-center items-center justify-center rounded-t-[6px] min-h-[32px] py-[4px]"
        >
          <Text
            as="span"
            className="bg-yellow150 text-brandBlack inline-flex xs:text-body text-sm px-[4px] rounded-tl-[5px] rounded-br-[5px] h-[20px] max-h-[18px] items-center font-bold"
          >
            {headerOffers?.offer_percent_save_text}
          </Text>
          <Text
            as="span"
            className="text-brandWhite inline-flex items-center font-semibold xs:text-body text-sm"
          >
            {headerOffers?.offer_percent_price}
            <Text as="sup" className="text-xxs top-[6px] mx-[2px]">
              {headerOffers?.offer_percent}
            </Text>{" "}
            {headerOffers?.offer_percent_off_text}
          </Text>
        </Box>
      )}

      {headerOffers?.offer_doller_save_text && (
        <Box
          as="div"
          className="px-[0px] gap-[8px] mb-[8px] lg:mb-[0px] bg-brandBlack flex text-center items-center justify-center rounded-t-[12px] min-h-[32px] py-[4px]"
        >
          <Text
            as="span"
            className="bg-yellow150 text-brandBlack inline-flex xs:text-body text-sm px-[4px] rounded-tl-[5px] rounded-br-[5px] h-[20px] max-h-[18px] items-center font-bold"
          >
            {headerOffers?.offer_doller_save_text}
          </Text>
          <Text
            as="span"
            className="text-brandWhite inline-flex font-semibold xs:text-body text-sm"
          >
            {headerOffers?.offer_doller_price}
          </Text>
        </Box>
      )}

      {headerOffers?.offer_bogo_text && (
        <Box
          as="div"
          className="px-[0px] gap-[8px] mb-[8px] lg:mb-[0px] bg-brandBlack flex text-center items-center justify-center rounded-t-[12px] min-h-[32px] py-[4px]"
        >
          <Text
            as="span"
            className="bg-yellow150 text-brandBlack inline-flex xs:text-body text-sm px-[4px] rounded-tl-[5px] rounded-br-[5px] h-[20px] max-h-[18px] items-center font-bold"
          >
            {headerOffers?.offer_bogo_text}
          </Text>
          <Text
            as="span"
            className="text-brandWhite inline-flex uppercase font-semibold xs:text-body text-sm"
          >
            {headerOffers?.offer_bogo_free}
          </Text>
        </Box>
      )}
      {headerOffers?.offer_bogo_doller_text && (
        <Box
          as="div"
          className="px-[0px] gap-[8px] mb-[8px] lg:mb-[0px] bg-brandBlack flex text-center items-center justify-center rounded-t-[12px] min-h-[32px] py-[4px]"
        >
          <Text
            as="span"
            className="bg-yellow150 text-brandBlack inline-flex xs:text-body text-sm px-[4px] rounded-tl-[5px] rounded-br-[5px] h-[20px] max-h-[18px] items-center font-bold"
          >
            {headerOffers?.offer_bogo_doller_text}
          </Text>
          <Text
            as="span"
            className="text-brandWhite inline-flex font-semibold xs:text-body text-sm"
          >
            {headerOffers?.offer_bogo_doller}
            <Text as="sup" className="text-xxs top-[4px] ml-[2px] mr-[4px]">
              {headerOffers?.offer_bogo_doller_sup}
            </Text>
            {headerOffers?.offer_bogo_doller_off}
          </Text>
        </Box>
      )}

      {headerOffers?.offer_bb_multiplier_text && (
        <Box
          as="div"
          className="offerstop bg-brandBlack flex flex-row items-center justify-center xs:gap-1 gap-[2px] rounded-t-[12px] min-h-[32px]"
        >
          <ImageWrapper
            src={headerOffers?.offer_bb_multiplier_src}
            width={16}
            height={16}
            className=""
            alt="scene plus image"
          />
          <Text
            as="span"
            className="count text-brandWhite font-bold xs:text-body text-sm"
          >
            {headerOffers?.offer_bb_multiplier_text}
          </Text>
          <Text
            as="span"
            className="bg-purple300 xs:text-body text-sm inline-flex text-brandWhite px-[6px] font-bold items-center rounded-tl-[5px] max-h-[18px] rounded-br-[5px]"
          >
            {headerOffers?.offer_bb_multiplier_point}
          </Text>
        </Box>
      )}
      {headerOffers?.points_special_retail_text && (
        <Box
          as="div"
          className="offerstop bg-brandBlack flex flex-row items-center justify-center xs:gap-1 gap-[2px] rounded-t-[12px] min-h-[32px]"
        >
          <ImageWrapper
            src={headerOffers?.points_special_retail_src}
            width={16}
            height={16}
            className=""
            alt="scene plus image"
          />
          <Text
            as="span"
            className="count text-brandWhite font-bold xs:text-body text-sm"
          >
            {headerOffers?.points_special_retail_text}
          </Text>
          <Text
            as="span"
            className="bg-purple300 xs:text-body text-sm inline-flex text-brandWhite px-[6px] font-bold items-center rounded-tl-[5px] max-h-[18px] rounded-br-[5px]"
          >
            {headerOffers?.points_special_retail_point}
          </Text>
          <Text as="span" className="count text-brandWhite xs:text-body text-sm">
            {headerOffers?.points_special_retail_sign}
          </Text>
          <Text
            as="span"
            className="text-brandWhite inline-flex font-semibold xs:text-body text-sm"
          >
            {headerOffers?.points_special_retail_price}
            <Text as="sup" className="text-xxs top-[6px] mx-[2px]">
              {headerOffers?.points_special_retail_suptext}
            </Text>{" "}
            {headerOffers?.points_special_retail_eatext}
          </Text>
        </Box>
      )}
      {headerOffers?.points_dollar_plus_off_text && (
        <Box
          as="div"
          className="offerstop bg-brandBlack flex flex-row items-center justify-center  xs:gap-1 gap-[2px] rounded-t-[12px] min-h-[32px]"
        >
          <ImageWrapper
            src={headerOffers?.points_dollar_plus_off_src}
            width={16}
            height={16}
            className=""
            alt="scene plus image"
          />
          <Text
            as="span"
            className="count text-brandWhite font-bold xs:text-body text-sm"
          >
            {headerOffers?.points_dollar_plus_off_text}
          </Text>
          <Text
            as="span"
            className="bg-purple300 xs:text-body text-sm inline-flex text-brandWhite px-[4px] font-bold items-center rounded-tl-[5px] max-h-[18px] rounded-br-[5px]"
          >
            {headerOffers?.points_dollar_plus_off_point}
          </Text>
          <Text as="span" className="count text-brandWhite xs:text-body text-sm">
            {headerOffers?.points_dollar_plus_off_sign}
          </Text>
          <Text
            as="span"
            className="bg-yellow150 text-brandBlack inline-flex xs:text-body text-sm px-[4px] rounded-tl-[5px] rounded-br-[5px] h-[20px] max-h-[18px] items-center font-bold"
          >
            {headerOffers?.points_dollar_plus_off_save}
          </Text>
          <Text
            as="span"
            className="text-brandWhite inline-flex font-semibold xs:text-body text-sm"
          >
            {headerOffers?.points_dollar_plus_off_price}
            <Text as="sup" className="text-xxs top-[6px] mx-[2px]">
              {headerOffers?.points_dollar_plus_off_sup}
            </Text>
          </Text>
        </Box>
      )}
      {headerOffers?.dollar_off_plus_retail_save && (
        <Box
          as="div"
          className="offerstop bg-brandBlack flex flex-row items-center justify-center gap-[2px] rounded-t-[8px] min-h-[32px]"
        >
          <Text
            as="span"
            className="bg-yellow150 text-brandBlack mr-[2px] inline-flex xs:text-body text-sm px-[3px] rounded-tl-[5px] rounded-br-[5px] h-[20px] max-h-[18px] items-center font-bold"
          >
            {headerOffers?.dollar_off_plus_retail_save}
          </Text>
          <Text
            as="span"
            className="text-brandWhite inline-flex font-bold xs:text-body text-sm"
          >
            {headerOffers?.dollar_off_plus_retail_price}
          </Text>
          <Text
            as="span"
            className="text-brandWhite mr-[2px] font-normal xs:text-body text-sm"
          >
            {headerOffers?.dollar_off_plus_retail_seprater}
          </Text>
          <Text
            as="span"
            className="text-brandWhite inline-flex font-bold xs:text-body text-sm"
          >
            {headerOffers?.dollar_off_plus_retail_eatext}
          </Text>
        </Box>
      )}
      {headerOffers?.percent_off_special_retail_save && (
        <Box
          as="div"
          className="offerstop bg-brandBlack flex flex-row items-center justify-center gap-[2px] rounded-t-[8px] min-h-[32px]"
        >
          <Text
            as="span"
            className="bg-yellow150 text-brandBlack mr-[2px] inline-flex xs:text-body text-sm px-[3px] rounded-tl-[5px] rounded-br-[5px] h-[20px] max-h-[18px] items-center font-bold"
          >
            {headerOffers?.percent_off_special_retail_save}
          </Text>
          <Text
            as="span"
            className="text-brandWhite inline-flex font-bold xs:text-body text-sm"
          >
            {headerOffers?.percent_off_special_retail_price}
            <Text as="sup" className="text-xxs top-[6px]">
              {headerOffers?.percent_off_special_retail_percent}
            </Text>
          </Text>
          <Text
            as="span"
            className="text-brandWhite font-normal xs:text-body text-sm"
          >
            {headerOffers?.percent_off_special_retail_seprater}
          </Text>
          <Text
            as="span"
            className="text-brandWhite inline-flex font-bold xs:text-body text-sm"
          >
            {headerOffers?.percent_off_special_retail_eatext}
          </Text>
        </Box>
      )}
    </>
  );
}
