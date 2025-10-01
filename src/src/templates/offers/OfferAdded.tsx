"use client";
import {
  useState,
  useEffect,
  useAppSelector,
} from "@/utils/hooks/reactUseCustomHooks";
import { useAppDispatch } from "@/utils/hooks/reactUseCustomHooks";
import { Box, Button, Columns, Row } from "@dxp-feed/ui";
import { Text } from "@dxp-feed/ui/Text";
import AddedShoppingListOffers from "./ShopingListOffers/AddedShopingListOffers";
import { getOffersFromList } from "@/services/mulesoft";
import UserLoggedInFallback from "../home/_components/FallbackLayout/UserLoggedInFallback";
import { useLogin } from "@/helpers/useCommonFunctions";
import { sceneStatesTrigger } from "@/utils/redux/gigya/scene";
import { useGigya } from "@dxp-feed/gigya";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";

export default function OfferAdded({ Uid, scene, openDialog }: any) {
  console.log("Uid", Uid);

  const [favouriteOffers, setfavouriteOffers] = useState<any>(null);
  const [basketBuilderOffers, setBasketBuilderOffers] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { loadLogin } = useLogin();
  const dispatch = useAppDispatch();
  const { gigya, isLoaded } = useGigya();
  const { favOffers } = useAppSelector((state) => state.favoirateOffersSlice);

  const gigyaToken = useGigyaAccountInfo();

  useEffect(() => {
    fetchSceneData();
  }, [Uid, favOffers]);

  const fetchSceneData = async () => {
    setLoading(true);
    try {
      setfavouriteOffers(favOffers?.favouriteOffers);
      setBasketBuilderOffers(favOffers?.basketBuilderOffers);
    } catch (error) {
      console.error("Error fetching scene data:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {Uid && (
        <Box
          as="div"
          className="bg-grey100 py-[24px] px-[16px] w-full max-w-[1018px] rounded-[12px] mt-5 relative"
        >
          <Text
            as="h3"
            className="font-sans font-extraBold text-xl 3xs:text-2xl leading-normal  mb-[20px] flex w-full justify-between gap-2"
          >
            Scene+ Offers Added By You
            {!loading && favouriteOffers?.length > 0 && (
              <Text
                as="span"
                className="text-body font-normal  whitespace-nowrap pt-[5px]"
              >
                {favouriteOffers?.length} offers
              </Text>
            )}
          </Text>

          <Text as="p" className="mb-[24px]">
            Don’t forget to redeem your loaded Scene+ offers in store. Check
            offer details for redemption instructions.
          </Text>

          {!scene?.cardNumber ? (
            <Box
              as="div"
              className="mt-6 relative z-0 [&>.manage-list]:h-[200px] md:[&>.manage-list]:h-[250px] xl:[&>.manage-list]:h-[220px]"
            >
              <UserLoggedInFallback
                title="Add your Scene+ Card to add your personalized Scene+ offers to your shopping list."
                description=""
                actionOneText="Add Scene+ Card"
                actionOne={() =>
                  dispatch(
                    sceneStatesTrigger({
                      popupType: "addCard",
                      suppression: false,
                    })
                  )
                }
              />
            </Box>
          ) : loading ? (
            <Text as="p" className="mb-[24px] text-gray-500">
              Loading offers...
            </Text>
          ) : (
            <>
              <AddedShoppingListOffers
                offersCart={favouriteOffers}
                setfavouriteOffers={setfavouriteOffers}
                isAutomaticOrder={false}
                openDialog={openDialog}
              />
            </>
          )}
        </Box>
      )}

      <Box
        as="div"
        className="bg-grey100 py-[24px] px-[16px] w-full max-w-[1018px] rounded-[12px] mt-5"
        role="contentinfo"
        // id="auto_added_offers"
      >
        <Text
          as="h3"
          id="auto_added_offers"
          className="font-sans font-extraBold text-xl 3xs:text-2xl leading-normal mb-[20px] flex w-full justify-between gap-2"
        >
          Other Eligible Scene+ Offers
          {!loading && Uid && basketBuilderOffers?.length > 0 && (
            <Text
              as="span"
              className="text-body font-normal whitespace-nowrap pt-[5px]"
            >
              {basketBuilderOffers?.length} offers
            </Text>
          )}
        </Text>

        {loading ? (
          <Text as="p" className="mb-[24px] text-gray-500">
            Loading offers...
          </Text>
        ) : (
          <>
            <Row>
              <Columns className="col-12 col-md-10">
                {!Uid && (
                  <Box as="div" className="flex items-center mb-6">
                    <Text as="p" className="">
                      Login to view and add more Scene+ offers to your shopping
                      list!
                    </Text>
                  </Box>
                )}
              </Columns>
              {!Uid && (
                <Columns className="col-12 col-md-2 mb-[28px] md:mb-0 flex flex-col items-start md:items-end justify-start">
                  <Button
                    variant="primary"
                    className="font-normal border-[1px] !text-body  px-[24px]"
                    onClick={() => loadLogin("login")}
                    aria-label="Login"
                  >
                    Login
                  </Button>
                </Columns>
              )}
            </Row>
            <Row>
              <Columns className="col-12 col-md-10">
                <Text as="p" className="mb-[24px]">
                  You could earn more Scene+ points and enjoy greater savings by
                  taking advantage of these offers.
                </Text>
              </Columns>
            </Row>
            {basketBuilderOffers && (
              <AddedShoppingListOffers
                offersCart={basketBuilderOffers}
                isAutomaticOrder={true}
              />
            )}
          </>
        )}
      </Box>
    </>
  );
}
