import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import FavoriteButton from "@/components/FavoriteButton";
import AnimatedQuantityButton from "@/components/QuantityButton";
import OffersCardHeader from "./OffersCardHeader";
import {
  addDataLayerProductToFavourite,
  addDataLayerProductToList,
  dataLayerRemoveFormList,
} from "@/helpers/dataLayer";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import { getUTMParameter } from "@/helpers/getUTMParameters";
import { useAppSelector, useState } from "@/utils/hooks/reactUseCustomHooks";
import ImageWrapper from "@/components/ImageWrapper";

export default function FeaturedOffersCard({ featuredOffers }: any) {
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
  const [isFavorite, setIsFavorite] = useState(false);
  const handleFavoriteToggle = (newFavoriteState: any) => {
    addDataLayerProductToFavourite({
      event: "add_to_favorite",
      product_name: featuredOffers.description,
      list_name: " ",
      item_list_name: "Favourites",
      page_title: document.title,
      item: "Product"
    });
    setIsFavorite(newFavoriteState);
  };
  return (
    <Box as="div">
      <OffersCardHeader headerOffers={featuredOffers} />
      <Box
        as="div"
        className="imagemid relative items-center justify-center p-[16px]"
      >
        <Text as="p" className="absolute text-sm text-grey700 top-[2px]">
          Offer Expires <strong>Dec 20</strong>
        </Text>
        <ImageWrapper
          src={featuredOffers.src}
          width={188}
          height={120}
          className="mx-auto object-contain h-[120px]"
          alt={featuredOffers.alt ?? ""}
        />

        <Box
          as="div"
          className="right absolute right-[10px] top-[15px] h-full items-end justify-between flex flex-col z-0"
        >
          <Box as="div" className="top-0">
            <FavoriteButton
              isUserLoggedOut={false}
              favouriteStatus={isFavorite}
              onFavoriteToggle={handleFavoriteToggle}
              itemDetail={featuredOffers}
            />
          </Box>
          <Box as="div" className="bottom-0">
            {featuredOffers?.add_to_cart && (
              <AnimatedQuantityButton
                className="text-right"
                maxQuantity={1}
                clickCallbackHandler={(quantity) => {
                  if (quantity == 0) {
                    dataLayerRemoveFormList({
                      event: "remove_product_from_list",
                      product_name: featuredOffers.description,
                      item_list_name: " ",
                      page_title: document.title,
                      offer_tag: "",
                    });

                    sendSalesforceInteraction({
                      name: "cartItem",
                      banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
                      cartItemStatus: "Remove Item from List",
                      currency: "$",
                      price: featuredOffers?.sale_price ?? 0,
                      quantity: quantity,
                      catalogObjectId: "",
                      cartEventId: "",
                      catalogObjectType: "",
                      isAnonymous: Uid ? 0 : 1,
                      gigyaUid: Uid,
                      screenName: window.location.href,
                      screenClass: document.title,
                      utmSource: getUTMParameter("utm_source"),
                      utmMedium: getUTMParameter("utm_medium"),
                      utmCampaign: getUTMParameter("utm_campaign"),
                    });
                  } else {
                    addDataLayerProductToList({
                      event: "add_products_to_list",
                      product_name: featuredOffers.description,
                      list_name: "Featured Offers",
                      item_list_name: "",
                      page_title: document.title,
                      offer_tag: "",
                    });
                    sendSalesforceInteraction({
                      name: "cartItem",
                      banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
                      cartItemStatus: "Add Item to List",
                      currency: "$",
                      price: featuredOffers?.sale_price ?? 0,
                      quantity: quantity,
                      catalogObjectId: "",
                      cartEventId: "",
                      catalogObjectType: "",
                      isAnonymous: Uid ? 0 : 1,
                      gigyaUid: Uid,
                      screenName: window.location.href,
                      screenClass: document.title,
                      utmSource: getUTMParameter("utm_source"),
                      utmMedium: getUTMParameter("utm_medium"),
                      utmCampaign: getUTMParameter("utm_campaign"),
                    });
                  }
                }}
              />
            )}
          </Box>
          
        </Box>
         {/* for save and doller off with sup */}
       {/* <Box as="div" className="absolute left-[10px] bottom-0 bg-orange250 border-yellow150 border-[4px] rounded-[50%] w-[70px] h-[70px] flex items-center justify-center flex-col">
          <Text as="span" className="bg-yellow150 text-brandBlack inline-flex items-center font-semibold uppercase text-sm px-[2px] rounded-tl-[5px] rounded-br-[5px]">SAVE</Text>
          <Text as="span" className="pt-[1px] text-brandWhite inline-flex font-semibold text-body">$99<Text as="sup" className="text-xxs top-[8px] ml-[2px] mr-[4px]">.99</Text></Text>
        </Box> */}

        {/* for save and % off */}
        {/* <Box as="div" className="absolute left-[10px] bottom-0 bg-orange250 border-yellow150 border-[4px] rounded-[50%] w-[70px] h-[70px] flex items-center justify-center flex-col">
          <Text as="span" className="bg-yellow150 text-brandBlack inline-flex items-center font-semibold text-sm px-[2px] rounded-tl-[5px] rounded-br-[5px] uppercase">SAVE</Text>
          <Text as="span" className="pt-[0px] mb-[-6px] text-brandWhite inline-flex font-bold text-md">35%</Text>
        </Box>  */}

         {/* for save and % off */}
        {/* <Box as="div" className="absolute left-[10px] px-[10px] bottom-0 bg-orange250 rounded-[50%] w-[65px] h-[65px] flex items-center justify-center flex-col">
          <Text as="span" className="text-yellow150 flex justify-start w-full items-start text-left font-semibold text-sm leading-3">new</Text>
          <Text as="span" className="pt-[0px] text-brandWhite w-full flex font-bold text-sm uppercase leading-3">LOWER</Text>
          <Text as="span" className="pt-[0px] text-brandWhite w-full flex justify-end font-bold text-sm uppercase leading-3">PRICE</Text>
        </Box> */}

        {/* for buy 5 get 1 */}
        {/* <Box as="div" className="absolute left-[10px] bottom-0 bg-orange250 border-yellow150 border-[4px] rounded-[50%] w-[70px] h-[70px] flex items-center justify-center flex-col">
          <Text as="span" className="text-brandWhite flex justify-center w-full items-center font-semibold text-sm">BUY 5</Text>
          <Text as="span" className="pt-[0px] text-yellow150 w-full flex items-center justify-center font-semibold text-md uppercase leading-3">GET 1</Text>
        </Box> */}

        {/* for buy more save more */}
        {/* <Box as="div" className="absolute left-[10px] bottom-0 bg-orange250 border-yellow150 border-[4px] rounded-[50%] w-[70px] h-[70px] flex items-center justify-center flex-col">
          <Text as="span" className="text-yellow150 flex justify-center w-full items-center font-semibold text-sm uppercase leading-3">BUY</Text>
          <Text as="span" className="text-brandWhite flex justify-center w-full items-center font-semibold text-sm uppercase leading-3">MOre</Text>
          <Text as="span" className="text-yellow150 flex justify-center w-full items-center font-semibold text-sm uppercase leading-3">Save</Text>
          <Text as="span" className="text-brandWhite flex justify-center w-full items-center font-semibold text-sm uppercase leading-3">More</Text>
        </Box> */}

        {/* for bogo off*/}
        <Box as="div" className="absolute left-[10px] bottom-0 bg-orange250 border-yellow150 border-[4px] rounded-[50%] w-[60px] h-[60px] flex items-center justify-center flex-col">
          <Text as="span" className="mt-[4px] bg-yellow150 text-brandBlack inline-flex items-center font-semibold uppercase text-xs px-[2px] rounded-tl-[5px] rounded-br-[5px]">BOGO</Text>
          <Text as="span" className="pt-[0px] text-brandWhite inline-flex font-bold text-md">$2</Text>
        </Box>
      </Box>
      <Box as="div" className="bottom p-[16px] mt-[6px]">
        <Text as="h4" className="text-red200 text-base font-bold">
          {featuredOffers.price}{" "}
          <Text as="span" className="text-brandBlack">
            <del>{featuredOffers.sale_price}</del>
          </Text>
        </Text>
        <Text
          as="p"
          className="text-sm font-normal text-brandBlack pt-[4px] pb-[8px]"
        >
          {featuredOffers.weight}
        </Text>
        <Text as="p" className="text-sm text-brandBlack py-[0px] font-semibold">
          {featuredOffers.title}
        </Text>
        <Text
          as="p"
          className="text-body font-normal text-brandBlack pt-[4px] pb-[0px]"
        >
          {featuredOffers.description}
        </Text>
      </Box>
    </Box>
  );
}
