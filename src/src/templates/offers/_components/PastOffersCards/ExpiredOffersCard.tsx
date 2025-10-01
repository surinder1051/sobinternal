import React, { SyntheticEvent } from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import OffersCardHeader from "@/templates/offers/_components/OffersCardHeader";
import { formatDay } from "@/utils/dateFormat";
import { useEffect, useRef, useState } from "@/utils/hooks/reactUseCustomHooks";
import { Button } from "@dxp-feed/ui";
import ImageWrapper from "@/components/ImageWrapper";
import { removeHTMLTags } from "@/helpers/useCommonFunctions";
import useWindowSize from "@/utils/hooks/useWindowSize";

export default function ExpiredOffersCard({ ExpiredOffers }: any) {
  const [flipped, setFlipped] = useState(false); // State to manage flip
  const [isActive, setIsActive] = useState(false); // State to control Terms & Conditions visibility
  const [imageSrc, setImageSrc] = useState(
    ExpiredOffers?.imageName ?? "/offer_not_found.svg"
  );

  const flipButtonRef = useRef<HTMLButtonElement>(null); // Ref for the flip button
  const closeButtonRef = useRef<HTMLButtonElement>(null); // Ref for the close button
  const termsButtonRef = useRef<HTMLButtonElement>(null); // Ref for Terms & Conditions button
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

  const closeActiveState = () => {
    setIsActive(false); // Hide Terms & Conditions
  };

  // Focus management after the card flip
  useEffect(() => {
    if (flipped && closeButtonRef.current) {
      // closeButtonRef.current.focus();
    } else if (!flipped && flipButtonRef.current) {
      flipButtonRef.current.focus();
    }
  }, [flipped]);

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

  const formattedDay = formatDay(ExpiredOffers.endDate);
  const formattedStartDate = formatDay(ExpiredOffers.startDate);
  const formattedEndDate = formatDay(ExpiredOffers.endDate);

  return (
    <Box
      as="div"
      className="relative perspective-1000 flex items-stretch w-full h-full"
    >
      <Box
        as="div"
        className={`w-full h-full bg-brandWhite rounded-[12px] transform-style-preserve-3d transition-all duration-500  ${flipped ? "rotate-y-180" : ""
          }`}
      >
        {/* Front Side */}
        <Box
          as="div"
          className=" mix-blend-luminosity frontdata relative h-full rounded-[13px] bg-brandWhite text-brandBlack flex flex-col justify-start backface-hidden border-purple300 overflow-hidden shadow-GlowOfferShadow border-[1px]"
        >
          <OffersCardHeader headerOffers={ExpiredOffers} />
          <Box
            as="div"
            className="relative items-center justify-center px-4 py-[22px]"
          >
            <Text as="p" className="absolute text-sm text-grey700 top-[2px]">
              Expired On <strong>{formattedDay}</strong>
            </Text>
            <ImageWrapper
              src={ExpiredOffers?.imageName ?? "/offer_not_found.svg"}
              width={188}
              height={120}
              className="mx-auto mt-[4px] object-contain h-[95px]"
              alt={ExpiredOffers.alt ?? ""}
              onError={handleImageError}
            />

            <Box
              as="div"
              className="absolute right-[10px] top-[15px] h-full items-end justify-between flex flex-col"
            >
              {removeHTMLTags(ExpiredOffers.description).length > 95 && width >= 577 &&(
                <Box as="div" className="top-0">
                  <Button
                    onClick={(e) => toggleFlip(e)}
                    variant="icon"
                    className="!p-0 z-0"
                    ref={flipButtonRef} // Attach ref here
                    tabIndex={-1}
                    aria-label="sponsored icon"
                  >
                    <span className="icon-sponsored w-[40px] h-[40px] text-[22px] flex items-center justify-center text-brandSecondary border-[1px] p-[4px] border-grey350 !rounded-[50%]"></span>
                  </Button>
                </Box>
              )}
            </Box>
          </Box>
          <Box
            as="div"
            className="bg-lightpurple300 h-full pt-4 pb-4 md:pb-0 px-4 min-h-[135px]"
          >
            <Box as="div" className="flex flex-col h-full justify-between">
              <Box as="div" className="text-left pb-0">
                <Text
                  as="p"
                  className="text-sm font-normal text-brandBlack pt-[4px] pb-[0px]"
                  dangerouslySetInnerHTML={{
                    __html:
                      removeHTMLTags(ExpiredOffers.description).length > 95
                        ? ExpiredOffers.description.slice(0, 95) + "..."
                        : ExpiredOffers.description || "",
                  }}
                ></Text>
                {ExpiredOffers?.offerLimits?.customer?.limit > 1 && (
                  <Box
                    as="div"
                    className="pt-2 pb-1 flex flex-col items-center justify-center border-grey300 mt-3 border-t-[1px] mb-2"
                  >
                    <Box
                      as="div"
                      className="flex gap-[4px] items-center justify-center"
                    >
                      {Array.from(
                        { length: ExpiredOffers?.offerLimits?.customer?.limit },
                        (_, index) => (
                          <Text
                            key={index}
                            as="span"
                            className={`rounded-[50%] inline-flex pt-[3px] pl-[1.5px] text-[8px] w-[14px] h-[14px] ${index <
                              ExpiredOffers?.offerLimits?.customer?.progress
                              ? "bg-brandBlack text-brandWhite icon-check"
                              : "bg-grey300 text-brandBlack"
                              }`}
                          ></Text>
                        )
                      )}
                    </Box>
                    <Text as="span" className="text-grey700 text-xs mt-2">
  {`${ExpiredOffers?.offerLimits?.customer?.limit - ExpiredOffers?.offerLimits?.customer?.progress} ${
    ExpiredOffers?.offerLimits?.customer?.limit - ExpiredOffers?.offerLimits?.customer?.progress === 1 ? 'use' : 'uses'
  } left`}
</Text>
                  </Box>
                )}

                {ExpiredOffers?.title && (
                  <Text
                    as="h4"
                    className="text-brandBlack text-base font-bold mb-1"
                  >
                    {ExpiredOffers?.regionalFlag}
                  </Text>
                )}

              </Box>
              <Box
                as="div"
                className="sm:mt-4 termsdata w-full text-center border-t-[1px] border-grey350"
              >
                <Button
                  variant="icon"
                  ref={termsButtonRef}
                  tabIndex={-1} // Make the button focusable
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
                    className="closer !p-0"
                    onClick={(e) => {
                      e.stopPropagation(); // Prevent flip when clicking closer button
                      closeActiveState(); // Hide Terms & Conditions
                    }}
                    aria-label="Terms & Conditions"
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
                    {ExpiredOffers?.tcsDescription}
                  </Text>
                </Box>
                <Box
                  as="div"
                  className="text-sm relative offersCardHoverFooter flex items-center justify-between bottom-[0px] w-full py-[8px] px-4 2xs:px-[8px] xs:px-[16px]"
                >
                  <Text as="p" className="text-sm 2xs:text-xs xs:text-sm">
                    {ExpiredOffers?.terms_start_head} Starts:{" "}
                    <strong>{formattedStartDate}</strong>
                  </Text>
                  <Text as="p" className="text-sm 2xs:text-xs xs:text-sm">
                    {ExpiredOffers?.terms_end_head} Expires:{" "}
                    <strong>{formattedEndDate}</strong>
                  </Text>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Back Side */}
        { width >= 577 && (
        <Box
          as="div"
          tabIndex={!flipped ? -1 : 0}
          className="backdata backlimunisty top-0 absolute rounded-[12px] shadow-cardShadow w-full h-full bg-brandWhite text-brandBlack flex items-start justify-center rotate-y-180 backface-hidden !mix-blend-normal "
        >
          <Box as="div" className="p-4 h-full w-full">
            <Box
              as="div"
              className="flex items-center justify-between gap-[5px] mb-[25px] border-b-[1px] border-grey250 pb-[20px]"
            >
              <Text as="h4" className="font-bold text-sm mb-0">
                Offer Information
              </Text>
              <Button
                tabIndex={-1}
                variant="icon"
                onClick={toggleFlip}
                ref={closeButtonRef}
                className="!p-0"
                aria-label="close button"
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
                dangerouslySetInnerHTML={{ __html: ExpiredOffers.description }}
              ></Text>
            </Box>
            <Box
              as="div"
              className="text-sm flipFooter flex items-center justify-center bottom-[10px] w-full"
            ></Box>
          </Box>
        </Box>
        )}
      </Box>
    </Box>
  );
}
