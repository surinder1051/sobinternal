"use client";
import React, { useState } from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import EmblaSlider from "@/components/EmblaSlider";
import ImageWrapper from "@/components/ImageWrapper";
import "@/styles/emblaShopSlider.css";
import FeaturedOffersCard from "../_components/JustForYouCards/FeaturedOffersCard";
import OffersDetailSlider from "../_components/OfferDetailsSlider/OfferDetailsSlider";
import {
  useAppSelector,
  useEffect,
  useMemo,
} from "@/utils/hooks/reactUseCustomHooks";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { getUnixTime } from "date-fns";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import { algolia } from "@/services/algolia";
import GroupOffers from "../GroupOffers";
import useWindowSize from "@/utils/hooks/useWindowSize";
import { getAlcoholStoreFilter } from "@/helpers/productsFilterHelper";
import { getPromotionsAlgoliaFilter } from "@/helpers/useCommonFunctions";

export default function FeaturedOffersSlider({
  headingParam,
  activeOffers,
  addedToListOffers,
  openDialog,
  isHash,
  onVisibilityChange,
}: any & { headingParam?: any }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [posOfferData, setPosOfferData] = useState<any>([]);
  const [featuredOffer, setFeaturedOffer]= useState<any>([]);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [groupOffers, setGroupOffers] = useState<any>([]);
  const { storeID, storeRegion } = useStoreDetails();
  const { width } = useWindowSize();

  const fetchData = async () => {
    const commonFilter = `${getAlcoholStoreFilter(storeID, storeRegion)} AND ${getPromotionsAlgoliaFilter()}`;
    const multiQueries = activeOffers.map((offer: any) => ({
      indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
      filters: `storeId:${storeID} AND ${commonFilter} AND promotions.posOfferID:${offer.offerId}`,
    }));
    try {
      const { results }: any = await algolia.multiIndexSearch(multiQueries);
      const offerData: any = {};
      for (const [index, result] of results.entries()) {
        const offerId = activeOffers[index]?.offerId;
        const hits = result?.hits;
        const promotion = hits[0]?.promotions?.[0];
        if (promotion?.posOfferID === offerId) {
          offerData[offerId] = hits;
        }
      }
      setPosOfferData(offerData);
    } catch (err: any) {
      console.log("error:", err);
    }
  };

  useEffect(() => {
    if (storeID && activeOffers?.length > 0) {
      fetchData();
    }
  }, [activeOffers]);

  const favouriteList: any = useAppSelector(
    (state) => state?.favouriteProductSlice
  );
  const managementListData: any = useAppSelector(
    (state) => state?.manageListSlice
  );

  return (
    <>
      <Box as="div">
        {activeOffers?.length > 0 ? (
          <EmblaSlider
            align="center"
            options={{ loop: true, align: "start", dragFree: true }}
            slidesPerView={{
              base: 1.2,
              xsm: 2.1,
              sm: 2.2,
              md: 3.2,
              lg: 3.2,
              xl: 4,
              xml: 5,
              xxl: 5,
            }}
            slidesToScroll={{
              base: 1,
              xsm: 2,
              sm: 2,
              md: 3,
              lg: 3,
              xl: 4,
              xml: 5,
              xxl: 5,
            }}
            showControls={true}
            thumbnails={false}
            className="embla_featuredOfferSlider"
          >
            {activeOffers?.map((offer: any, index: number) => {
              const obj = addedToListOffers?.find(
                (addedOffer: any) => addedOffer?.offer_id === offer?.offerId || addedOffer?.offerId === offer?.offerId
              );
              return (
                <Box
                  as="div"
                  id={offer?.id}
                  className="px-[0px] offersinner mb-[0px] w-full rounded-[12px] bg-white flex items-stretch h-full"
                  key={offer.regionalFlag + index}
                  onClick={() => setSelectedIndex(index)}
                >
                  <Box as="div" className="offerCarousal w-full">
                    <FeaturedOffersCard
                      headingParam={headingParam}
                      featuredCardData={offer}
                      offerAddedInList={obj ? 1 : 0}
                      isHash={isHash}
                      openDialog={openDialog}
                      onVisibilityChange={onVisibilityChange}
                      posOfferData={posOfferData}
                      setIsPanelOpen={setIsPanelOpen}
                      setGroupOffers={setGroupOffers}
                      setIsOpen={setIsOpen}
                      setFeaturedOffer={setFeaturedOffer}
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
      {isOpen && activeOffers?.length && width <= 576 && (
        <Box as="div" className="my-12">
          <OffersDetailSlider
            activeOffers={activeOffers}
            selectedIndex={selectedIndex}
            setIsOpen={setIsOpen}
            isHash={isHash}
            headingParam={headingParam}
            openDialog={openDialog}
            onVisibilityChange={onVisibilityChange}
            addedToListOffers={addedToListOffers}
            posOfferData={posOfferData}
            setIsPanelOpen={setIsPanelOpen}
            setGroupOffers={setGroupOffers}
            setFeaturedOffer={setFeaturedOffer}
            isOpen={isOpen}
          />
        </Box>
      )}
      {isPanelOpen && (
        <GroupOffers
          posOfferData={groupOffers}
          isPanelOpen={isPanelOpen}
          setIsPanelOpen={setIsPanelOpen}
          offers={featuredOffer}
        />
      )}
    </>
  );
}
