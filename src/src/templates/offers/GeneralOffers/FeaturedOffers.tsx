import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import FeaturedOffersCard from "../_components/GeneralOffers/FeaturedOffersCard";
import TermsOffersCard from "../_components/GeneralOffers/TermOffersCard";

export default function FeaturedOffers({ filteredOffers }: any) {

  return (
    <Box as="div" className="p-0">
      <Text
        as="h2"
        className="font-bold mb-3 md:mb-4 lg:mb-6 block text-2xl font-sans"
      >
        Featured Offers
      </Text>

      {filteredOffers.length > 0 ? (
        <Box as="div" className="">
          <Box
            as="div"
            className="grid grid-cols-1 2xs:grid-cols-2 md:grid-cols-3 2lg:grid-cols-4 xl::grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-5 gap-2 xs:gap-4 lg:gap-6 mb-6"
          >
            {filteredOffers.length &&
              filteredOffers
                ?.slice(0, 5)
                ?.map((featuredOffers: any, index: number) => (
                  <Box
                    as="div"
                    className="px-[0px] shadow-cardShadow offersinner mb-[0px] w-full rounded-[12px] bg-brandWhite"
                    key={featuredOffers.alt + index}
                  >
                    {featuredOffers.offer_terms ? (
                      <TermsOffersCard TermsOffers={featuredOffers} />
                    ) : (
                      <FeaturedOffersCard featuredOffers={featuredOffers} />
                    )}
                  </Box>
                ))}
          </Box>
        </Box>
      ) : (
        <Text
          as="div"
          className="text-center text-gray-600 text-lg font-semibold py-12"
        >
          No data found.
        </Text>
      )}
    </Box>
  );
}
