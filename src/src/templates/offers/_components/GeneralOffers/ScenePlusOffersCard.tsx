import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import FavoriteButton from "@/components/FavoriteButton";
import AnimatedQuantityButton from "@/components/QuantityButton";
import OffersCardHeader from "./OffersCardHeader";
import ImageWrapper from "@/components/ImageWrapper";

export default function ScenePlusOffersCard({ scenePlusOffers }: any) {
  return (
    <Box as="div">
      <OffersCardHeader headerOffers={scenePlusOffers} />
      <Box
        as="div"
        className="imagemid relative items-center justify-center p-[16px]"
      >
        <Text as="p" className="absolute text-sm text-grey700 top-[2px]">
          Offer Expires <strong>Dec 20</strong>
        </Text>
        <ImageWrapper
          src={scenePlusOffers?.src ?? ""}
          width={188}
          height={120}
          className="mx-auto object-contain h-[120px]"
          alt={scenePlusOffers?.alt ?? ""}
        />
        <Box
          as="div"
          className="right absolute right-[10px] top-[15px] h-full items-end justify-between flex flex-col z-0"
        >
          <Box as="div" className="top-0">
            {scenePlusOffers?.wishlist && <FavoriteButton />}
          </Box>
          <Box as="div" className="bottom-0">
            {scenePlusOffers?.add_to_cart && (
              <AnimatedQuantityButton className="text-right" maxQuantity={1} />
            )}
          </Box>
        </Box>
      </Box>
      <Box as="div" className="bottom p-[16px] mt-[6px]">
        <Text as="h4" className="text-[#FF0000] text-base font-bold">
          {scenePlusOffers.price} {" "}
          <Text as="span" className="text-brandBlack">
            <del>{scenePlusOffers.sale_price}</del>
          </Text>
        </Text>
        <Text
          as="p"
          className="text-sm font-normal text-brandBlack pt-[4px] pb-[8px]"
        >
          {scenePlusOffers.weight}
        </Text>
        <Text as="p" className="text-sm text-brandBlack py-[0px] font-semibold">
          {scenePlusOffers.title}
        </Text>
        <Text
          as="p"
          className="text-body font-normal text-brandBlack pt-[4px] pb-[0px]"
        >
          {scenePlusOffers.description}
        </Text>
      </Box>
    </Box>
  );
}
