"use client";
import React, { useState, useEffect } from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import FavoriteButton from "@/components/FavoriteButton";
import AnimatedQuantityButton from "@/components/QuantityButton";
import Flyerbanners from "@/utils/flyersData";
import FlyerSidebar from "./FlyerSidebar";
import { Button, Columns, Row } from "@dxp-feed/ui";
import ImageWrapper from "@/components/ImageWrapper";
import AdSlot from "@/helpers/gpt";
import { adsScript } from "@/utils/adsTempConstant";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { addOffersToList, deleteOffersFromList } from "@/services/mulesoft";
import {
  addDataLayerProductToFavourite,
  dataLayerOffers,
} from "@/helpers/dataLayer";
import { RootState } from "@/utils/redux/store";
import { useGigya } from "@dxp-feed/gigya";
import { useGigyaToken } from "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import { stripHtmlTags } from "@/helpers/useCommonFunctions";

export default function FlyerProduct() {
  const [visibleItems, setVisibleItems] = useState<number>(15);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [filteredFlyers, setFilteredFlyers] = useState(Flyerbanners.flyerData);
  const [selectedFilters, setSelectedFilters] = useState<any>({});
  const path = useAppSelector((state) => state?.adsSclice?.page ?? "");

  const toggleActiveState = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const loadMore = () => {
    setVisibleItems((prev) => prev + 15);
  };

  const handleFilterChange = (filters: any) => {
    setSelectedFilters(filters);
    applyFilters(filters);
  };
  const applyFilters = (filters: any) => {
    let filtered = Flyerbanners.flyerData;
    if (filters.category) {
      filtered = filtered.filter(
        (flyer: any) => flyer.category === filters.category
      );
    }
    if (filters.offerType) {
      filtered = filtered.filter(
        (flyer: any) => flyer.offerType === filters.offerType
      );
    }
    setFilteredFlyers(filtered);
    setVisibleItems(15);
  };

  useEffect(() => {
    setSelectedFilters({});
    setFilteredFlyers(Flyerbanners.flyerData);
    setVisibleItems(15);
  }, []);
  const [isFavorite, setIsFavorite] = useState<{ [key: string]: boolean }>({});
  const [token, setToken] = useState('')

  const handleFavoriteToggle = (newFavoriteState: any, flyerData: any) => {
    setIsFavorite((prev: any) => ({
      ...prev,
      [flyerData.id]: newFavoriteState, // Update only the selected item
    }));
    addDataLayerProductToFavourite({
      event: "add_to_favorite",
      product_name: flyerData.description,
      list_name: "flyer_grid_view",
      item_list_name: "Favourites",
      page_title: document.title,
      item: "Product"
    });
    setIsFavorite(newFavoriteState);
  };
  const gigyaToken = useGigyaAccountInfo();

  useEffect(() => {
    const fetchToken = async () => {
      const token = await gigyaToken();
      setToken(token.idToken);
    };
    fetchToken()
  })

  return (
    <Row className="">
      <Columns className="col-12 col-sm-12 col-lg-3 col-xl-2">
        <FlyerSidebar onFilterChange={handleFilterChange} />
        <Box as="div" className="w-full hidden lg:flex">
          <AdSlot id={adsScript?.[path]?.rectangleMiddle_A?.id} />
        </Box>
      </Columns>
      <Columns className="col-12 col-sm-12 col-lg-9 col-xl-10">
        <Box as="div" className="p-0 flex">
          {/* Sidebar */}

          {/* Main Content */}
          <Box as="div" className="flex-1">
            {filteredFlyers.length === 0 ? (
              <Text
                as="div"
                className="text-center text-gray-600 text-lg font-semibold py-12"
              >
                No data found.
              </Text>
            ) : (
              <Box
                as="div"
                className="grid grid-cols-1 2xs:grid-cols-2 md:grid-cols-3 2lg:grid-cols-4 xl::grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-5 gap-2 xs:gap-4 lg:gap-6 mb-6"
              >
                {filteredFlyers
                  .slice(0, visibleItems)
                  .map((flyerData: any, index: number) => (
                    <Box
                      as="div"
                      className="flyerproduct px-0 mb-0"
                      key={flyerData.alt + index}
                    >
                      <Box
                        as="div"
                        className="card mb-0 w-full rounded-lg bg-brandWhite relative overflow-hidden h-full  "
                      >
                        <Box as="div">
                          {/* {flyerData?.scene_src && (
                            <Box
                              as="div"
                              className="offerstop bg-brandBlack flex flex-row items-center justify-center xs:gap-2 gap-1 rounded-t-lg min-h-8"
                            >
                              <ImageWrapper
                                src={flyerData?.scene_src ?? ""}
                                width={16}
                                height={16}
                                alt="scene plus image"
                              />
                              <Text
                                as="span"
                                className="count text-brandWhite font-bold xs:text-body text-sm"
                              >
                                {flyerData?.scene_point}
                              </Text>
                              <Text
                                as="span"
                                className="bg-purple300 xs:text-body text-sm inline-flex items-center text-brandWhite rounded-tl-[5px] rounded-br-[5px] px-[6px] font-bold radiuslr"
                              >
                                {flyerData?.scene_pts}
                              </Text>
                            </Box>
                          )} */}
                          <Text
                            as="p"
                            className="relative text-sm text-black100 mt-[16px] left-2"
                          >
                            Offer Expires <strong>Dec 20</strong>
                          </Text>
                          {/* {flyerData?.buy_text && (
                            <Box
                              as="div"
                              className="px-0 gap-[5px] mb-2 lg:mb-[0px] bg-brandBlack flex text-center items-center justify-center rounded-t-[8px] min-h-8 py-1"
                            >
                              <Text
                                as="span"
                                className="bg-yellow150 text-brandBlack inline-flex items-center font-semibold xs:text-body text-sm px-2 rounded-tl-[5px] rounded-br-[5px] h-5"
                              >
                                {flyerData?.buy_text}
                              </Text>
                              <Text
                                as="span"
                                className="text-brandWhite inline-flex font-semibold xs:text-body text-sm"
                              >
                                {flyerData?.free_text}
                              </Text>
                            </Box>
                          )} */}
                          <Box
                            as="div"
                            className={`imagemid relative items-center justify-center py-[22px] px-4 ${flyerData?.terms_btn_text ? "mt-0" : "mt-8"} `}
                          >
                            {/* {flyerData?.terms_end_head && (
                              <Text
                                as="p"
                                className="absolute text-sm text-grey700 top-1 left-2"
                              >
                                Offer Expires <strong>Dec 20</strong>
                              </Text>
                            )} */}

                            <ImageWrapper
                              src={flyerData.src}
                              width={188}
                              height={128}
                              className="mx-auto"
                              alt={flyerData.alt}
                            />
                            <Box
                              as="div"
                              className={`right absolute right-[10px] top-[10px] h-full `}
                            >
                              {flyerData?.title && (
                                <FavoriteButton
                                  className="!z-0"
                                  isUserLoggedOut={false}
                                  favouriteStatus={
                                    isFavorite[flyerData.id] || false
                                  }
                                  onFavoriteToggle={handleFavoriteToggle}
                                  itemDetail={flyerData}
                                />
                              )}
                              {flyerData?.add_to_cart && (
                                <AnimatedQuantityButton
                                  className={`text-right bottom-[10px]  absolute ${flyerData?.terms_btn_text ? "right-0" : "right-0 "}`}
                                  maxQuantity={1}
                                  clickCallbackHandler={(quantity) => {
                                    if (flyerData.isPromotion == true) {
                                      if (quantity > 0) {
                                        addOffersToList(
                                          {
                                            offer_id: flyerData?.offerId,
                                            banner: flyerData?.bannerInd,
                                            offer_type: flyerData?.offerType,
                                            offer_description:
                                              JSON.stringify(flyerData)
                                          },
                                          token,
                                          quantity
                                        );
                                        dataLayerOffers({
                                          event: "add_offer_to_list",
                                          offer_name: stripHtmlTags(flyerData?.description),
                                          list_name: "flyer_grid_view",
                                          offer_list_name: "favourite_offers",
                                          page_title: document.title,
                                        });
                                      } else {
                                        deleteOffersFromList({
                                          offer_id: flyerData?.offerId,
                                          token
                                        });
                                        dataLayerOffers({
                                          event: "remove_offer_from_list",
                                          offer_name: flyerData?.description,
                                          // list_name: "flyer_grid_view",
                                          offer_list_name: "favourite_offers",
                                          page_title: document.title,
                                        });
                                      }
                                    }
                                    // else {
                                    //   if (quantity > 0) {
                                    //     dataLayerOffers({
                                    //       event: "add_products_to_list",
                                    //       offer_name: flyerData?.description,
                                    //       list_name: "flyer_offer",
                                    //       offer_list_name: "flyer_offer",
                                    //       page_title: document.title,
                                    //     });
                                    //   } else {
                                    //     dataLayerOffers({
                                    //       event: "remove_products_from_list",
                                    //       offer_name: flyerData?.description,
                                    //       list_name: "flyer_offer",
                                    //       offer_list_name: "flyer_offer",
                                    //       page_title: document.title,
                                    //     });
                                    //   }
                                    // }
                                  }}
                                />
                              )}
                            </Box>
                            {flyerData?.badge && (
                              <Box as="div" className="w-full badge-img">
                                <ImageWrapper
                                  src={flyerData.badge}
                                  width={56}
                                  height={56}
                                  className="absolute bottom-0 left-2"
                                  alt={flyerData.alt}
                                />
                              </Box>
                            )}
                          </Box>

                          {flyerData?.price && (
                            <Box as="div" className="bottom p-4 mt-[6px]">
                              <Text
                                as="h4"
                                className="text-red200 text-base font-bold"
                              >
                                {flyerData.price} Sale{" "}
                                <Text as="span" className="text-brandBlack">
                                  <del className="text-body">
                                    {flyerData.sale_price}
                                  </del>
                                </Text>
                              </Text>

                              <Text
                                as="p"
                                className="text-sm font-normal text-brandBlack pb-2"
                              >
                                {flyerData.weight}
                              </Text>
                              <Text
                                as="p"
                                className="text-sm text-brandBlack py-0 font-semibold"
                              >
                                {flyerData.title}
                              </Text>
                              <Text
                                as="p"
                                className="text-body font-normal text-brandBlack pt-1 pb-0"
                              >
                                {flyerData.description}
                              </Text>
                            </Box>
                          )}
                          {flyerData?.terms_btn_text && (
                            <Box as="div" className="w-full">
                              <Box as="div" className="bottom pt-0 p-4 mt-0">
                                {flyerData?.scene_title && (
                                  <Text
                                    as="h4"
                                    className="text-brandBlack text-base font-bold mb-4 mt-2"
                                  >
                                    {flyerData?.scene_title}
                                  </Text>
                                )}
                                <Box
                                  as="div"
                                  className={`border-b-[1px] border-t-[1px] border-grey350  ${flyerData?.buy_text ? "px-0 py-4 text-left" : "py-[12.5px] text-center"} `}
                                >
                                  {flyerData?.limit_src && (
                                    <ImageWrapper
                                      src={flyerData?.limit_src ?? ""}
                                      width={84}
                                      height={12}
                                      className="mx-auto"
                                      alt={flyerData?.alt ?? ""}
                                    />
                                  )}
                                  <Text as="p" className="text-brandBlack text-sm">
                                    {flyerData?.limit_left_text}
                                  </Text>
                                </Box>
                                <Box as="div" className="termsdata text-center">
                                  <button
                                    aria-label={flyerData?.terms_btn_text}
                                    className="text-brandSecondary font-bold text-sm underline mt-4 hover:no-underline"
                                    onClick={() => toggleActiveState(index)}
                                  >
                                    {flyerData?.terms_btn_text}
                                  </button>
                                </Box>
                              </Box>
                            </Box>
                          )}
                        </Box>
                        {flyerData?.terms_btn_text && (
                          <Box
                            as="div"
                            className={`absolute left-0 right-0 bg-brandWhite h-full p-0 transition-transform duration-300 ease-in-out z-[9] ${activeIndex === index
                                ? "translate-y-0"
                                : "translate-y-full"
                              }`}
                            style={{ bottom: 0 }}
                          >
                            <Box
                              as="div"
                              className="CardHoverHeader flex items-center justify-center flex-col py-2 px-1 relative"
                            >
                              <button
                                aria-label={"Arrow Icon"}
                                className="rotate-180 closer !p-0"
                                onClick={() => toggleActiveState(index)}
                              >
                                <span className="icon-arrow inline-block [&:before]:w-[28px] w-[28px] h-auto text-sm text-brandBlack [&:before]:absolute [&:before]:left-0 [&:before]:right-0 [&:before]:top-1"></span>
                              </button>
                              <Text
                                as="h4"
                                className="font-bold text-sm mt-[6px]"
                              >
                                {flyerData?.terms_slide_header_text}
                              </Text>
                            </Box>
                            <Box
                              as="div"
                              className="custom-scroll h-[300px] overflow-y-scroll offersCardHoverContent overflow-auto max-h-[calc(100%-98px)] min-h-[calc(100%-98px)] mb-0 bg-grey100 py-2 px-4"
                            >
                              <p className="text-sm mb-4">
                                {flyerData?.terms_slide_desc_text}
                              </p>
                            </Box>
                            <Box
                              as="div"
                              className="text-sm relative offersCardHoverFooter flex items-center justify-between bottom-[0px] w-full py-[8px] px-4 2xs:px-[8px] xs:px-[16px]"
                            >
                              <Text
                                as="p"
                                className="text-sm 2xs:text-xs xs:text-sm"
                              >
                                {flyerData?.terms_start_head}{" "}
                                <strong className="text-sm 2xs:text-xs xs:text-sm">
                                  {flyerData?.terms_start_date}{" "}
                                </strong>
                              </Text>
                              <Text
                                as="p"
                                className="text-sm 2xs:text-xs xs:text-sm"
                              >
                                {flyerData?.terms_end_head}{" "}
                                <strong className="text-sm 2xs:text-xs xs:text-sm">
                                  {flyerData?.terms_end_date}
                                </strong>
                              </Text>
                            </Box>
                          </Box>
                        )}
                      </Box>
                    </Box>
                  ))}
              </Box>
            )}
          </Box>
        </Box>

        {filteredFlyers.length > 15 && visibleItems < filteredFlyers.length && (
          <Box as="div" className="flex justify-center align-center">
            <Button
              variant="outline"
              onClick={loadMore}
              aria-label={"Load More"}
              className="!text-body !font-normal !border-[1px] !leading-5 hover:!border-brandSecondary px-6 py-[10px]"
            >
              Load More
            </Button>
          </Box>
        )}
        <Box
          as="div"
          className="my-8 text-center flex justify-center items-center flex-col gap-4"
        >
          <AdSlot
            id={adsScript?.[path]?.leaderboardBottom_A?.id}
            className=""
          />
          <AdSlot
            id={adsScript?.[path]?.leaderboardBottom_B?.id}
            className="hidden 2lg:flex"
          />
        </Box>
      </Columns>
    </Row>
  );
}
