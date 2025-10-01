import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import OffersCardHeader from "@/templates/offers/_components/OffersCardHeader";
import { formatDay } from "@/utils/dateFormat";
import { Button } from "@dxp-feed/ui/Button";
import {
  useAppSelector,
  useRef,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { deleteOffersFromList } from "@/services/mulesoft";
import { RootState } from "@/utils/redux/store";
import ImageWrapper from "@/components/ImageWrapper";
import { useGigya } from "@dxp-feed/gigya";
import { useDispatch } from "react-redux";
import { updateFavouriteOffers } from "@/utils/redux/favOffers";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import { dataLayerOffers } from "@/helpers/dataLayer";
import { stripHtmlTags } from "@/helpers/useCommonFunctions";
import useWindowSize from "@/utils/hooks/useWindowSize";

export default function ShoppingOfferCart({
  offerResponse,
  setfavouriteOffers,
  isAutomaticOrder,
  setLoading = () => {},
  openDialog,
  setIsOpen,
  posOfferData,
  setIsPanelOpen,
  setGroupOffers,
  setFeaturedOffer,
}: any) {
  const { favOffers } = useAppSelector((state) => state.favoirateOffersSlice);
  const dispatch = useDispatch();
  const { uid: Uid } = useAppSelector((state: RootState) => state.gigyaslice);
  const [isActive, setIsActive] = useState(false); // State to control Terms & Conditions visibility
  const [imageSrc, setImageSrc] = useState(
    offerResponse?.imageName ?? "/offer_not_found.svg"
  );
  const formattedDay = formatDay(offerResponse.endDate);
  const { gigya, isLoaded } = useGigya();

  const { width } = useWindowSize();
  const handleImageError = () => {
    setImageSrc("/offer_not_found.svg"); // Set fallback image on error
  };

  const termsButtonRef = useRef<HTMLButtonElement>(null); // Ref for Terms & Conditions button

  const toggleActiveState = () => {
    setIsActive((prev) => !prev); // Toggle Terms & Conditions visibility
  };

  const closeActiveState = () => {
    setIsActive(false); // Hide Terms & Conditions
  };

  // Focus on the Terms button if "Enter" is pressed
  const handleTermsButtonKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      const nextSibling = (e.target as HTMLElement)?.parentElement
        ?.parentElement?.parentElement?.nextElementSibling as HTMLElement;
      nextSibling?.focus();
      e.preventDefault(); // Prevent default Enter key behavior (form submission, etc.)
      toggleActiveState(); // Toggle the slide-in Terms & Conditions
    }
  };

  const gigyaToken = useGigyaAccountInfo();

  const handleDelete = async () => {
    setLoading(true);
    try {
      const token = gigyaToken();
      setfavouriteOffers((prev: any[]) =>
        prev.filter((offer: any) => offer?.offer_id !== offerResponse?.offerId)
      );
      const filterOffers =
        favOffers?.favouriteOffers?.filter(
          (offer) => offer?.offer_id !== offerResponse?.offerId
        ) || [];
      const updatedOffers = [...filterOffers];
      dispatch(updateFavouriteOffers(updatedOffers));
      await deleteOffersFromList({
        offer_id: offerResponse.offerId,
        token: (await token).idToken,
      });
      dataLayerOffers({
        event: "remove_offer_from_list",
        offer_name: stripHtmlTags(offerResponse?.description),
        offer_list_name: "favourite_offers",
        page_title: document.title,
      });
      openDialog && openDialog();
    } catch (error) {
      console.error("Error deleting offer:", error);
    } finally {
      setLoading(false);
    }
  };
  const formattedStartDate = formatDay(offerResponse.startDate);
  const formattedEndDate = formatDay(offerResponse.endDate);
  const handleCardClick = (e: any) => {
    const isIconCardClick = e.target.closest(".flipdesc");
    if (isIconCardClick) {
      return;
    }
    setIsOpen(true);
  };
  return (
    <Box
      as="div"
      className="relative perspective-1000 flex items-stretch w-full"
      onClick={handleCardClick}
    >
      <Box
        as="div"
        className={`w-full h-full bg-brandWhite rounded-[12px] transform-style-preserve-3d transition-all duration-500`}
        tabIndex={0}
      >
        {/* Front Side */}
        <Box
          as="div"
          className="frontdata relative h-full rounded-[13px] bg-brandWhite text-brandBlack flex flex-col justify-start backface-hidden border-purple300 overflow-hidden shadow-GlowOfferShadow border-[1px]"
        >
          <OffersCardHeader headerOffers={offerResponse} />
          <Box
            as="div"
            className="relative items-center justify-center px-4 py-[22px]"
          >
            <Text as="p" className="absolute text-sm text-grey700 top-[2px]">
              {Number(offerResponse?.daysLeft) === 1 ? (
                "Expires Today"
              ) : (
                <>
                  <strong>{offerResponse?.daysLeft}</strong> days left
                </>
              )}
            </Text>
            <ImageWrapper
              src={offerResponse?.imageName ?? "/offer_not_found.svg"}
              width={188}
              height={120}
              className="mx-auto mt-[4px] object-contain h-[120px]"
              alt={offerResponse.alt ?? ""}
              onError={handleImageError}
            />
            <Box
              as="div"
              className="absolute right-[10px] top-[5px] md:top-[15px] h-full items-end justify-between flex flex-col z-0"
            >
              {!isAutomaticOrder && (
                <Box as="div" className="flipdesc top-0">
                  <Button
                    variant="icon"
                    className="!p-0 z-0 bg-brandWhite"
                    tabIndex={0}
                    onClick={() => handleDelete()}
                    aria-label="bin button"
                  >
                    <span className="icon-bin w-[35px] h-[35px] md:w-[40px] md:h-[40px] text-[18px] md:text-[22px] flex items-center justify-center text-brandSecondary border-[1px] p-[4px] border-brandSecondary !rounded-[50%]"></span>
                  </Button>
                </Box>
              )}
            </Box>
          </Box>
          <Box as="div" className="bg-lightpurple300 h-full pt-4 px-4 pb-4 md:pb-0">
            <Box as="div" className="flex flex-col h-full justify-between">
              <Box as="div" className="text-left pb-0">
                <Text
                  as="p"
                  className="text-sm font-normal text-brandBlack pt-[4px] pb-[0px]"
                  dangerouslySetInnerHTML={{
                    __html: offerResponse.description,
                  }}
                ></Text>
              </Box>
              {posOfferData?.[offerResponse?.offerId]?.length > 1 && (
                <>
                  <Button
                    variant="icon"
                    tabIndex={0}
                    className="flipdesc text-brandSecondary text-left  flex !justify-start leading-[18px] z-0 font-bold !text-[12px] underline !px-0 !pt-[4px] mt-[8px] mb-[0px] !pb-[4px] w-full hover:no-underline"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsPanelOpen(true);
                      setGroupOffers(posOfferData[offerResponse?.offerId]);
                      setFeaturedOffer(offerResponse);
                    }}
                  >
                    <ImageWrapper
                      src="/home/scene-plus.svg"
                      width={14}
                      height={14}
                      className="mr-1.5"
                      alt="scene plus image"
                    />{" "}
                    Explore Products
                  </Button>
                </>
              )}
              {width > 576 && (
                <Box
                  as="div"
                  className="termsdata w-full text-center border-t-[1px] border-grey350 mt-4"
                >
                  <Button
                    variant="icon"
                    ref={termsButtonRef}
                    tabIndex={0} // Make the button focusable
                    className="flipdesc text-brandSecondary z-0 font-normal text-sm underline mt-[0px] !px-0 !pt-[12px] !pb-4 w-full hover:no-underline"
                    aria-label="Terms & Conditions"
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent flip when clicking the button
                      toggleActiveState(); // Show Terms & Conditions
                    }}
                    onKeyDown={(e) => {
                      handleTermsButtonKeyPress(e);
                    }} // Add keydown event listener
                  >
                    Terms & Conditions
                  </Button>
                </Box>
              )}
            </Box>
          </Box>

          {/* Slide-in Terms & Conditions */}
          <Box
            as="div"
            className={`rounded-[12px] absolute top-0 left-0 right-0 bg-brandWhite p-0 overflow-auto h-full transition-transform duration-500 ease-in-out ${
              isActive ? "translate-y-0" : "translate-y-full"
            }`}
            tabIndex={isActive ? 0 : -1}
            style={{ bottom: 0 }}
          >
            <Box
              as="div"
              className="offersCardHoverHeader flex items-center justify-center flex-col pt-[16px] px-4"
            >
              <Button
                className="closer !p-0"
                variant="icon"
                onClick={(e) => {
                  e.stopPropagation(); // Prevent flip when clicking closer button
                  closeActiveState(); // Hide Terms & Conditions
                }}
                aria-label="arrow icon"
                tabIndex={isActive ? 0 : -1}
              >
                <Text
                  as="span"
                  className="icon-arrow w-[14px] mr-[10px] text-sm text-brandBlack "
                ></Text>
              </Button>
              <Text as="h4" className="font-bold text-sm mb-4">
                Terms & Conditions
              </Text>
            </Box>
            <Box
              as="div"
              tabIndex={-1}
              className="custom-scroll h-[300px] overflow-y-scroll offersCardHoverContent overflow-auto max-h-[calc(100%-105px)] mb-[0px] bg-grey100 py-[8px] px-[16px]"
            >
              <Text as="p" className="text-sm mb-4">
                {offerResponse?.tcsDescription}
              </Text>
            </Box>
            <Box
              as="div"
              className="text-sm relative offersCardHoverFooter flex items-center justify-between bottom-[0px] w-full py-[8px] px-4 2xs:px-[8px] xs:px-[16px]"
            >
              <Text as="p" className="text-sm 2xs:text-xs xs:text-sm">
                {offerResponse?.terms_start_head} Starts:{" "}
                <strong>{formattedStartDate}</strong>
              </Text>
              <Text as="p" className="text-sm 2xs:text-xs xs:text-sm">
                {offerResponse?.terms_end_head} Expires:{" "}
                <strong>{formattedEndDate}</strong>
              </Text>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
