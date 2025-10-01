import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import ShoppingOfferCart from "@/templates/offers/_components/ShoppingListOffer/ShoppingOfferCartTab";
import {
  useAppSelector,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { Button } from "@dxp-feed/ui";
import { useRouter, useSearchParams } from "next/navigation";

import GroupOffers from "../GroupOffers";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import { getAlcoholStoreFilter } from "@/helpers/productsFilterHelper";
import { getPromotionsAlgoliaFilter } from "@/helpers/useCommonFunctions";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import useWindowSize from "@/utils/hooks/useWindowSize";
import { algolia } from "@/services/algolia";
import OffersDetailSlider from "../_components/OfferDetailsSlider/OfferDetailsSlider";

export default function AddedShoppingListOffers({
  offersCart,
  setfavouriteOffers = () => {},
  isAutomaticOrder,
  openDialog,
}: any) {
  const [offers, setOffers] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { loggedIn: userLoggedIn } = useAppSelector(
    (state) => state.gigyaslice
  );
  const [posOfferData, setPosOfferData] = useState<any>([]);
  const [featuredOffer, setFeaturedOffer] = useState<any>([]);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [groupOffers, setGroupOffers] = useState<any>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const searchParams = useSearchParams();
  const isHash = [...searchParams.keys()].includes("hash");
  const { storeID, storeRegion } = useStoreDetails();
  const { width } = useWindowSize();
  const fetchData = async () => {
    const commonFilter = `${getAlcoholStoreFilter(storeID, storeRegion)} AND ${getPromotionsAlgoliaFilter()}`;
    const multiQueries = offersCart.map((offer: any) => ({
      indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
      filters: `storeId:${storeID} AND ${commonFilter} AND promotions.posOfferID:${offer.offerId}`,
    }));
    try {
      const { results }: any = await algolia.multiIndexSearch(multiQueries);
      const offerData: any = {};
      for (const [index, result] of results.entries()) {
        const offerId = offersCart[index]?.offerId;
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
    if (storeID && offersCart?.length > 0) {
      fetchData();
    }
  }, [storeID]);

  useEffect(() => {
    if (offersCart) {
      const offers = [];
      for (const offer of offersCart) {
        if (offer) {
          offers.push(JSON.parse(offer.offer_description));
        }
      }
      setOffers(offers);
      setLoading(false);
    } else {
      setOffers([]);
      setLoading(false);
    }
  }, [offersCart]);
  return (
    <>
      {loading ? (
        <Text
          as="div"
          className="text-center text-gray-600 text-lg font-semibold py-12"
        >
          Loading offers...
        </Text>
      ) : offers?.length > 0 ? (
        <Box as="div">
          <Box
            as="div"
            className="grid grid-cols-1 4xs:grid-cols-2 2xs:grid-cols-2 md:grid-cols-3 2lg:grid-cols-4 2xl:grid-cols-4 gap-4 mb-6 md:mr-13 "
          >
            {offers.map((offer: any, index: number) => (
              <Box
                as="div"
                id={offer?.id}
                className="px-[0px] offersinner mb-[0px] w-full rounded-[12px] bg-brandWhite flex items-stretch"
                key={index}
                onClick={() => setSelectedIndex(index)}
              >
                <ShoppingOfferCart
                  offerResponse={offer}
                  setfavouriteOffers={setfavouriteOffers}
                  isAutomaticOrder={isAutomaticOrder}
                  setLoading={setLoading}
                  openDialog={openDialog}
                  posOfferData={posOfferData}
                  setIsPanelOpen={setIsPanelOpen}
                  setGroupOffers={setGroupOffers}
                  setIsOpen={setIsOpen}
                  setFeaturedOffer={setFeaturedOffer}
                />
              </Box>
            ))}
          </Box>
        </Box>
      ) : (
        userLoggedIn && (
          <>
            <Text
              as="div"
              className="text-center text-gray-600 text-lg font-semibold py-12"
            >
              Make sure to check out the offers and add your favorite ones to
              your list so you don’t miss out on Scene+ points and great
              savings!
            </Text>

            <Button
              onClick={() => router.push("/offers")}
              className="mx-auto flex"
              aria-label="Check your Offers"
            >
              Check your Offers
            </Button>
          </>
        )
      )}
      {isOpen && offers?.length && width <= 576 && (
        <Box as="div" className="my-12">
          <OffersDetailSlider
            activeOffers={offers}
            selectedIndex={selectedIndex}
            setIsOpen={setIsOpen}
            isHash={isHash}
            openDialog={openDialog}
            addedToListOffers={offers}
            posOfferData={posOfferData}
            setIsPanelOpen={setIsPanelOpen}
            setGroupOffers={setGroupOffers}
            setFeaturedOffer={setFeaturedOffer}
            isOpen={isOpen}
            fromShoppingList={true}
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
