import Link from "@/components/Link";
import SideBarTemplate from "@/templates/algolia/SideBarTemplate";
import LoadMoreOfferAlgolia from "@/templates/offers/GeneralOffers/LoadMoreOffers";
import {
  ALL_PRODUCTS,
  CLEAR_ALL_PRODUCT_ATTRIBUTES,
  DEFAULT_SORT_LABEL,
  FLYER_PROMOTIONS_SOURCE,
  ITEMS_PER_PAGE,
  PRODUCT_FILTERS,
  PRODUCT_FILTERS_ATTRIBUTES,
  PRODUCTS,
  TAB,
} from "@/utils/constant";
import {
  useAppDispatch,
  useAppSelector,
  useCallback,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { setCurrentPage } from "@/utils/redux/ads";
import { setPagecount } from "@/utils/redux/common/pagination";
import { setSubcategory } from "@/utils/redux/productsListing";
import { getAemData } from "@/utils/redux/productsListing/aemContentSlice/actions";
import { useHierarchicalMenu, useHits, usePagination } from "@dxp-feed/algolia";
import { Box, Button, Columns, Row, Tag, Text } from "@dxp-feed/ui";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ButtonHTMLAttributes, FC, useMemo, useRef } from "react";
import FlyerGridCard from "./FlyerGridCard";
import { getAlcoholStoreFilter } from "@/helpers/productsFilterHelper";
import {
  incrementDisplayedCount,
  resetDisplayedCount,
  resetFlyerData,
  setFlyerData,
  setGetMoreDataFromAlgolia,
  setLoading,
} from "@/utils/redux/flyer";
import { promotionMapping } from "@/utils/promotions";
import { dataLayerProductViewList } from "@/helpers/dataLayer";
import { getPromotionsAlgoliaFilter } from "@/helpers/useCommonFunctions";

interface FlyerGridProps {
  text?: string;
  isSearchPage?: boolean;
  searchQuery?: string;
  headingParam?: string
}

const FlyerGrid: FC<FlyerGridProps> = ({ isSearchPage, headingParam }) => {
  const { items: rawhits } = useHits();
  const hitsItems = useMemo(() => {
    if (!rawhits) return [];
    return rawhits.map((item) => ({ ...item })); // shallow copy ensures stability
  }, [JSON.stringify(rawhits.map((h) => h.objectID))]);

  const { filter: filters } = useAppSelector((state) => state.offersSlice);
  const router = useRouter();
  const [fylerItems, setFlyerItems] = useState(hitsItems);
  const { subcategory, filter } = useAppSelector(
    (state) => state.productsSlice
  );
  const { itemOrder } = useAppSelector((state) => state.getProductAemDataSlice);
  const dispatch = useAppDispatch();
  const [isCategoryVisible, setIsCategoryVisible] = useState(false);
  const [isSortVisible, setIsSortVisible] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const searchParams = useSearchParams();
  const urlParam = searchParams.get(TAB);
  const { pagecount } = useAppSelector((state) => state.paginationSlice);
  const itemsPerPageQuery: any = searchParams.get(ITEMS_PER_PAGE);
  const perPage: number = parseInt(itemsPerPageQuery ?? pagecount);
  const [PagecountDefault, setPagecountDefault] = useState(perPage);
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [sortOption, setSortOption] = useState<string>(DEFAULT_SORT_LABEL);
  const pathname = usePathname();
  const isInitialMount = useRef(true);
  const previousHitsRef = useRef<any[]>([]);
  const { storeID, storeRegion } = useStoreDetails();
  const [showSideBar, setShowSideBar] = useState(true);
  const [page, setPage] = useState<number>(0);



  const { items: category } = useHierarchicalMenu({
    limit: 1000,
    attributes: PRODUCT_FILTERS_ATTRIBUTES.map((ele) => ele.attribute),
  });

  const {
    flyerData,
    displayedCount,
    hasMore,
    getMoreDataFromAlgolia,
  } = useAppSelector((state) => state.flyerDataSlice);

  const displayedFlyerData = useMemo(() => flyerData.slice(0, displayedCount), [flyerData, displayedCount]) as any[];

  const { refine } = usePagination();

  const toggleCategory = () => setIsCategoryVisible((prev) => !prev);
  const toggleSort = () => setIsSortVisible((prev) => !prev);
  const closeSortHandler = () => setIsSortVisible(false);
  const toggleFilter = useCallback(() => setIsFilterVisible((prev) => !prev), []);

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

  useEffect(() => {
    dispatch(setSubcategory(ALL_PRODUCTS));
    dispatch(setPagecount(100));
    setIsInitialized(true);
    void dispatch(getAemData());
  }, [dispatch]);

  useEffect(() => {
    if (!isInitialized) return;
    if (
      subcategory !== ALL_PRODUCTS &&
      (!urlParam || urlParam === PRODUCTS) &&
      !isSearchPage
    ) {
      const newParams = new URLSearchParams(searchParams);
      const queryString = `?${newParams.toString()}`;
      dispatch(setCurrentPage(`${pathname}${queryString}`));
      router.replace(`${pathname}${queryString}`, { scroll: false });
    }
  }, [subcategory]);

  const fetchPromotionsData = useCallback(
    async (flyer: any) => {
      try {
        dispatch(setLoading(true));
        const data = await promotionMapping(flyer);

        if (data && data.length > 0) {
          if (!storeID) return;

          const matchedItems = flyer.filter((hitItem: any) => {
            const matchingFlyer = data.find(
              (item: any) => item.objectID === hitItem.objectID
            );

            if (matchingFlyer && matchingFlyer?.promotionSource === FLYER_PROMOTIONS_SOURCE)
              return true;

            return false;
          });

          dispatch(setFlyerData(matchedItems));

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
    [storeID, dispatch, displayedCount]
  );



  // Effect to handle store changes and hits accumulation
  useEffect(() => {
    if (!hitsItems?.length) {
      dispatch(setGetMoreDataFromAlgolia(false));
      return;
    }

    const hitsChanged = JSON.stringify(hitsItems) !== JSON.stringify(previousHitsRef.current);

    if (hitsChanged) {
      if (isInitialMount.current) {
        fetchPromotionsData(hitsItems);
        previousHitsRef.current = hitsItems;
        isInitialMount.current = false;
      } else {
        const existingIds = new Set(flyerData.map((item) => item.objectID));
        const newItems = hitsItems.filter((item) => !existingIds.has(item.objectID));

        if (newItems.length > 0) {
          const updatedOfferItems = [...flyerData, ...newItems];
          fetchPromotionsData(updatedOfferItems);
        }

        previousHitsRef.current = hitsItems;
      }

      // Check if we need more data
      if (hitsItems.length === 100) {
        dispatch(setGetMoreDataFromAlgolia(true));
      } else {
        dispatch(setGetMoreDataFromAlgolia(false));
      }
    }

  }, [hitsItems, storeID, filter, filters, flyerData, dispatch, fetchPromotionsData]);


  const handleLoadMore = () => {
    dispatch(incrementDisplayedCount());
    if (
      getMoreDataFromAlgolia &&
      displayedFlyerData?.length + 15 > flyerData?.length
    ) {
      refine(page + 1);
      setPage(page + 1);
    }
  };

  useEffect(() => {
    const shouldReset = filter?.length > 0 || filters?.length > 0 || storeID;
    if (shouldReset) {
      setFlyerItems([]);
      previousHitsRef.current = hitsItems;
    }
  }, [filter, filters]);

  useEffect(() => {
    dispatch(resetFlyerData());
    dispatch(resetDisplayedCount());
    previousHitsRef.current = hitsItems;
  }, [filter, storeID, filters]);

  useEffect(() => {
    const hasData =
      (filter?.length || 0) > 0 ||
      (filters?.length || 0) > 0 ||
      !(hitsItems?.length === 0 && flyerData?.length === 0);
    setShowSideBar(hasData);
  }, [hitsItems, filter, filters, flyerData]);

  useEffect(() => {
    if (history.scrollRestoration) {
      history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);



  // const productfilterwithStore = getAlcoholStoreFilter(storeID, storeRegion);
  const productfilterwithStore = useMemo(() => getAlcoholStoreFilter(storeID, storeRegion), [storeID, storeRegion]);

  const algoliaFilters = useMemo(() => `${productfilterwithStore} AND ${getPromotionsAlgoliaFilter(true)}`, [productfilterwithStore]);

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
      closeCat={() => setIsCategoryVisible(false)}
      type={PRODUCTS}
      clearFilterAttributes={[
        ...PRODUCT_FILTERS_ATTRIBUTES,
        ...CLEAR_ALL_PRODUCT_ATTRIBUTES,
      ]}
      filters={algoliaFilters}
      showSideBar={showSideBar}
      pagePath="flyer"
      setSortOption={setSortOption}
      showPagination={false}
    >
      <Box as="div">
        <Row>
          <Columns className="col-12 col-sm-12 col-lg-12 col-xl-12">
            {/* <Box
              as="div"
              className='relative filter-mobile flex flex-col-reverse sm:flex-row justify-between w-full gap-2 lg:!hidden bg-grey100 py-4 mb-6 before:block before:content-[" "] before:absolute before:top-0 before:left-[-24px] before:right-[-24px] 2md:before:left-[-48px] 2md:before:right-[-48px] before:bottom-0 before:bg-grey100'
            > */}
              {/* <Box as="div" className="flex flex-col 4xs:flex-row gap-2">
                <Button
                  variant="outlneWhite"
                  onClick={toggleFilter}
                  aria-label={`Filters ${filter.length > 0 && `(${filter.length})`}`}
                  className="w-full sm:w-auto border bg-brandWhite border-grey350 font-light text-sm 2xs:text-body gap-1 2xs:gap-2"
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
                  </Text>a
                </Button>
                <Button
                  variant="outlneWhite"
                  onClick={toggleSort}
                  aria-label={sortOption}
                  disabled={fylerItems?.length === 0}
                  className="w-full sm:w-auto border bg-brandWhite border-grey350 font-light text-sm 2xs:text-body gap-1 2xs:gap-2"
                >
                  <Text
                    as="span"
                    className="icon-swap w-[12px] h-[12px] text-[12px] 2xs:w-[18px] 2xs:h-[18px] 2xs:text-[18px] flex items-center justify-center text-grey950"
                  ></Text>
                  {sortOption}
                </Button>
              </Box>
              {category?.length > 0 && (
                <Box as="div" className="flex">
                  <Button
                    variant="outlneWhite"
                    onClick={toggleCategory}
                    aria-label="All Category"
                    className="w-full sm:w-auto border bg-brandWhite border-grey350 font-light text-sm 2xs:text-body gap-1 2xs:gap-2"
                  >
                    <Text
                      as="span"
                      className="icon-grid w-[10px] h-[10px] text-[10px] 2xs:w-[15px] 2xs:h-[15px] 2xs:text-[15px] flex items-center justify-center text-grey950"
                    ></Text>
                    All Category
                  </Button>
                </Box>
              )}
            </Box> */}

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


              {displayedFlyerData && displayedFlyerData?.length > 0 ? (
                <Box as="div" className="">
                  <FlyerGridCard
                    headingParam={headingParam}
                    // displayedFlyerData={displayedFlyerData}
                    flyerItems={displayedFlyerData}
                    isSearchPage={isSearchPage}
                  />
                </Box>
              ) : (
                <Box
                  as="div"
                  className="lg:flex items-center justify-center h-full w-full text-center"
                >
                  <Box as="div" className="">
                    <Text
                      as="h2"
                      className="text-3xl font-sans text-brandBlack font-extraBold"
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
                  </Box>
                </Box>
              )}
          </Columns>
        </Row>
      </Box>
      {((hasMore && displayedFlyerData?.length > 0) || getMoreDataFromAlgolia) && (
        <div className="flex flex-col gap-4 justify-center items-center w-[100%] mt-8">
          <LoadMoreButton
            onClick={handleLoadMore}
            disabled={!(getMoreDataFromAlgolia || hasMore)}
          />
        </div>
      )}
    </SideBarTemplate>
  );
};

export default FlyerGrid;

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
