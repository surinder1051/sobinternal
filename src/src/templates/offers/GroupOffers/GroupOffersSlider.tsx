"use client";
import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import EmblaSlider from "@/components/EmblaSlider";
import ImageWrapper from "@/components/ImageWrapper";
// import "@/styles/emblaShopSlider.css";
import FeaturedOffersCard from "../_components/JustForYouCards/FeaturedOffersCard";

export default function GroupOffersSlider({
  activeOffers,
  addedToListOffers,
  openDialog,
  isHash,
}: any) {
  console.log("offersslider", activeOffers, addedToListOffers);
  return (
    <>
      <Box as="div">
        {activeOffers?.length > 0 ? (
          <EmblaSlider
            align="center"
            options={{ loop: true, align: "start", dragFree: true }}
            slidesPerView={{ base: 5, sm: 2, md: 3, lg: 3, xl: 5, xxl: 5 }}
            slidesToScroll={{
              base: 5,
              sm: 2,
              md: 4,
              lg: 4, // Ensure it scrolls 4 slides on large screens
              xl: 5,
              xxl: 5,
            }}
            showControls={true}
            thumbnails={false}
            className="embla_ExclusiveSlider GroupOffersSlider"
          >
            {activeOffers?.slice(0, 15).map((offer: any, index: number) => {
              const obj = addedToListOffers?.find(
                (addedOffer: any) => addedOffer?.offer_id === offer?.offerId
              );
              return (
                <Box
                  as="div"
                  id={offer?.id}
                  className="px-[0px] offersinner mb-[0px] w-full rounded-[12px] bg-white flex flex-col items-stretch h-full"
                  key={offer.regionalFlag + index}
                >
                  <Box as="div" className="offerCarousal w-full">
                    <FeaturedOffersCard
                      featuredCardData={offer}
                      offerAddedInList={obj ? 1 : 0}
                      isHash={isHash}
                      openDialog={openDialog}
                    />
                  </Box>
                  <Box as="div" className="offerCarousal w-full">
                    <FeaturedOffersCard
                      featuredCardData={offer}
                      offerAddedInList={obj ? 1 : 0}
                      isHash={isHash}
                      openDialog={openDialog}
                    />
                  </Box>
                </Box>
              );
            })}
          </EmblaSlider>
        ) : (
          <Box
            as="div"
            className="relative flex w-full items-center justify-center p-0 m-0"
          >
            <Box
              as="div"
              className="w-full bg-[url(/offers/just-for-you-bg.png)] grayscale bg-cover bg-no-repeat h-full min-h-[180px] md:min-h-[200px] lg:min-h-[250px] opacity-55"
            ></Box>
            <Box
              as="div"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 35%)",
              }}
              className="absolute  w-full h-[180px] md:h-[220] xl:h-[250px] flex overflow-hidden justify-center items-center "
            >
              <Text
                as="div"
                className="text-center text-black  py-0 absolute text-sm sm:text-xl xl:text-3xl font-extrabold mb-0"
              >
                <ImageWrapper
                  className="w-full max-w-[20px] 2lg:max-w-[30px] xl:max-w-[58px] mx-auto mb-2 xl:mb-[26px]"
                  src={"/offers/just-for-you-percent-img.svg"}
                  width={58}
                  height={58}
                  alt=""
                />
                No offers available.
              </Text>
            </Box>
          </Box>
        )}
      </Box>{" "}
    </>
  );
}
