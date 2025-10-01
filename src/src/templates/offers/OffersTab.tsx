"use client";

import React, { useMemo, useCallback } from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Columns } from "@dxp-feed/ui/Columns";
import { Row, Tab, TabPanel, Tabs, Toast } from "@dxp-feed/ui";
import { Text } from "@dxp-feed/ui/Text";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import WithoutLoginOffersLayout from "./_components/WithoutLoginOffersLayout";
import FeaturedOffersJustForYou from "./JustForYouOffers/FeaturedOffersJustForYou";
import JustForYouOffers from "./JustForYouOffers/JustForYouOffers";
import MuleSidebar from "./MuleSidebar";
import ExpiredOffers from "./PastOffers/ExpiredOffers";
import ReedmedOffers from "./PastOffers/RedeemedOffers";
import { dataLayeOfferView } from "@/helpers/dataLayer";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import { getUTMParameter } from "@/helpers/getUTMParameters";
import OffersFallbackLayout from "./_components/OffersFallbackLayout";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "@/components/Link";
import { sceneStatesTrigger } from "@/utils/redux/gigya/scene";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { showPromotions } from "@/helpers/shoppingListHelper";
import Loader from "@/components/Loader";
import { GlobalSearchSectionsType } from "@/utils/types/algolia";
import { clearFilters } from "@/utils/redux/productsListing";
import MoreOffers from "./GeneralOffers";

interface ITabListOptions {
  index: number;
  label: string;
}
let justForYouEventFired = false;
localStorage.setItem("offerIndex", "0");
type ToastType = "addList" | "removeList" | "";

export default function OffersTab({
  mulesoftOffers,
  isHash,
  addedToListOffers,
  aemData,
}: any) {
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
  const [generalFilters, setGeneralFilters] = useState({ category: "" });
  const [sortOption, setSortOption] = useState<any>({
    loadedoffer: "points:desc",
    pastoffer: "points:desc",
  }); // Default: Points High to Low
  //const [justForYouEventFired, setJustForYouEventFired] = useState(false);
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [activeTab, SetActiveTab] = useState("loadedoffer");
  const [isOpen, setIsOpen] = useState(false);
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const router = useRouter();
  const [tabListOptions, setTabListOptions] = useState<ITabListOptions[]>([]);
  const localStorageRegion = localStorage.getItem("storeRegion") || "";
  const storeRegion = JSON.parse(localStorageRegion);
  const localStorageIndex = localStorage.getItem("offerIndex") || "0";
  const offerIndex = parseInt(localStorageIndex);
  const [selectedOfferTypes, setSelectedOfferTypes] = useState<any>({
    loadedoffer: [],
    pastoffer: [],
  });

  const [toastMessage, setToastMessage] = useState<ToastType>("");

  useEffect(() => {
    // if (aemData) {
    const tabItems =
      aemData?.[":items"]?.["root"]?.[":items"]?.["container"]?.[":items"]?.[
      "container"
      ]?.[":items"]?.["offertabs"]?.[":items"];
    const options = [
      {
        index: 0,
        label:
          tabItems?.["item_1743443068456"]?.["cq:panelTitle"] ??
          "Loaded Digital Offers",
      },
      {
        index: 1,
        label:
          tabItems?.["item_1743443076524"]?.["cq:panelTitle"] ??
          "Past Digital Offers",
      },
      {
        index: 2,
        label:
          tabItems?.["item_1743443054279"]?.["cq:panelTitle"] ?? "More Offers",
      },
    ];
    setTabListOptions(options);
    // }
  }, [aemData]);

  const handleTabClick = (index: number) => {
    SetActiveTab(index === 0 ? "loadedoffer" : "pastoffer");
    handleTabChange(index);
  };

  const openDialog = (type: ToastType) => {
    setToastMessage(type);
    setIsOpen(true);
  };
  const closeDialog = () => setIsOpen(false);

  const { loggedIn: userLoggedIn, scene } = useAppSelector(
    (state) => state.gigyaslice
  );

  // Filter handler for general offers ta

  // Handle sort option change with callback memoization
  const handleSortChange = useCallback(
    (newSortOption: string) => {
      setSortOption((prev: any) => ({
        ...prev,
        [activeTab]: newSortOption,
      }));
    },
    [activeTab]
  );

  // Process mulesoft offers with sorting only (since we removed category filtering)
  const processedMulesoftOffers = useMemo(() => {
    if (!mulesoftOffers) {
      return {
        featuredOffers: [],
        justForYouOffers: [],
        expiredOffers: [],
        redeemedOffers: [],
      };
    }

    // Filter by banner first to reduce data size - safely handle undefined arrays
    const activeOffers = (mulesoftOffers?.activeOffers || []).filter(
      (offer: any) => offer?.bannerInd?.includes(process.env.NEXT_PUBLIC_BANNER)
    );

    const expiredOffers = (mulesoftOffers?.expiredOffers || []).filter(
      (offer: any) => offer?.bannerInd?.includes(process.env.NEXT_PUBLIC_BANNER)
    );

    const redeemedOffers = (mulesoftOffers?.redeemedOffers || []).filter(
      (offer: any) => offer?.bannerInd?.includes(process.env.NEXT_PUBLIC_BANNER)
    );

    // Apply sorting based on sort option - create sort function once
    const currentSort = sortOption?.[activeTab] || "points:desc";

    const [field, direction] = currentSort?.split(":");

    // A single, reusable sort function
    const sortFn = (a: any, b: any) => {
      if (field === "points") {
        // equal items sort equally
        if (a.points === b.points) {
          return 0;
        }

        // nulls sort after anything else
        if (a.points === 0) {
          return 1;
        }
        if (b.points === 0) {
          return -1;
        }

        // otherwise, if we're ascending, lowest sorts first
        if (direction === "asc") {
          return a.points < b.points ? -1 : 1;
        }

        // if descending, highest sorts first
        return a.points < b.points ? 1 : -1;
      } else if (field === "date") {
        const dateA = a?.daysLeft || 0;
        const dateB = b?.daysLeft || 0;

        if (direction === "asc") {
          return dateA - dateB;
        } else {
          return dateB - dateA;
        }
      }
      return 0;
    };

    // Sort all arrays
    const sortedActiveOffers = [...activeOffers].sort(sortFn);
    const sortedExpiredOffers = [...expiredOffers].sort(sortFn);
    const sortedRedeemedOffers = [...redeemedOffers].sort(sortFn);

    // Split active offers into featured and non-featured
    const allFeaturedOffers = sortedActiveOffers.filter(
      (offer) => offer?.featuredReward
    );
    const allJustForYouOffers = sortedActiveOffers.filter(
      (offer) => offer?.featuredReward === false
    );

    return {
      allFeaturedOffers,
      allJustForYouOffers,
      allexpiredOffers: sortedExpiredOffers,
      allRedeemedOffers: sortedRedeemedOffers,
    };
  }, [mulesoftOffers, sortOption]);

  // Destructure processed offers for readability

  const {
    allFeaturedOffers,
    allJustForYouOffers,
    allexpiredOffers,
    allRedeemedOffers,
  } = processedMulesoftOffers;

  const filteredOffers = useMemo(() => {
    if (
      selectedOfferTypes?.loadedoffer?.length == 0 &&
      selectedOfferTypes?.pastoffer?.length == 0
    ) {
      return {
        featuredOffers: allFeaturedOffers,
        justForYouOffers: allJustForYouOffers,
        expiredOffers: allexpiredOffers,
        redeemedOffers: allRedeemedOffers
      };
    }

    const filterFn = (offers: any[]) => {
      const filters = selectedOfferTypes?.[activeTab];
      if (!filters || filters.length === 0) {
        return offers;
      }
      return offers.filter((offer) =>
        filters.includes(String(offer.offerType))
      );
    };

    return {
      featuredOffers:
        activeTab == "loadedoffer"
          ? filterFn(allFeaturedOffers as any[])
          : allFeaturedOffers,
      justForYouOffers:
        activeTab == "loadedoffer"
          ? filterFn(allJustForYouOffers as any[])
          : allJustForYouOffers,
      expiredOffers:
        activeTab == "pastoffer"
          ? filterFn(allexpiredOffers as any[])
          : allexpiredOffers,
      redeemedOffers:
        activeTab == "pastoffer"
          ? filterFn(allRedeemedOffers as any[])
          : allRedeemedOffers,
    };
  }, [
    allFeaturedOffers,
    allJustForYouOffers,
    selectedOfferTypes,
    allexpiredOffers,
    allRedeemedOffers,
    activeTab,
  ]);

  const { featuredOffers, justForYouOffers, expiredOffers, redeemedOffers } = filteredOffers;

  const offerCount =
    (mulesoftOffers?.activeOffers || [])?.filter((offer: any) =>
      offer?.bannerInd?.includes(process.env.NEXT_PUBLIC_BANNER)
    )?.length || 0;

  /** Fire analytics events only once on initial load **/
  useEffect(() => {
    // Only fire if offers data is available
    if (
      !justForYouEventFired &&
      userLoggedIn &&
      mulesoftOffers?.activeOffers?.length > 0
    ) {
      dataLayeOfferView({
        event: "personalized_offers_loaded",
        offer_count: offerCount,
        offer_list_name: "Loaded Offers",
        page_title: document.title,
      });

      sendSalesforceInteraction({
        name: "loadOffer",
        banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
        isAnonymous: Uid ? 0 : 1,
        gigyaUid: Uid,
        screenClass: `${process.env.NEXT_PUBLIC_BASE_URL}/offers`,
        screenName: "offers",
        offerTag: "Personalized Offer",
        offerCount: offerCount,
        utmSource: getUTMParameter("utm_source"),
        utmMedium: getUTMParameter("utm_medium"),
        utmCampaign: getUTMParameter("utm_campaign"),
      });
      justForYouEventFired = true;
    }
  }, [mulesoftOffers, userLoggedIn]);
  // Handle tab change with clean reset of appropriate filters
  const handleTabChange = useCallback(
    (index: number) => {
      setSortOption({ loadedoffer: "points:desc", pastoffer: "points:desc" });
      setSelectedOfferTypes({ loadedoffer: [], pastoffer: [] });
      // product slice clear filter
      dispatch(clearFilters());
      localStorage.setItem("offerIndex", index.toString());
      setActiveTabIndex(index);
      // Reset filters based on which tab we're switching to
      const newParams = new URLSearchParams(searchParams.toString());
      newParams.delete("sort");

      if (index === 2) {
        // General Offers Tab
        setGeneralFilters({ category: "" });
      }
      // Loaded Offers or Past Offers Tab - only reset sort option
      sessionStorage.removeItem("selectedMuleSort");
      router.push(`?${newParams.toString()}`, { scroll: false });
    },
    [activeTabIndex]
  );

  // Set initial active tab based on URL or session storage
  useEffect(() => {
    if (userLoggedIn || isHash) {
      setActiveTabIndex(0);
    }
  }, [userLoggedIn, isHash]);

  const handleFilterChange = useCallback(
    (selectedFilters: string[]) => {
      setSelectedOfferTypes((prev: any) => ({
        ...prev,
        [activeTab]: selectedFilters,
      }));
    },
    [activeTab]
  );

  const [showFiltersInMobileScreen, setShowFiltersInMobileScreen] = useState(false);
  const [showSortDialog, setShowSortDialog] = useState(false);

  const MuleOffersLayout = useCallback(
    ({ children, showFiltersInMobileScreen, showSortDialog, setShowFiltersInMobileScreen, setShowSortDialog }: { children: React.ReactNode, showFiltersInMobileScreen: any, showSortDialog: any, setShowFiltersInMobileScreen: any, setShowSortDialog: any }) => {
      return (
        <>
          <Columns className="col-12 col-sm-12 col-lg-3 col-xl-2">
            <MuleSidebar
              onSortChange={handleSortChange}
              onFilterChange={handleFilterChange}
              selectedFilters={selectedOfferTypes?.[activeTab]}
              setShowFiltersInMobileScreen={setShowFiltersInMobileScreen}
              showFiltersInMobileScreen={showFiltersInMobileScreen}
              setShowSortDialog={setShowSortDialog}
              showSortDialog={showSortDialog}
            />
          </Columns>
          {children}
        </>
      );
    },
    [handleSortChange, activeTab]
  );

  const renderLoadedOffersContent = () => {
    const hasNoOffers =
      allFeaturedOffers &&
      allFeaturedOffers.length === 0 &&
      allJustForYouOffers &&
      allJustForYouOffers.length === 0;

    return (
      <>
        {hasNoOffers ? (
          <OffersFallbackLayout
            fallbackTitle="Currently, there are no offers available."
            fallbackDescription="Please check back again next week for your offers."
          />
        ) : (
          <Row>
            <MuleOffersLayout
              showFiltersInMobileScreen={showFiltersInMobileScreen}
              setShowFiltersInMobileScreen={setShowFiltersInMobileScreen}
              setShowSortDialog={setShowSortDialog}
              showSortDialog={showSortDialog}
            >
              <Columns className="col-12 col-sm-12 col-lg-9 col-xl-10">
                <FeaturedOffersJustForYou
                  filteredOffers={featuredOffers}
                  addedToListOffers={addedToListOffers}
                  isHash={isHash}
                  openDialog={openDialog} // Cross  Verify
                  aemData={aemData}
                  showFiltersInMobileScreen={showFiltersInMobileScreen}
                  setShowFiltersInMobileScreen={setShowFiltersInMobileScreen}
                  setShowSortDialog={setShowSortDialog}
                />
                <JustForYouOffers
                  justForYouOffers={justForYouOffers}
                  addedToListOffers={addedToListOffers}
                  isHash={isHash}
                  openDialog={openDialog} // Cross  Verify
                  aemData={aemData}
                />
              </Columns>
            </MuleOffersLayout>
          </Row>
        )}
      </>
    );
  };

  const renderPastOffersContent = () => {
    return (
      <>
        {allRedeemedOffers?.length === 0 && allexpiredOffers?.length === 0 ? (
          <OffersFallbackLayout
            fallbackTitle="Currently, there are no offers available."
            fallbackDescription="Please check back again next week for your offers."
          />
        ) : (
          <Row>
            <MuleOffersLayout
              showFiltersInMobileScreen={showFiltersInMobileScreen}
              setShowFiltersInMobileScreen={setShowFiltersInMobileScreen}
              setShowSortDialog={setShowSortDialog}
              showSortDialog={showSortDialog}
            >
              <Columns className="col-12 col-sm-12 col-lg-9 col-xl-10">
                {/* {redeemedOffers && redeemedOffers.length > 0 && ( */}
                  <ReedmedOffers
                    redeemedOffers={redeemedOffers}
                    showFiltersInMobileScreen={showFiltersInMobileScreen}
                    setShowFiltersInMobileScreen={setShowFiltersInMobileScreen}
                    setShowSortDialog={setShowSortDialog}
                  />
                {/* )} */}
                {/* {expiredOffers && expiredOffers?.length > 0 && ( */}
                  <ExpiredOffers expiredOffers={expiredOffers} />
                {/* )} */}
                {/* {redeemedOffers?.length === 0 && expiredOffers?.length === 0 && (
                  <div className="text-center py-4">
                    No past offers available at this time.
                  </div>
                )} */}
              </Columns>
            </MuleOffersLayout>
          </Row>
        )}
      </>
    );
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isOpen) {
      timer = setTimeout(() => {
        setIsOpen(false);
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [isOpen]);

  const addSceneCardPopup = () => {
    dispatch(
      sceneStatesTrigger({
        popupType: "addCard",
        suppression: false,
      })
    );
  };
  const [isLoadingData, setIsLoadingData] = useState(true);
  const { storeID } = useStoreDetails();
  const [hideAllPromotions, setHideAllPromotions] = useState<boolean>(false);
  const searchDropdown = useAppSelector((state) => state.aemStaticSearchData);

  useEffect(() => {
    if (storeID) {
      setIsLoadingData(true);
      if (
        searchDropdown?.dropdown?.hidePromotions ||
        showPromotions(
          searchDropdown?.dropdown?.hideallpromotions as string[],
          storeID
        )
      ) {
        setHideAllPromotions(true);
      } else {
        setHideAllPromotions(false);
      }
      setIsLoadingData(false);
    }
  }, [storeID, searchDropdown]);


  return (
    <Box as="div">
      <Row>
        <Columns>
          <Tabs defaultActiveTab={offerIndex}>
            <Box
              as="div"
              className="tab-list flex items-center justify-start w-full md:w-fit"
              role="tablist"
              aria-label="Offers Tabs"
              id="explore_offers"
            >
              {tabListOptions?.map((tab, index) => (
                <Box key={index} id={`explore_offers-${index}`}>
                  {/* added this box for guidance dynamic id*/}
                  <Tab
                    key={index}
                    className="md:w-auto min-h-[64px] xs:min-h-[70px] md:min-h-[10px] md:!px-4 !py-[14px] inline-flex items-center justify-center border-none !text-xs 3xs:!text-sm xs:!text-body !px-2 rounded-t-[8px] text-center"
                    index={tab?.index}
                    label={tab.label}
                    onClick={() => handleTabClick(tab?.index)}
                  />
                </Box>
              ))}
            </Box>
            <Box
              as="div"
              className="border-t-[1px] border-grey350 flex w-full"
            ></Box>
            <Box as="div">
              {/* General Offers Tab - uses OffersSidebar with generalFilters */}
              <TabPanel
                key="general-tab"
                index={2}
                className="lg:mt-0 mt-0 min-h-[400px]"
              >
                {" "}
                <Row>
                  <Box
                    as="div"
                    className="gridouter [&>div>div]:p-3 [&>div>div>nav]:p-0 w-full"
                  >
                    {isLoadingData ? (
                      <Box
                        as="div"
                        className="flex justify-center items-center h-64"
                      >
                        <Loader />
                      </Box>
                    ) : searchDropdown?.dropdown?.hidePromotions ||
                      hideAllPromotions ? (
                      <Box
                        as="div"
                        className="lg:flex items-center justify-center h-full w-full text-center"
                      >
                        <Text
                          as="h2"
                          className="text-3xl font-sans text-brandBlack font-extraBold pb-3 mt-14 md:pb-0 leading-normal"
                        >
                          Currently, there are no promotions.
                        </Text>
                      </Box>
                    ) : (
                      <MoreOffers />
                    )}
                  </Box>
                </Row>
              </TabPanel>

              {/* Loaded Offers Tab - uses simplified MuleSidebar */}
              <TabPanel
                key="loaded-tab"
                index={0}
                className=" lg:mt-[32px] mt-[0px]"
              >
                {userLoggedIn ? (
                  <>
                    {!scene?.cardNumber ? (
                      <OffersFallbackLayout
                        fallbackTitle="Don’t miss out on new Scene+ offers."
                        fallbackDescription="Add your Scene+ number to your Sobeys profile to see your exclusive offers."
                        action={addSceneCardPopup}
                        actionText="Add your Scene+ Card"
                      />
                    ) : (
                      <>{renderLoadedOffersContent()}</>
                    )}
                  </>
                ) : (
                  <>
                    {isHash ? (
                      <>{renderLoadedOffersContent()}</>
                    ) : (
                      <Columns>
                        <WithoutLoginOffersLayout />
                      </Columns>
                    )}
                  </>
                )}
              </TabPanel>

              <TabPanel
                key="past-tab"
                index={1}
                className="lg:mt-[32px] mt-[0px]"
              >
                {userLoggedIn ? (
                  <>
                    {!scene?.cardNumber ? (
                      <OffersFallbackLayout
                        fallbackTitle="Don’t miss out on new Scene+ offers."
                        fallbackDescription="Add your Scene+ number to your Sobeys profile to see your exclusive offers."
                        action={addSceneCardPopup}
                        actionText="Add your Scene+ Card"
                      />
                    ) : (
                      <>{renderPastOffersContent()}</>
                    )}
                  </>
                ) : (
                  <>
                    {isHash ? (
                      <>{renderPastOffersContent()} </>
                    ) : (
                      <Columns>
                        <WithoutLoginOffersLayout />
                      </Columns>
                    )}
                  </>
                )}
              </TabPanel>
            </Box>
          </Tabs>
        </Columns>
      </Row>
      {isOpen && (
        <Toast
          message={
            <Box
              as="div"
              className="flex flex-col md:justify-between md:flex-row items-start p-0 gap-[10px]"
            >
              <Text
                as="p"
                className="text-body text-brandBlack !font-light pb-[0px]"
              >
                <Text as="span" className="!font-normal">
                  {toastMessage === "addList"
                    ? "Your offer was successfully added to your Shopping List."
                    : "Your offer was successfully removed from your Shopping List."}
                </Text>
              </Text>
              {toastMessage === "addList" && (
                <Link
                  href="/shopping-list"
                  className="block ml-[0px] font-bold text-primary600 text-body underline hover:no-underline"
                >
                  View List
                </Link>
              )}
            </Box>
          }
          onClose={() => { }}
          position="top"
          autoCloseDuration={3000}
          closeButton={
            <span
              onClick={closeDialog}
              className={`icon-close text-brandBlack font-bold ml-3 cursor-pointer`}
            />
          }
          className={`max-w-[90%] md:max-w-[575px] w-[100%] outline-none bg-primary100 top-[150px]`}
        />
      )}
    </Box>
  );
}
