import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import RedeemedOffersCard from "../_components/PastOffersCards/RedeemedOffersCard";
import { Button } from "@dxp-feed/ui";

export default function ReedmedOffers({
  redeemedOffers,
  setShowFiltersInMobileScreen,
  setShowSortDialog
}: any) {
  return (
    <Box as="div" className="p-0 pt-4">
      <Box className="flex gap-0 2xs:gap-2  flex-col 2xs:flex-row justify-between">
        <Box className="flex flex-col justify-between">
          <Text
            as="h2"
            className="font-bold mb-0 lg:mb-1 block text-2xl font-sans"
          >
            Redeemed Digital Offers
          </Text>
          <Text as="span" className="mb-3 md:mb-4 lg:mb-6 block text-base">
            Your Rewards, Already Claimed.
          </Text>
        </Box>
        <Box className="flex gap-2 lg:hidden items-end justify-end mb-3 xs:mb-3 md:mb-4 lg:mb-0">
          <Button
            variant="outlneWhite"
            onClick={() => setShowFiltersInMobileScreen(true)}
            // aria-label={`Filters ${filter.length > 0 && `(${filter.length})`}`}
            className="h-10 w-10 border bg-brandWhite border-grey350 font-light text-sm 2xs:text-body gap-1 2xs:gap-2">
            <Text
              as="span"
              className="icon-filter w-[18px] h-3 text-[12px] 2xs:w-[24px] 2xs:h-3 2xs:text-[12px] flex items-center justify-center text-grey950 mr-[4px]"
            >

            </Text>

          </Button>
          <Button
            variant="outlneWhite"
            onClick={() => setShowSortDialog(true)}
            // aria-label={getCurrentSortDisplayName()}
            className="h-10 w-10  border bg-brandWhite border-grey350 font-light text-[14px] gap-2 "
          >
            <Text
              as="span" className="demo-icon icon-swap w-[18px] h-[18px] text-[18px] flex items-center justify-center text-[#1C1B1F]"></Text>
          </Button>
        </Box>
      </Box>

      {redeemedOffers.length > 0 ? (
        <Box as="div" className="">
          <Box
            as="div"
            className="grid grid-cols-1 2xs:grid-cols-2 md:grid-cols-3 2lg:grid-cols-4 xl::grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-5 gap-2 xs:gap-4 lg:gap-6 mb-6"
          >
            {redeemedOffers?.map((redeemedOffer: any, index: number) => (
              <Box
                as="div"
                id={redeemedOffer?.id}
                className="px-[0px] offersinner mb-[0px] w-full rounded-[12px] bg-brandWhite flex items-stretch"
                key={redeemedOffer.regionalFlag + index}
              > 
                <RedeemedOffersCard RedeemedOffers={redeemedOffer} />
              </Box>
            ))}
          </Box>
        </Box>
      ) : (
        <Text
          as="div"
          className="text-center text-gray-600 text-lg font-semibold py-12"
        >
          Currently, there are no redeemed offers.
        </Text>
      )}
    </Box>
  );
}
