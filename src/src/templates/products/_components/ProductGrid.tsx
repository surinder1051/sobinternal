"use client";
import React from "react";
import OfferCard from "@/components/OfferCard";
import AdSlot from "@/helpers/gpt";
import { adsScript } from "@/utils/adsTempConstant";
import {
  useAppDispatch,
  useAppSelector,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import useMediaQuery from "@/utils/hooks/useMediaQuery";
import { ProductType } from "@/utils/types/product";
import useGoogleAdsReload from "@/utils/hooks/useGoogleAdsReload";
import { Box, Button, Columns, Row, Tag, Text } from "@dxp-feed/ui";
import {
  GLOBAL_SEARCH_RESULTS_SECTIONS,
  NO_FILTERED_RESULTS_PROP_FOR_POPULAR_PRODUCTS_SLIDER,
  SHORTING_PRODUCTS,
} from "@/utils/constant";
import { useAlgoliaViewAnalyticsEvent } from "@/utils/hooks/useAlgoliaViewAnalyticsEvent";
import { useHits, usePagination, useSortBy } from "@dxp-feed/algolia";
import { dataLayerProductViewList } from "@/helpers/dataLayer";
import { setFavouriteMessage } from "@/utils/redux/favouriteProduct";
import { setShoppingMessage } from "@/utils/redux/shoppingList";
import { getItems } from "@/helpers/useCommonFunctions";
import PopularSliderSection from "@/templates/home/_components/Search/PopularSliderSection";
import { RefineFunctions, useRefine } from "@/templates/provider/RefineContext";
import { setFilters } from "@/utils/redux/productsListing";
import { usePathname, useSearchParams } from "next/navigation";
import PageContainer from "@/components/Common/PageContainer";
import HightlightMap from "./HighlightMap";
import parse from "html-react-parser";
import { useTrendingItems } from "@/utils/hooks/useTrendingItems";

interface ProductGridProps {
  isSearchPage: boolean;
  gridClass?: string;
  searchQuery?: string;
  toggleFilter?: () => void;
  toggleCategory?: () => void;
  toggleSort?: () => void;
  isBrandPage?: boolean;
}

export const ProductGrid = ({
  isSearchPage,
  gridClass,
  searchQuery = "",
  toggleFilter,
  toggleCategory,
  toggleSort,
  isBrandPage = false,
}: ProductGridProps) => {
  const { items: hitsItems } = useHits();
  const { data: popularItems, isLoading: popularItemsLoading } =
    useTrendingItems(hitsItems.length === 0);

  const [items, setItems] = useState(
    getItems(searchQuery, isSearchPage, hitsItems, popularItems?.products?.hits)
  );
  const { algoliaLoading } = useAppSelector((state) => state.algoliaDataSlice);
  const { subcategory, showHighlight, filter } = useAppSelector(
    (state) => state.productsSlice
  );

  const { refineFunctions } = useRefine();

  const handleProductFilterRemove = (
    filterType: keyof RefineFunctions,
    itemName: string,
    itemValue: string
  ) => {
    if (refineFunctions[filterType]) {
      if (filterType != "flyer") {
        dispatch(
          setFilters({
            filter: filterType,
            filterName: itemName,
            filterValue: itemValue,
          })
        );
      }

      if (filterType == "allergens") {
        refineFunctions[filterType]();
      } else {
        refineFunctions[filterType](itemValue);
      }
    }
  };

  const searchParams = useSearchParams();
  const sortParam = searchParams.get("sort");

  const { options, currentRefinement: sortRefinement } = useSortBy({
    items: SHORTING_PRODUCTS,
  });

  const heading: string = useMemo(() => {
    return options.find((option) => option.value === sortRefinement)
      ?.label as string;
  }, [options, sortRefinement]);

  const sortLabel = "Select Sorting...";

  useEffect(() => {
    setItems(
      getItems(
        searchQuery,
        isSearchPage,
        hitsItems,
        popularItems?.products?.hits
      )
    );
  }, [isSearchPage, searchQuery, hitsItems, popularItems]);
  const pathname = usePathname();
  const { itemOrder, NoProductFoundHeading, NoProductFoundText } =
    useAppSelector((state) => state.getProductAemDataSlice);

  const [columnsx, setColumnsx] = useState(5);
  const innerWidth = useMediaQuery();
  const path = useAppSelector((state) => state?.adsSclice?.page ?? "");
  const gridRef = useAlgoliaViewAnalyticsEvent(
    items,
    GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT
  );
  const getColSpanClass = (columns: number) => {
    const colSpanMap: Record<number, string> = {
      1: "col-span-1",
      2: "col-span-2",
      3: "col-span-3",
      4: "col-span-4",
      5: "col-span-5",
    };
    return colSpanMap[columns] || "";
  };

  const getColumns = useCallback(() => {
    const width = innerWidth ?? 0;
    if (width >= 1400) return 5;
    if (width >= 1200) return 4;
    if (width >= 768) return 3;
    if (width >= 414) return 2;
    return 1;
  }, [innerWidth]);
  const dispatch = useAppDispatch();

  const { currentRefinement } = usePagination();

  useEffect(() => {
    setColumnsx(getColumns());
  }, [innerWidth, getColumns]);

  // Refresh ads when items change (pagination change)
  useGoogleAdsReload([adsScript?.[path]?.leaderboardBottom_A?.id], [items]);
  // useEffect(() => {
  //   if (window.googletag && isSearchPage) {
  //     console.log("Refreshing specific Ad on Pagination Change...");

  //     window.googletag.cmd.push(() => {
  //       const slot: any = window.googletag
  //         .pubads()
  //         .getSlots()
  //         .find(
  //           (s: any) => s.getSlotElementId() === "div-gpt-ad-1738640713531-0"
  //         );

  //       if (slot) {
  //         window.googletag.pubads().refresh([slot]);
  //       } else {
  //         console.warn("Ad slot not found!");
  //       }
  //     });
  //   }
  // }, [items]);

  useEffect(() => {
    dispatch(setFavouriteMessage());
    dispatch(setShoppingMessage());
    // Reset tracking when refinement changes
    setVisibleItems(new Set());
    setPendingItems(new Set());
    setIsAllProductCapture(false);
    setLastSentItems(new Set());
  }, [currentRefinement, searchQuery]);

  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const [pendingItems, setPendingItems] = useState<Set<string>>(new Set());
  const [isAllProductCapture, setIsAllProductCapture] = useState(false);
  const [lastSentItems, setLastSentItems] = useState<Set<string>>(new Set());

  const handleVisibilityChange = (item: any, isVisible: boolean) => {
    const itemString = JSON.stringify(item);

    if (isAllProductCapture) return;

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
    if (isAllProductCapture || visibleItems.size === 0) return;
    const newItems = new Set(
      [...visibleItems].filter((x) => !lastSentItems.has(x))
    );
    if (newItems.size > 0) {
      const products = Array.from(newItems).map((item) => JSON.parse(item));
      dataLayerProductViewList({
        event: "view_item_list",
        ecommerce: {
          item_list_id: !isSearchPage ? "2" : "7",
          item_list_name: !isSearchPage ? "All products" : "Search - Products",
          items: products,
        },
      });
      setLastSentItems((prev) => new Set([...prev, ...newItems]));
    }
    if (visibleItems.size === items.length) {
      setIsAllProductCapture(true);
    }
  }, [
    visibleItems,
    isAllProductCapture,
    items.length,
    lastSentItems,
    searchQuery,
  ]);

  return (
    <>
      {items?.length ? (
        <>
          <Box as="div">
            {!isSearchPage && (
              <>
                <Box as="div" className="mb-[24px]">
                  {pathname !== "/flyer" && (
                    <Row className="items-center">
                      <Columns className="col-12">
                        <Text
                          as="h2"
                          className="!text-brandBlack font-extrabold capitalize !font-sans !text-3xl"
                        >
                          {subcategory}
                        </Text>
                      </Columns>
                    </Row>
                  )}
                </Box>

                {showHighlight && !isBrandPage && (
                  <PageContainer
                    layout={itemOrder}
                    componentMap={HightlightMap}
                  />
                )}
              </>
            )}
            {!!searchQuery === isSearchPage && (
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
            )}
          </Box>
          <Box
            as="div"
            className={`${gridClass ?? "grid grid-cols-1 2xs:grid-cols-2 md:grid-cols-3 2lg:grid-cols-4 3xl:grid-cols-5 gap-6"}`}
            ref={gridRef}
          >
            {items.map((item: ProductType, index: number) => {
              const showAd = isSearchPage && (index + 1) % (columnsx * 3) === 0;
              return (
                <React.Fragment key={item.objectID}>
                  <span data-object-id={item.objectID}>
                    <OfferCard
                      itemPosition={index + 1}
                      isSearchPage={isSearchPage}
                      item={item}
                      onVisibilityChange={handleVisibilityChange}
                      pageId={currentRefinement + 1}
                      viewItemList={
                        !isSearchPage ? "All products" : "Search - Products"
                      }
                      viewItemListId={!isSearchPage ? "2" : "7"}
                    />
                  </span>
                  {showAd && (
                    <AdSlot
                      key={`ad-${index}-${columnsx}-${path}-${items.length}`}
                      id={adsScript?.[path]?.leaderboardBottom_A?.id}
                      className={`${getColSpanClass(columnsx)} text-center mx-auto`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </Box>{" "}
        </>
      ) : null}

      {!items?.length &&
        (!algoliaLoading || (isSearchPage && !searchQuery)) && (
          <Box as="div" className="flex items-center h-full w-full pt-6">
            <Box as="div" className="inline-block w-full">
              <Text
                as="h1"
                className="text-3xl font-sans text-brandBlack font-extraBold text-center"
              >
                {parse(NoProductFoundHeading) ??
                  "No products match your selected filters."}
              </Text>
              {filter?.length > 0 && (
                <Box className="flex justify-center gap-2 mt-4">
                  {filter.map((item, index) => (
                    <Tag
                      key={index}
                      variant="secondary"
                      className="!rounded-[4px] px-2 !py-1 !bg-[rgba(122,122,122,0.12)] backdrop-blur-[5px] flex gap-1"
                    >
                      {item.filterName}
                      <Button
                        variant="icon"
                        size="none"
                        aria-label="close button"
                        onClick={() => {
                          handleProductFilterRemove(
                            item.filter,
                            item.filterName,
                            item.filterValue
                          );
                        }}
                      >
                        <Text
                          as="span"
                          className="icon-close text-black text-[14px] font-bold cursor-pointer w-6 h-6 flex items-center justify-center"
                        ></Text>
                      </Button>
                    </Tag>
                  ))}
                </Box>
              )}

              <Text
                as="p"
                className="mt-4 mb-6 text-black text-body text-center"
              >
                {parse(NoProductFoundText) ??
                  "Try adjusting your options to discover new possibilities!"}
              </Text>

              {!!searchQuery === isSearchPage && (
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
              )}

              {!popularItemsLoading && (
                <Box as="div" className="w-full">
                  <PopularSliderSection
                    {...NO_FILTERED_RESULTS_PROP_FOR_POPULAR_PRODUCTS_SLIDER}
                  />
                </Box>
              )}
            </Box>
          </Box>
        )}
    </>
  );
};
