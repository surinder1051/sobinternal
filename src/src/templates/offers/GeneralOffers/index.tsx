"use client";
import SideBarTemplate from "@/templates/algolia/SideBarTemplate";
import {
    ALL_PRODUCTS,
    CLEAR_ALL_PRODUCT_ATTRIBUTES,
    DEFAULT_SORT_LABEL,
    ITEMS_PER_PAGE,
    PRODUCT_FILTERS,
    PRODUCT_FILTERS_ATTRIBUTES,
    PRODUCTS,
    PromotionKeys,
    TAB,
    TPromotionKeys,
} from "@/utils/constant";
import {
    useAppDispatch,
    useAppSelector,
    useEffect,
    useState,
    useMemo,
    useCallback,
    useRef,
} from "@/utils/hooks/reactUseCustomHooks";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { setPagecount } from "@/utils/redux/common/pagination";
import { setSubcategory } from "@/utils/redux/productsListing";
import { useHierarchicalMenu, useHits, usePagination } from "@dxp-feed/algolia";
import { Box, Button, Columns, Row, Tag, Text } from "@dxp-feed/ui";
import { getUnixTime } from "date-fns";
import Link from "@/components/Link";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import { ButtonHTMLAttributes, FC } from "react";
import GeneralOffersCard from "./GeneralOffersCard";
import { getAemData } from "@/utils/redux/productsListing/aemContentSlice/actions";
import { dataLayeOfferView } from "@/helpers/dataLayer";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import { getUTMParameter } from "@/helpers/getUTMParameters";
import { promotionMapping } from "@/utils/promotions";
import {
    incrementDisplayedCount,
    resetDisplayedCount,
    resetGeneralOffers,
    setGeneralOffers,
    setLoading,
    setNeedMoreDataFromAlgolia,
} from "@/utils/redux/generalOffers";
import { showPromotions } from "@/helpers/shoppingListHelper";
import { getAlcoholStoreFilter } from "@/helpers/productsFilterHelper";
import { getPromotionsAlgoliaFilter } from "@/helpers/useCommonFunctions";

interface GeneralOffersProps {
    text?: string;
    isSearchPage?: boolean;
    searchQuery?: string;
}

const MoreOffers: FC<GeneralOffersProps> = ({ isSearchPage }) => {
    const { items: hitsItems } = useHits();
    const { subcategory, filter } = useAppSelector(
        (state) => state.productsSlice
    );
    const { filter: filters } = useAppSelector((state) => state.offersSlice);
    const { generalOffers, displayedCount, hasMore, needMoreDataFromAlgolia } = useAppSelector(
        (state) => state.generalOffersSlice
    );
    const { pagecount } = useAppSelector((state) => state.paginationSlice);
    const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
    const searchDropdown = useAppSelector((state) => state.aemStaticSearchData);

    const { items: category } = useHierarchicalMenu({
        limit: 1000,
        attributes: PRODUCT_FILTERS_ATTRIBUTES.map((ele) => ele.attribute),
    });

    const router = useRouter();
    const dispatch = useAppDispatch();
    const [isCategoryVisible, setIsCategoryVisible] = useState(false);
    const [isSortVisible, setIsSortVisible] = useState(false);
    const [isFilterVisible, setIsFilterVisible] = useState(false);
    const [isInitialized, setIsInitialized] = useState(false);
    const [sortOption, setSortOption] = useState<string>(DEFAULT_SORT_LABEL);
    const pathname = usePathname();
    const { storeID, storeRegion } = useStoreDetails();
    const currentDate = useMemo(() => getUnixTime(new Date()), []);
    const searchParams = useSearchParams();
    const itemsPerPageQuery: any = searchParams.get(ITEMS_PER_PAGE);
    const perPage: number = parseInt(itemsPerPageQuery ?? pagecount);
    const urlParam = searchParams.get(TAB);
    const [page, setPage] = useState<number>(0);
    const [showSideBar, setShowSideBar] = useState(true);

    // Refs for tracking previous values
    const previousHitsRef = useRef<any[]>([]);
    const previousValRef = useRef(0);
    const isInitialMount = useRef(true);
    const previousStoreIDRef = useRef<string | undefined>(storeID);
    const previousFilterRef = useRef<any[]>([]);
    const previousFiltersRef = useRef<any[]>([]);

    const { refine } = usePagination();

    const displayedOffers = useMemo(() => generalOffers.slice(0, displayedCount), [generalOffers, displayedCount]) as any[];

    // Memoized filter values
    const productfilterwithStore = useMemo(() => getAlcoholStoreFilter(storeID, storeRegion), [storeID, storeRegion]);

    const algoliaFilters = useMemo(() => `${productfilterwithStore} AND ${getPromotionsAlgoliaFilter()}`, [productfilterwithStore]);

    // Toggle functions
    const toggleCategory = () => setIsCategoryVisible((prev) => !prev);
    const toggleSort = () => setIsSortVisible((prev) => !prev);
    const toggleFilter = useCallback(() => setIsFilterVisible((prev) => !prev), []);
    const closeSortHandler = () => setIsSortVisible(false);

    // Fetch promotions data with memoization
    const fetchPromotionsData = useCallback(
        async (offers: any) => {
            try {
                dispatch(setLoading(true));
                const data = await promotionMapping(offers);

                if (data && data.length > 0) {
                    if (!storeID) return;

                    const matchedItems = offers.filter((hitItem: any) => {
                        const matchingOffer = data.find(
                            (offer: any) =>
                                offer?.objectID === hitItem?.objectID &&
                                (offer?.memberType?.includes("Y") ||
                                    (!offer?.memberType?.includes("Y") && offer?.newMemberType == "N"))
                        );
                        if (!matchingOffer) return false;

                        const key = matchingOffer.offerType
                            ? PromotionKeys[matchingOffer.offerType as TPromotionKeys]
                            : undefined;

                        const dropdownValue =
                            key && searchDropdown?.dropdown
                                ? searchDropdown.dropdown[key as keyof typeof searchDropdown.dropdown]
                                : undefined;
                        const shouldShowPromotion = showPromotions(
                            (dropdownValue as string[]) ?? [],
                            storeID
                        );

                        return !shouldShowPromotion;
                    });

                    dispatch(setGeneralOffers(matchedItems));

                    if (displayedCount === 0) {
                        dispatch(incrementDisplayedCount());
                    }
                }
                return data ?? [];
            } catch (error) {
                console.error("Error fetching promotions data", error);
                return [];
            } finally {
                dispatch(setLoading(false));
            }
        },
        [storeID, dispatch, displayedCount, searchDropdown]
    );

    // Initialize component
    useEffect(() => {
        dispatch(setSubcategory(ALL_PRODUCTS));
        dispatch(setPagecount(100));
        setIsInitialized(true);
        void dispatch(getAemData());
    }, [dispatch]);

    // Handle body scroll based on visibility states
    useEffect(() => {
        if (isFilterVisible || isSortVisible || isCategoryVisible) {
            document.body.classList.add("noScroll");
        } else {
            document.body.classList.remove("noScroll");
        }

        return () => {
            document.body.classList.remove("noScroll");
        };
    }, [isFilterVisible, isSortVisible, isCategoryVisible]);

    // Update URL when subcategory changes
    useEffect(() => {
        if (!isInitialized) return;
        if (subcategory !== ALL_PRODUCTS && (!urlParam || urlParam === PRODUCTS) && !isSearchPage) {
            const newParams = new URLSearchParams(searchParams);
            const queryString = `?${newParams.toString()}`;
            router.replace(`${pathname}${queryString}`, { scroll: false });
        }
    }, [subcategory, isInitialized, urlParam, isSearchPage, searchParams, pathname, router]);

    // Main effect for handling hits data
    useEffect(() => {
        if (!hitsItems?.length) {
            dispatch(setNeedMoreDataFromAlgolia(false));
            return;
        }

        const hitsChanged = JSON.stringify(hitsItems) !== JSON.stringify(previousHitsRef.current);

        if (hitsChanged) {

            if (isInitialMount.current) {
                fetchPromotionsData(hitsItems);
                previousHitsRef.current = hitsItems;
                isInitialMount.current = false;
            } else {
                const existingIds = new Set(generalOffers.map((item) => item.objectID));
                const newItems = hitsItems.filter((item) => !existingIds.has(item.objectID));

                if (newItems.length > 0) {
                    const updatedOfferItems = [...generalOffers, ...newItems];
                    fetchPromotionsData(updatedOfferItems);
                }

                previousHitsRef.current = hitsItems;
            }

            // Check if we need more data
            if (hitsItems.length === 100) {
                dispatch(setNeedMoreDataFromAlgolia(true));
            } else {
                dispatch(setNeedMoreDataFromAlgolia(false));
            }
        }
    }, [hitsItems, storeID, filter, filters, generalOffers, dispatch, fetchPromotionsData]);

    useEffect(() => {
        const shouldReset = filter?.length > 0 || filters?.length > 0 || storeID;
        if (shouldReset) {
            previousHitsRef.current = [];
        }
    }, [filter, filters]);

    useEffect(() => {
        dispatch(resetGeneralOffers());
        dispatch(resetDisplayedCount());
        previousHitsRef.current = hitsItems;
        isInitialMount.current = true;
    }, [filter, storeID, filters]);

    // Track value differences for analytics
    const ValueDifferenceTracker = (value: number) => {
        const previousValueRef = useRef<number | null>(null);
        const [difference, setDifference] = useState<number | null>(null);

        useEffect(() => {
            if (previousValueRef.current !== null) {
                setDifference(value - previousValueRef.current);
            }
            previousValueRef.current = value;
        }, [value]);

        return difference;
    };

    const count: any = ValueDifferenceTracker(displayedOffers?.length) || 0;

    // Analytics effect
    useEffect(() => {
        const previousVal = previousValRef.current;
        const newofferVal = displayedOffers?.length - (previousVal as number);

        if (page >= 0 && newofferVal > 0) {
            dataLayeOfferView({
                event: "mass_offers_displayed",
                offer_count: newofferVal?.toString() ?? "0",
                offer_list_name: "General Offer",
                page_title: document.title,
            });

            sendSalesforceInteraction({
                name: "loadOffer",
                banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
                isAnonymous: Uid ? 0 : 1,
                gigyaUid: Uid,
                screenClass: `${process.env.NEXT_PUBLIC_BASE_URL}/offers`,
                screenName: "offers",
                offerTag: "Mass Offer",
                offerCount: newofferVal ?? "",
                utmSource: getUTMParameter("utm_source"),
                utmMedium: getUTMParameter("utm_medium"),
                utmCampaign: getUTMParameter("utm_campaign"),
            });
            previousValRef.current = displayedOffers.length;
        }
    }, [displayedOffers.length, page, Uid]);

    // Update sidebar visibility
    useEffect(() => {
        const hasData =
            (filter?.length || 0) > 0 ||
            (filters?.length || 0) > 0 ||
            !(hitsItems?.length === 0 && generalOffers?.length === 0);
        setShowSideBar(hasData);
    }, [hitsItems, filter, filters, generalOffers]);

    const handleLoadMore = () => {
        dispatch(incrementDisplayedCount());
        if (needMoreDataFromAlgolia && displayedOffers?.length + 15 > generalOffers?.length) {
            refine(page + 1);
            setPage(page + 1);
        }
    };

    console.log(hasMore, needMoreDataFromAlgolia, (hasMore && displayedOffers?.length > 0) || needMoreDataFromAlgolia, "hasMore")


    return (
        <SideBarTemplate
            breadcrumbList={[]}
            isUlVisible={isFilterVisible}
            isCatVisible={isCategoryVisible}
            closeUl={() => setIsFilterVisible(false)}
            filterData={PRODUCT_FILTERS}
            isSortVisible={isSortVisible}
            closeSort={closeSortHandler}
            isSearchPage={false}
            type={PRODUCTS}
            closeCat={() => setIsCategoryVisible(false)}
            clearFilterAttributes={[
                ...PRODUCT_FILTERS_ATTRIBUTES,
                ...CLEAR_ALL_PRODUCT_ATTRIBUTES,
            ]}
            filters={algoliaFilters}
            adSlots={false}
            showSideBar={showSideBar}
            setSortOption={setSortOption}
            showPagination={false}
            displayedOffers={displayedOffers}
        >
            <Box as="div">
                <Row>
                    <Columns className="col-12 col-sm-12 col-lg-12 col-xl-12">
                        {/* <Box
                            as="div"
                            className='relative filter-mobile flex flex-col-reverse sm:flex-row justify-between w-full gap-2 lg:!hidden bg-grey100 py-4 mb-6 before:block before:content-[" "] before:absolute before:top-0 before:left-[-24px] before:right-[-24px] 2md:before:left-[-48px] 2md:before:right-[-48px] before:bottom-0 before:bg-grey100'
                        > */}
                        <Box
                            as="div"
                            className="relative filter-mobile flex lg:!hidden items-center justify-end mb-6"
                        >
                            <Button
                                className="text-grey950 font-bold text-lg rounded-full justify-end border border-grey350 w-10 h-10 bg-transparent flex items-center justify-center hover:bg-transparent hover:border-grey350 focus:bg-transparent focus:border-grey350 before:hidden"
                                onClick={toggleCategory}
                                aria-label="Category"
                                size="none"
                            >
                                <Text
                                    as="span"
                                    className="icon-grid w-[20px] h-[20px] text-[20px] flex items-center justify-center text-grey950"
                                ></Text>
                            </Button>
                            <Button
                                className="text-grey950 font-bold text-lg rounded-full justify-end border border-grey350 w-10 h-10 bg-transparent flex items-center justify-center ml-2 hover:bg-transparent hover:border-grey350 focus:bg-transparent focus:border-grey350 before:hidden"
                                onClick={toggleFilter}
                                aria-label="Filter"
                                size="none"
                            >
                                <Text
                                    as="span"
                                    className="icon-filter w-[12px] h-[12px] text-[12px] flex items-center justify-center text-grey950 relative left-[-2px]"
                                ></Text>
                            </Button>
                            <Button
                                className="text-grey950 font-bold text-lg rounded-full justify-end border border-grey350 w-10 h-10 bg-transparent flex items-center justify-center ml-2 hover:bg-transparent hover:border-grey350 focus:bg-transparent focus:border-grey350 before:hidden"
                                onClick={toggleSort}
                                aria-label="Sort"
                                size="none"
                            >
                                <Text
                                    as="span"
                                    className="icon-swap w-[16px] h-[16px] text-[16px] flex items-center justify-center text-grey950"
                                ></Text>
                            </Button>
                        </Box>
                        {/* <Box as="div" className="flex flex-col 4xs:flex-row gap-2">
                                <Button
                                    variant="outlneWhite"
                                    onClick={toggleFilter}
                                    aria-label={`Filters ${filter.length > 0 && `(${filter.length})`}`}
                                    className="w-full sm:w-auto border bg-brandWhite border-neutral200 font-light text-sm 2xs:text-body gap-1 2xs:gap-2"
                                >
                                    <Text
                                        as="span"
                                        className="icon-filter w-[13px] h-[9px] text-[9px] 2xs:w-[13px] 2xs:h-[9px] 2xs:text-[9px] flex items-center justify-center text-grey950"
                                    ></Text>
                                    <Text as="span">
                                        Filters
                                        <Text as="span" className="ml-1">
                                            {filter.length > 0 && `(${filter.length})`}
                                        </Text>
                                    </Text>
                                </Button>
                                <Button
                                    variant="outlneWhite"
                                    onClick={toggleSort}
                                    disabled={displayedOffers?.length === 0}
                                    aria-label="swap icon"
                                    className="w-full sm:w-auto border bg-brandWhite border-neutral200 font-light text-sm 2xs:text-body gap-1 2xs:gap-2"
                                >
                                    <Text
                                        as="span"
                                        className="icon-swap w-[12px] h-[12px] text-[12px] 2xs:w-[18px] 2xs:h-[18px] 2xs:text-[18px] flex items-center justify-center text-grey950"
                                    ></Text>
                                    {sortOption}
                                </Button>
                            </Box> */}

                        {/* {category.length > 0 && (
                                <Box as="div" className="flex">
                                    <Button
                                        variant="outlneWhite"
                                        onClick={toggleCategory}
                                        className="w-full sm:w-auto border bg-brandWhite border-neutral200 font-light text-sm 2xs:text-body gap-1 2xs:gap-2"
                                        aria-label="All Category"
                                    >
                                        <Text
                                            as="span"
                                            className="icon-grid w-[10px] h-[10px] text-[10px] 2xs:w-[15px] 2xs:h-[15px] 2xs:text-[15px] flex items-center justify-center text-grey950"
                                        ></Text>
                                        All Category
                                    </Button>
                                </Box>
                            )} */}
                        {/* </Box> */}
                        {displayedOffers && displayedOffers?.length > 0 ? (
                            <Box as="div" className="">
                                <GeneralOffersCard
                                    offerItems={displayedOffers}
                                    isSearchPage={isSearchPage}
                                />
                            </Box>
                        ) : (
                            <Box
                                as="div"
                                className="lg:flex items-center justify-center h-full w-full text-center"
                            >
                                <Box as="div">
                                    <>
                                        <Text
                                            as="h2"
                                            className={
                                                "text-3xl font-sans text-brandBlack font-extraBold pb-3 md:pb-0 leading-normal"
                                            }
                                        >
                                            No data match your selected filters.
                                        </Text>

                                        {isCategoryVisible ? (
                                            <>
                                                <Box className="flex justify-center gap-2 mt-4">
                                                    <Tag
                                                        variant="secondary"
                                                        className="!rounded-[4px] px-2 !py-1 !bg-[rgba(122,122,122,0.12)] backdrop-blur-[5px] flex gap-1"
                                                    >
                                                        {"Fruits"}
                                                        <Link href="/products">
                                                            <Text
                                                                as="span"
                                                                className="icon-close text-brandBlack text-[14px] font-bold cursor-pointer w-6 h-6 flex items-center justify-center"
                                                            ></Text>
                                                        </Link>
                                                    </Tag>
                                                </Box>
                                                <Text as="p" className="mt-4 text-brandBlack text-body">
                                                    Try adjusting your options to discover new
                                                    possibilities!
                                                </Text>
                                            </>
                                        ) : null}
                                    </>
                                </Box>
                            </Box>
                        )}
                    </Columns>
                </Row>
                {((hasMore && displayedOffers?.length > 0) || needMoreDataFromAlgolia) && (
                    <div className="flex flex-col gap-4 justify-center items-center w-[100%] mt-8">
                        <LoadMoreButton
                            onClick={handleLoadMore}
                            disabled={!(needMoreDataFromAlgolia || hasMore)}
                        />
                    </div>
                )}
            </Box>
        </SideBarTemplate>
    );
};

export default MoreOffers;

const LoadMoreButton = (props: ButtonHTMLAttributes<HTMLButtonElement>) => {
    const { disabled, ...rest } = props;
    return (
        <Box as="div" className="py-1 px-2">
            <Button
                variant="outline"
                {...rest}
                disabled={disabled}
                aria-label="Load More"
                className={`font-normal !text-body py-2.5 px-6 md:w-auto w-full flex-1 md:flex-auto md:max-w-max ${disabled
                    ? "cursor-not-allowed opacity-50"
                    : "cursor-pointer hover:bg-brandSecondaryDark"
                    }`}
            >
                Load More
            </Button>
        </Box>
    );
};
