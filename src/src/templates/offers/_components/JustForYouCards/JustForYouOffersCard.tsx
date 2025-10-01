import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import OffersCardHeader from "@/templates/offers/_components/OffersCardHeader";
import { formatDay } from "@/utils/dateFormat";
import { Button } from "@dxp-feed/ui/Button";
import {
  useAppDispatch,
  useAppSelector,
  useRef,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { SyntheticEvent, useEffect } from "react";
import { addOffersToList, deleteOffersFromList } from "@/services/mulesoft";
import { dataLayerOffers } from "@/helpers/dataLayer";
import { RootState } from "@/utils/redux/store";
import ImageWrapper from "@/components/ImageWrapper";
import { removeHTMLTags, stripHtmlTags } from "@/helpers/useCommonFunctions";
import ProductLoginModal from "@/components/ProductLoginModal";
import {
  offersRemovedFromStorage,
  offersToBeAddedFromStorage,
  updateFavouriteOffers,
} from "@/utils/redux/favOffers";
import { useGigya } from "@dxp-feed/gigya";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import useWindowSize from "@/utils/hooks/useWindowSize";
import { Tooltip } from "@dxp-feed/ui/Tooltip";
import useMediaQuery from "@/utils/hooks/useMediaQuery";

export default function JustForYouOffer({
  JustForYouOffers,
  offerAddedInList,
  openDialog,
  isHash,
  onVisibilityChange,
  headingParam,
  posOfferData,
  isPanelOpen,
  setIsPanelOpen,
  setGroupOffers,
  groupOffers,
  setIsOpen,
  setJustForYouOffer
}: any) {
  const { loggedIn: userLoggedIn, uid: Uid } = useAppSelector(
    (state: RootState) => state.gigyaslice
  );
  const { gigya, isLoaded } = useGigya();
  const [token, setToken] = useState("");
  const [loginModalOpen, setloginModalOpen] = useState(false);
  const [showQuantityText, setShowQuantityText] = useState(false);
  const shoppingListData: any = useAppSelector(
    (state) => state?.cartProductSlice
  );
  const managementListData: any = useAppSelector(
    (state) => state?.manageListSlice
  );
  const favouriteList: any = useAppSelector(
    (state) => state?.favouriteProductSlice
  );
  const [incrementDisable, setincrementDisable] = useState(false);
  const handleLoginModal = () => {
    setloginModalOpen((prev) => !prev);
    setShowQuantityText(false);
  };
  const [flipped, setFlipped] = useState(false); // State to manage flip
  const [isActive, setIsActive] = useState(false); // State to control Terms & Conditions visibility
  const [offersQuantity, setOfferQuantity] = useState(
    (offerAddedInList) === 1 ? true : false
  );
  const [Quantity, setQuantity] = useState(offerAddedInList);
  const [tooltipshow, setTooltipShow] = useState(false)

  const [imageSrc, setImageSrc] = useState(
    JustForYouOffers?.imageName ?? "/offer_not_found.svg"
  );
  const dispatch = useAppDispatch();
  const { favOffers } = useAppSelector((state) => state.favoirateOffersSlice);

  const flipButtonRef = useRef<HTMLButtonElement>(null); // Ref for the flip button
  const closeButtonRef = useRef<HTMLButtonElement>(null); // Ref for the close button
  const termsButtonRef = useRef<HTMLButtonElement>(null); // Ref for Terms & Conditions button
  const offers = sessionStorage.getItem("offers") || "[]";
  const { width } = useWindowSize();
  const handleImageError = () => {
    setImageSrc("/offer_not_found.svg"); // Set fallback image on error
  };

  const toggleFlip = (e: SyntheticEvent) => {
    const nextSibling = (e.target as HTMLElement)?.parentElement?.parentElement
      ?.parentElement?.parentElement?.nextElementSibling as HTMLElement;
    nextSibling?.focus();
    setFlipped(!flipped); // Toggle flip between front and back
  };

  const toggleActiveState = () => {
    setIsActive((prev) => !prev); // Toggle Terms & Conditions visibility
  };
  // Set component as loaded after mount
  useEffect(() => {
    setQuantity(offerAddedInList);
    setOfferQuantity(offerAddedInList === 1);
    if (isHash && !userLoggedIn) {
      const existingOffers: any[] = JSON.parse(offers);
      const filter = existingOffers.filter(
        (itm) => itm.offerId == JustForYouOffers?.offerId
      );
      if (filter?.length > 0) {
        setQuantity(1);
        setOfferQuantity(true);
      } else {
        setQuantity(0);
        setOfferQuantity(false);
      }
    }
  }, [offerAddedInList, offers]);

  const closeActiveState = () => {
    setIsActive(false); // Hide Terms & Conditions
  };

  // Focus on the Terms button if "Enter" is pressed
  const handleTermsButtonKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      const nextSibling = (e.target as HTMLElement)?.parentElement
        ?.nextElementSibling as HTMLElement;
      nextSibling?.focus();
      e.preventDefault(); // Prevent default Enter key behavior (form submission, etc.)
      toggleActiveState(); // Toggle the slide-in Terms & Conditions
    }
  };

  const formattedDay = formatDay(JustForYouOffers?.endDate);
  const formattedStartDate = formatDay(JustForYouOffers?.startDate);
  const formattedEndDate = formatDay(JustForYouOffers?.endDate);

  const addOffersToStorage = () => {
    const storedOffers = sessionStorage.getItem("offers") || "[]";
    const existingOffers: any[] = JSON.parse(storedOffers);

    const isDuplicate = existingOffers.find(
      (offer) => offer.offerId === JustForYouOffers.offerId
    );

    if (!isDuplicate) {
      existingOffers.push(JustForYouOffers);
      sessionStorage.setItem("offers", JSON.stringify(existingOffers));
      dispatch(offersToBeAddedFromStorage(existingOffers));
    }
  };

  const deleteOffersFromStorage = () => {
    const storedOffers = sessionStorage.getItem("offers") || "[]";
    const remainingOffers = JSON.parse(storedOffers).filter(
      (offer: any) => offer.offerId !== JustForYouOffers.offerId
    );
    sessionStorage.setItem("offers", JSON.stringify(remainingOffers));
    dispatch(offersRemovedFromStorage(remainingOffers));
  };

  const itemRef = useRef<HTMLDivElement | null>(null); // Ref for the item element

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Notify the parent component about the visibility change
        const filteredProduct = (({ offerId, description }) => ({
          item_id: offerId,
          item_name: description,
          affiliation: "Personalized offers",
        }))(JustForYouOffers);

        if (onVisibilityChange) {
          onVisibilityChange(filteredProduct, entry.isIntersecting);
        }
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.5,
      }
    );
    if (itemRef.current) {
      observer.observe(itemRef.current);
    }
    return () => {
      if (itemRef.current) {
        observer.unobserve(itemRef.current);
      }
    };
  }, []);

  const gigyaToken = useGigyaAccountInfo();

  useEffect(() => {
    const fetchToken = async () => {
      const token = await gigyaToken();
      setToken(token.idToken);
    };
    fetchToken();
  }, [offerAddedInList]);

  useEffect(() => {
    setQuantity(offerAddedInList);
    setOfferQuantity(offerAddedInList === 1);
  }, [offerAddedInList]);

  const handleCardClick = (e: any) => {
    const isIconCardClick =
      e.target.closest(".icon-card") || e.target.closest(".icon-card-filled") || e.target.closest(".flipdesc");
    if (isIconCardClick) {
      return;
    }
    setIsOpen(true);
  };

 const windowWidth = useMediaQuery() as number;

  function Starttimeout() {
    setTooltipShow(false);
    if(windowWidth < 1024){
      setTimeout(() => {
      setTooltipShow(true);
    }, 3000);
    }
    // return;
  }

  return (
    <>
      <Box
        ref={itemRef}
        as="div"
        className="relative perspective-1000 flex items-stretch w-full h-full"
        onClick={handleCardClick}
      >
        <Box
          as="div"
          className={`w-full h-full bg-brandWhite rounded-[12px] transform-style-preserve-3d transition-all duration-500  ${flipped ? "rotate-y-180" : ""
            }`}
        >
          {/* Front Side */}
          <Box
            as="div"
            className="frontdata relative bg-brandWhite h-full rounded-[13px] text-brandBlack flex flex-col justify-start backface-hidden border-purple300 overflow-hidden shadow-GlowOfferShadow border-[1px]"
          >
            <OffersCardHeader headerOffers={JustForYouOffers} />
            <Box
              as="div"
              className="relative items-center justify-center px-4 py-[22px] min-h-[160px]"
            >
              <Text as="p" className="absolute text-sm text-grey700 top-[2px]">
                {Number(JustForYouOffers?.daysLeft) === 1 ? (
                  "Expires Today"
                ) : (
                  <>
                    <strong>{JustForYouOffers?.daysLeft}</strong> days left
                  </>
                )}
              </Text>
              <ImageWrapper
                src={JustForYouOffers?.imageName}
                width={188}
                height={120}
                className="mx-auto mt-[4px] object-contain h-[95px]"
                alt={JustForYouOffers.alt ?? ""}
                onError={handleImageError}
              />
              <Text
                as="p"
                className="text-sm absolute mb-0 sm:mb-[5px] left-0 bottom-[12px] 4xs:bottom-[6px] gap-[4px] flex items-center w-full px-[5px] sm:px-[10px] text-left leading-3 justify-between"
              >
                <Text
                  as="span"
                  className="flex flex-row items-center gap-1 max-w-[75%] sm:max-w-full"
                >
                  <Text
                    as="span"
                    className="icon-check text-white bg-brandPrimary w-[16px] h-[16px] min-w-[16px] min-h-[16px] rounded-full flex items-center justify-center pr-[2px] text-[8px]"
                  ></Text>
                  Loaded on Card
                </Text>
              </Text>
              <Box
                as="div"
                className="absolute right-[10px] top-[15px] h-full items-end justify-between flex flex-col z-0"
              >
                <Box as="div" className="top-0">
                  {removeHTMLTags(JustForYouOffers.description).length > 90 && width > 576 &&(
                    <Button
                      onClick={(e) => toggleFlip(e)}
                      variant="icon"
                      className="flipdesc !p-0"
                      aria-label="sponsored icon"
                      ref={flipButtonRef} // Attach ref here
                    >
                      <span className="icon-sponsored w-[40px] h-[40px] text-[22px] flex items-center justify-center text-brandSecondary border-[1px] p-[4px] border-grey350 !rounded-[50%]"></span>
                    </Button>
                  )}
                </Box>

                <Box as="div" className="bottom-0 quantity mb-[15px] !z-0" onClick={Starttimeout}>
                  {!isActive &&
                    JustForYouOffers?.tcsDescription &&
                    !(
                      JustForYouOffers?.offerType == 19 ||
                      JustForYouOffers?.offerType == 20 ||
                      JustForYouOffers?.offerType == 21
                    ) && (
                      <>
                        <Tooltip
                          content={Quantity > 0 || offersQuantity ? "Added to Shopping List" : "Add to Shopping List"}
                          direction="left"
                          arrow
                          className={`${Quantity > 0 || offersQuantity ? "!w-[95px] sm:!w-[150px]" : "!w-[95px] sm:!w-[155px]"
                            } min-w-fit  !text-xs !text-center !right:[18px] lg:!right-5 ${tooltipshow ? "hidden" : "block"}`}
                        >
                          <Text
                            as="span"
                            id="manage_list"
                            tabIndex={0}
                            onClick={() => {
                              const maxQuantity = 1;
                              const quantity = Math.min(Quantity + 1, maxQuantity);
                              if (Quantity < maxQuantity) {

                                if (!userLoggedIn && isHash) {
                                  setQuantity(quantity);
                                  if (quantity > 0) {
                                    setOfferQuantity(true);
                                    addOffersToStorage();
                                    openDialog && openDialog("addList");
                                  } else {
                                    deleteOffersFromStorage();
                                    setOfferQuantity(false);
                                    openDialog && openDialog("removeList");
                                  }
                                } else {
                                  setQuantity(quantity);
                                  if (quantity > 0) {
                                    openDialog && openDialog("addList");
                                    setOfferQuantity(true);
                                    const newOffer = {
                                      offer_id: JustForYouOffers.offerId,
                                      banner: JustForYouOffers.bannerInd,
                                      offer_type: JustForYouOffers.offerType,
                                      offer_description:
                                        JSON.stringify(JustForYouOffers),
                                    };
                                    const oldOffers =
                                      favOffers?.favouriteOffers || [];
                                    const updatedOffers = [
                                      ...oldOffers,
                                      newOffer,
                                    ];
                                    dispatch(
                                      updateFavouriteOffers(updatedOffers)
                                    );
                                    addOffersToList(newOffer, token);
                                    dataLayerOffers({
                                      event: "add_offer_to_list",
                                      offer_name: stripHtmlTags(
                                        JustForYouOffers.description
                                      ),
                                      list_name: headingParam || "",
                                      offer_list_name: "favourite_offers",
                                      page_title: document.title,
                                    });
                                    return;
                                  }
                                }
                              } else {
                                setQuantity(0);
                                  setOfferQuantity(false);
                                  openDialog && openDialog("removeList");
                                  const filterOffers =
                                    favOffers?.favouriteOffers?.filter(
                                      (offer) =>
                                        offer?.offer_id !==
                                        JustForYouOffers.offerId
                                    ) || [];
                                  const updatedOffers = [...filterOffers]; // Append new offer
                                  dispatch(updateFavouriteOffers(updatedOffers));
                                  deleteOffersFromList({
                                    offer_id: JustForYouOffers.offerId,
                                    token,
                                  });
                                  dataLayerOffers({
                                    event: "remove_offer_from_list",
                                    offer_name: stripHtmlTags(
                                      JustForYouOffers.description
                                    ),
                                    // list_name: headingParam || "",
                                    offer_list_name: "favourite_offers",
                                    page_title: document.title,
                                  });

                                  if (!userLoggedIn && isHash) {
                                    deleteOffersFromStorage();
                                  }
                                }
                            }}
                            className={`${Quantity > 0 || offersQuantity
                              ? "icon-card-filled"
                              : "icon-card"
                              } max-w-full w-auto mobScene text-brandSecondary text-[24px] ml-[6px] cursor-pointer`}
                          ></Text>
                        </Tooltip>

                      </>
                    )}
                </Box>
              </Box>
              {(JustForYouOffers?.offerType == 19 ||
                JustForYouOffers?.offerType == 20 ||
                JustForYouOffers?.offerType == 21) && (
                  <Text
                    onClick={Starttimeout}
                    as="p"
                    className="text-sm absolute right-0 bottom-[6px] gap-[4px] flex items-center w-full px-[5px] sm:px-[10px] text-left leading-3 justify-end"
                  >
                    <Tooltip
                      content="Added to Shopping List"
                      direction="left"
                      arrow
                      className={` min-w-fit !w-[95px] sm:!w-[150px] !text-xs text-center !right:[18px] lg:!right-5 ${tooltipshow ? "hidden" : "block"} `}
                    >
                      <Text
                        as="span"
                        className="icon-card-filled max-w-full w-auto mobScene text-brandSecondary text-[24px] ml-[6px] cursor-not-allowed"
                      ></Text></Tooltip>
                  </Text>
                )}
            </Box>
            <Box
              as="div"
              className="bg-lightpurple300 h-full pt-4 pb-4 md:pb-0 px-4 min-h-[135px]"
            >
              <Box as="div" className="flex flex-col h-full justify-between">
                <Box as="div" className="text-left pb-0">
                  {JustForYouOffers?.offerLimits?.customer?.limit > 1 && (
                    <Box
                      as="div"
                      className="pt-2 pb-1 flex flex-col items-center justify-center border-grey300 mt-3 border-t-[1px] mb-2"
                    >
                      <Box
                        as="div"
                        className="flex gap-[4px] items-center justify-center"
                      >
                        {Array.from(
                          {
                            length:
                              JustForYouOffers?.offerLimits?.customer?.limit,
                          },
                          (_, index) => (
                            <Text
                              key={index}
                              as="span"
                              className={`rounded-[50%] inline-flex pt-[3px] pl-[1.5px] text-[8px] w-[14px] h-[14px] ${index <
                                JustForYouOffers?.offerLimits?.customer
                                  ?.progress
                                ? "bg-brandBlack text-brandWhite icon-check"
                                : "bg-grey300 text-brandBlack"
                                }`}
                            ></Text>
                          )
                        )}
                      </Box>
                      <Text as="span" className="text-grey700 text-xs mt-2">
                        {`${JustForYouOffers?.offerLimits?.customer?.limit - JustForYouOffers?.offerLimits?.customer?.progress} ${JustForYouOffers?.offerLimits?.customer?.limit -
                          JustForYouOffers?.offerLimits?.customer
                            ?.progress ===
                          1
                          ? "use"
                          : "uses"
                          } left`}
                      </Text>
                    </Box>
                  )}

                  {JustForYouOffers?.title && (
                    <Text
                      as="h4"
                      className="text-brandBlack text-base font-bold mb-1"
                    >
                      {JustForYouOffers?.regionalFlag}
                    </Text>
                  )}
                  <Text
                    as="p"
                    className="text-sm font-normal text-brandBlack pt-[4px] pb-[0px]"
                    dangerouslySetInnerHTML={{
                      __html:
                        removeHTMLTags(JustForYouOffers.description).length > 90
                          ? JustForYouOffers.description.slice(0, 90) + "..."
                          : JustForYouOffers.description || "",
                    }}
                  ></Text>
                </Box>
                {posOfferData?.[JustForYouOffers?.offerId]?.length > 1 && (
                  <>
                    <Button
                      variant="icon"
                      tabIndex={0}
                      className="text-brandSecondary text-left flex !justify-start leading-[18px] z-0 font-bold !text-[12px] underline !px-0 !pt-[4px] mt-[8px] mb-[0px] !pb-[4px] w-full hover:no-underline"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsPanelOpen(true);
                        setGroupOffers(posOfferData[JustForYouOffers?.offerId]);
                        setJustForYouOffer(JustForYouOffers)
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
                    className="sm:mt-4 termsdata w-full text-center border-t-[1px] border-grey350"
                  >
                    <Button
                      variant="icon"
                      ref={termsButtonRef}
                      tabIndex={0} // Make the button focusable
                      className="text-brandSecondary z-0 font-normal text-sm underline !px-0 !pt-[4px] mt-[8px] mb-[10px] !pb-[4px] w-full hover:no-underline"
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent flip when clicking the button
                        toggleActiveState(); // Show Terms & Conditions
                      }}
                      aria-label="Terms & Conditions"
                      onKeyDown={(e) => {
                        handleTermsButtonKeyPress(e);
                      }} // Add keydown event listener
                    >
                      Terms & Conditions
                    </Button>
                  </Box>
                )}

                {/* Slide-in Terms & Conditions */}
                <Box
                  as="div"
                  className={`tab Terms-Slide rounded-[12px] absolute z-9 left-0 right-0 bg-brandWhite p-0 overflow-auto h-full transition-transform duration-500 ease-in-out ${isActive ? "translate-y-0" : "translate-y-full"
                    }`}
                  style={{ bottom: 0 }}
                  tabIndex={isActive ? 0 : -1}
                >
                  <Box
                    as="div"
                    className="offersCardHoverHeader flex items-center justify-center flex-col pt-[16px] px-4"
                  >
                    <Button
                      variant="icon"
                      className="rotate-180 closer !p-0"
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
                    className="custom-scroll h-auto overflow-y-scroll offersCardHoverContent overflow-auto max-h-[calc(100%-105px)] mb-[0px] bg-grey100 p-2  sm:px-4"
                  >
                    <Text as="p" className="text-sm mb-4">
                      {JustForYouOffers?.tcsDescription}
                    </Text>
                  </Box>
                  <Box
                    as="div"
                    className="text-sm relative offersCardHoverFooter flex items-center justify-between bottom-[0px] w-full p-2 sm:px-4"
                  >
                    <Text as="p" className="text-[8px] sm:text-xs">
                      {JustForYouOffers?.terms_start_head} Starts:{" "}
                      <strong>{formattedStartDate}</strong>
                    </Text>
                    <Text as="p" className="text-[8px] sm:text-xs">
                      {JustForYouOffers?.terms_end_head} Expires:{" "}
                      <strong>{formattedEndDate}</strong>
                    </Text>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>

          {/* Back Side */}
          { width > 576 && (
          <Box
            as="div"
            tabIndex={!flipped ? -1 : 0}
            className="backdata top-0 absolute rounded-[12px] bg-brandWhite shadow-cardShadow w-full h-full bg-green-500 text-brandBlack flex items-start justify-center rotate-y-180 backface-hidden"
          >
            <Box as="div" className="p-4 h-full">
              <Box
                as="div"
                className="flex items-center justify-between gap-[5px] mb-[25px] border-b-[1px] border-grey250 pb-[20px]"
              >
                <Text as="h4" className="font-bold text-sm mb-0">
                  Offer Information
                </Text>
                <Button
                  tabIndex={!flipped ? -1 : 0}
                  variant="icon"
                  onClick={toggleFlip}
                  ref={closeButtonRef}
                  className="flipdesc !p-0"
                  aria-label="close icon"
                >
                  <Text
                    as="span"
                    className="icon-close w-[16px] text-body text-[#000]"
                  ></Text>
                </Button>
              </Box>
              <Box
                as="div"
                className="mb-[15px] overflow-auto max-h-[calc(100%-75px)]"
              >
                <Text
                  as="p"
                  className="text-brandBlack text-sm text-center"
                  dangerouslySetInnerHTML={{
                    __html: JustForYouOffers.description,
                  }}
                ></Text>
              </Box>
            </Box>
          </Box>
          )}
        </Box>
      </Box>
    </>
  );
}
