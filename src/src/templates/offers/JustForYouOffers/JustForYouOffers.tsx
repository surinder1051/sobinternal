import React from "react";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import JustForYouOffersCard from "../_components/JustForYouCards/JustForYouOffersCard";
import {
  useAppSelector,
  useEffect,
  useMemo,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { RootState } from "@/utils/redux/store";
import { dataLayerProductViewList } from "@/helpers/dataLayer";
import { usePagination } from "@dxp-feed/algolia";
import {
  extractTextFromHTML,
  ITabListOptions,
} from "./FeaturedOffersJustForYou";
import { removeEmptyElements } from "@/utils/cleanHTML";
import OffersDetailSlider from "../_components/OfferDetailsSlider/OfferDetailsSlider";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { getUnixTime } from "date-fns";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import { algolia } from "@/services/algolia";
import GroupOffers from "../GroupOffers";
import useWindowSize from "@/utils/hooks/useWindowSize";
import { getAlcoholStoreFilter } from "@/helpers/productsFilterHelper";
import { getPromotionsAlgoliaFilter } from "@/helpers/useCommonFunctions";

// Use React.memo to avoid unnecessary re-renders of the entire JustForYouOffers component
const JustForYouOffers = React.memo(
  ({
    justForYouOffers,
    addedToListOffers,
    openDialog,
    isHash,
    aemData,
  }: any) => {
    const { loggedIn: userLoggedIn } = useAppSelector(
      (state: RootState) => state.gigyaslice
    );

    const [isOpen, setIsOpen] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const { currentRefinement } = usePagination();
    const { width } = useWindowSize();
    useEffect(() => {
      // Reset tracking when refinement changes
      setVisibleItems(new Set());
      setPendingItems(new Set());
      setIsAllOffersCapture(false);
      setLastSentItems(new Set());
    }, [currentRefinement]);

    const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
    const [pendingItems, setPendingItems] = useState<Set<string>>(new Set());
    const [isAllOffersCapture, setIsAllOffersCapture] = useState(false);
    const [lastSentItems, setLastSentItems] = useState<Set<string>>(new Set());
    const [titleDescription, setTitleDescription] = useState<ITabListOptions>({
      description: "",
      title: "",
    });
    const [posOfferData, setPosOfferData] = useState<any>([]);
    const [justFofYouOffer, setJustForYouOffer]= useState<any>([]);
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [groupOffers, setGroupOffers] = useState<any>([]);
    const { storeID, storeRegion } = useStoreDetails();

    const managementListData: any = useAppSelector(
      (state) => state?.manageListSlice
    );

    const favouriteList: any = useAppSelector(
      (state) => state?.favouriteProductSlice
    );

    const handleVisibilityChange = (item: any, isVisible: boolean) => {
      const itemString = JSON.stringify(item);

      if (isAllOffersCapture) return;

      if (isVisible) {
        setVisibleItems((prev) => {
          const newVisible = new Set(prev);
          newVisible.add(itemString);
          return newVisible;
        });
        setPendingItems((prev) => {
          const newPending = new Set(prev);
          newPending.delete(itemString);
          return newPending;
        });
      } else {
        setPendingItems((prev) => {
          const newPending = new Set(prev);
          newPending.add(itemString);
          return newPending;
        });
        setVisibleItems((prev) => {
          const newVisible = new Set(prev);
          newVisible.delete(itemString);
          return newVisible;
        });
      }
    };

    useEffect(() => {
      if (isAllOffersCapture || visibleItems.size === 0) return;
      const newItems = new Set(
        [...visibleItems].filter((x) => !lastSentItems.has(x))
      );
      if (newItems.size > 0) {
        const personalizedOffer = Array.from(newItems).map(
          (item, index: number) => {
            const parsed = JSON.parse(item);
            const { item_name } = parsed;
            const parsedItemName = removeEmptyElements(item_name);

            return {
              ...parsed,
              item_name: parsedItemName,
              index: index + 1,
              item_list_name: "Personalized Offers",
              item_list_id: "5",
            };
          }
        );
        dataLayerProductViewList({
          event: "view_item_list",
          ecommerce: {
            item_list_name: "Personalized Offers",
            item_list_id: "5",
            items: personalizedOffer,
          },
        });
        setLastSentItems((prev) => new Set([...prev, ...newItems]));
      }
      if (visibleItems.size === justForYouOffers?.length) {
        setIsAllOffersCapture(true);
      }
    }, [
      visibleItems,
      isAllOffersCapture,
      justForYouOffers?.length,
      lastSentItems,
    ]);

    useEffect(() => {
      const tabItems =
        aemData?.[":items"]?.["root"]?.[":items"]?.["container"]?.[":items"]?.[
          "container"
        ]?.[":items"]?.["offertabs"]?.[":items"]?.["item_1743443068456"]?.[
          ":items"
        ]?.["columncontrol_copy_c"]?.[":items"]?.["column-2"]?.[":items"];
      const options = {
        title:
          tabItems?.["sectionheadinglink"]?.["heading"] ??
          "Your Loaded Offers at Sobeys",
        description: tabItems?.["sectionheadinglink"]?.["description"]
          ? extractTextFromHTML(
              tabItems?.["sectionheadinglink"]?.["description"]
            )
          : "Earn rewards and savings faster with your activated personalized offers",
      };
      setTitleDescription(options as ITabListOptions);
    }, [aemData]);

    const fetchData = async () => {
      const commonFilter = `${getAlcoholStoreFilter(storeID, storeRegion)} AND ${getPromotionsAlgoliaFilter()}`;
      const multiQueries = justForYouOffers.map((offer: any) => ({
        indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
        filters: `storeId:${storeID} AND ${commonFilter} AND promotions.posOfferID:${offer.offerId}`,
      }));
      try {
        const { results }: any = await algolia.multiIndexSearch(multiQueries);
        const offerData: any = {};
        for (const [index, result] of results.entries()) {
          const offerId = justForYouOffers[index]?.offerId;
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
      if (storeID && justForYouOffers?.length > 0) {
        fetchData();
      }
    }, [justForYouOffers]);

    return (
      <Box as="div" className="p-0">
        <Text
          as="span"
          className="font-bold mb-0 lg:mb-1 block text-2xl font-sans"
        >
          {titleDescription?.title}
        </Text>
        <Text as="span" className="mb-3 md:mb-4 lg:mb-6 block text-base"></Text>
        {justForYouOffers?.length > 0 ? (
          <Box as="div" className="">
            <Box
              as="div"
              className="grid grid-cols-1 4xs:grid-cols-2 md:grid-cols-3 2lg:grid-cols-4 xl::grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-5 gap-2 xs:gap-4 lg:gap-6 mb-6"
            >
              {justForYouOffers?.map((justForYouOffer: any, index: number) => {
                const obj = addedToListOffers?.find(
                  (addedOffer: any) =>
                    addedOffer?.offer_id === justForYouOffer?.offerId ||
                    addedOffer?.offerId === justForYouOffer?.offerId
                );
                return (
                  <Box
                    as="div"
                    id={justForYouOffer?.id}
                    className="px-[0px] offersinner mb-[0px] w-full rounded-[12px] bg-brandWhite flex items-stretch"
                    key={justForYouOffer.regionalFlag + index}
                    onClick={() => setSelectedIndex(index)}
                  >
                    <JustForYouOffersCard
                      headingParam={titleDescription?.title}
                      JustForYouOffers={justForYouOffer}
                      offerAddedInList={obj ? 1 : 0}
                      isHash={isHash}
                      openDialog={openDialog}
                      onVisibilityChange={handleVisibilityChange}
                      posOfferData={posOfferData}
                      setIsPanelOpen={setIsPanelOpen}
                      setGroupOffers={setGroupOffers}
                      setIsOpen={setIsOpen}
                      setJustForYouOffer={setJustForYouOffer}
                    />
                  </Box>
                );
              })}
            </Box>
          </Box>
        ) : (
          <Text
            as="div"
            className="text-center text-gray-600 text-lg font-semibold py-12"
          >
            No offers available.
          </Text>
        )}
        {isOpen && justForYouOffers?.length && width <= 576 && (
          <Box as="div" className="my-12">
            <OffersDetailSlider
              activeOffers={justForYouOffers}
              selectedIndex={selectedIndex}
              setIsOpen={setIsOpen}
              isHash={isHash}
              headingParam={titleDescription?.title}
              openDialog={openDialog}
              onVisibilityChange={handleVisibilityChange}
              addedToListOffers={addedToListOffers}
              posOfferData={posOfferData}
              setIsPanelOpen={setIsPanelOpen}
              setGroupOffers={setGroupOffers}
              setFeaturedOffer={setJustForYouOffer}
              isOpen={isOpen}
            />
          </Box>
        )}
        {isPanelOpen && (
          <GroupOffers
            posOfferData={groupOffers}
            isPanelOpen={isPanelOpen}
            setIsPanelOpen={setIsPanelOpen}
            offers={justFofYouOffer}
          />
        )}
      </Box>
    );
  }
);
export default JustForYouOffers;
