import React, { useEffect, useMemo, useState } from "react";
import {
  GLOBAL_SEARCH_QUERY_PARAM_KEY,
  SEARCH_RESULT_TAB_QUERY_PARAM_KEY,
  GLOBAL_SEARCH_RESULTS_SECTIONS,
  defaultSlidesPerView,
} from "@/utils/constant";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import Link from "@/components/Link";
import ArticleCard from "@/templates/articles/_components/ArticleCard";
import OfferCard from "@/components/OfferCard";
import { RecipeCard } from "@/templates/recipes/_components/RecipeCard";
import EmblaSlider from "@/components/EmblaSlider";
import { GlobalSearchSectionsType } from "@/utils/types/algolia";
import { useAlgoliaViewAnalyticsEvent } from "@/utils/hooks/useAlgoliaViewAnalyticsEvent";
import { Separator } from "@dxp-feed/ui";
import { usePathname } from "next/navigation";
import { useTrendingItems } from "@/utils/hooks/useTrendingItems";
import { dataLayerProductViewList } from "@/helpers/dataLayer";
import { Product } from "@/utils/types/product";

interface BaseSliderProps {
  type: GlobalSearchSectionsType;
  slidesPerView?: {
    base: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  showControls?: boolean;
  isGlobalSearch?: boolean;
  isSearchPage?: boolean;
  slideCount?: number | null;
  isFavouritePage?: boolean;
}

// Extends BaseSliderProps and adds unique props for PopularSliderSection
interface PopularSliderSectionProps extends BaseSliderProps {
  setDropDown?: (value: boolean) => void; // Avoid `any` for better type safety
  title: string;
  titleCTA?: string;
  setIsPanelOpen?: any;
}

// Extends BaseSliderProps and adds unique props for PopularDataSlider
interface PopularDataSliderProps extends BaseSliderProps {
  className?: string;
}

export default function PopularSliderSection({
  isGlobalSearch = false,
  type,
  setDropDown,
  title,
  titleCTA,
  showControls,
  slidesPerView,
  slideCount,
  isSearchPage,
  isFavouritePage = false,
  setIsPanelOpen,
}: Readonly<PopularSliderSectionProps>) {
  const pathname = usePathname();
  const selectedTab =
    GLOBAL_SEARCH_RESULTS_SECTIONS[
      type
        .toLocaleUpperCase()
        .replace(/S$/, "") as keyof typeof GLOBAL_SEARCH_RESULTS_SECTIONS
    ];

  const { data: popularItems } = useTrendingItems(true);
  return (
    <>
      {!isGlobalSearch && pathname !== "/" && (
        <Separator
          orientation="horizontal"
          color="gray"
          className="border-grey350 !h-0 lg:!h-[1px] border-b-0 lg:border-b-1 mt-0 lg:mt-6"
        />
      )}
      {popularItems?.[type]?.nbHits ? (
        <>
          <Box as="div" className="pt-4 heading-wrapper lg:pt-8 ">
            <Box as="div" className=" flex justify-between items-center">
              <Text
                as="h2"
                className={`heading text-left w-full flex-1 font-sans font-extraBold ${isGlobalSearch ? "text-base" : "text-md xs:text-2xl"}`}
              >
                {title}
              </Text>
              <Link
                href={`/?${GLOBAL_SEARCH_QUERY_PARAM_KEY}=${encodeURIComponent("")}&${SEARCH_RESULT_TAB_QUERY_PARAM_KEY}=${selectedTab}`}
                aria-label={`Click to ${titleCTA} ${type}`}
                className={`inline-block ${isGlobalSearch ? "text-sm 2xs:text-body" : "text-[14px]"} py-[10px] px-[12px] font-bold text-brandSecondary`}
                onClick={() => {if(setDropDown)setDropDown(false);
                  if (setIsPanelOpen) {
                    setIsPanelOpen((prev: boolean) => !prev);
                  }
                }}
              >
                <Text>{titleCTA}</Text>
              </Link>
            </Box>
          </Box>
          <Box
            as="div"
            className={`${isGlobalSearch ? "!pt-2" : "pt-3 md:pt-4 2md:pt-[24px]"} slider-wrapper lg:mr-0`}
          >
            <PopularDataSlider
              setIsPanelOpen={setIsPanelOpen}
              showControls={showControls}
              type={type}
              setDropDown={setDropDown}
              slidesPerView={slidesPerView}
              isGlobalSearch={isGlobalSearch}
              slideCount={slideCount}
              isSearchPage={isSearchPage}
              isFavouritePage={isFavouritePage}
            />
          </Box>
        </>
      ) : null}
    </>
  );
}

interface PopularDataSliderProps {
  type: GlobalSearchSectionsType;
  className?: string;
  slideCount?: number | null;
  slidesPerView?: {
    base: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };
  showControls?: boolean;
  isGlobalSearch?: boolean;
  isFavouritePage?: boolean;
  setDropDown?: (value: boolean) => void;
  setIsPanelOpen?: any;
}

export const PopularDataSlider = ({
  className,
  type,
  slideCount,
  slidesPerView,
  showControls = true,
  isGlobalSearch = false,
  isSearchPage = false,
  isFavouritePage = false,
  setDropDown,
  setIsPanelOpen,
}: PopularDataSliderProps) => {

  const { data: popularItems } = useTrendingItems(true);

  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const [isAllProductCapture, setIsAllProductCapture] = useState(false);
  const [lastSentItems, setLastSentItems] = useState<Set<string>>(new Set());

  const gridRef = useAlgoliaViewAnalyticsEvent(
    popularItems?.[type]?.hits || [],
    type
  );
  const finalSlidesPerView = useMemo(() => {
    return slidesPerView || defaultSlidesPerView[type];
  }, [slidesPerView, type]);

  const handleVisibilityChange = (item: any, isVisible: boolean) => {
    const itemString = JSON.stringify(item);

    if (isAllProductCapture) return;

    if (isVisible) {
      setVisibleItems((prev) => {
        const newVisible = new Set(prev);
        newVisible.add(itemString);
        return newVisible;
      });
    } else {
      setVisibleItems((prev) => {
        const newVisible = new Set(prev);
        newVisible.delete(itemString);
        return newVisible;
      });
    }
  };

  const mappedData = useMemo(() => {
    if (!popularItems?.products) return null;
    switch (type) {
      case "products": {
        const data = slideCount
          ? popularItems.products.hits.slice(0, slideCount)
          : popularItems.products.hits;
        return data.map((item: Product, index: number) => (
          <OfferCard
            setIsMobilePanelOpen={setIsPanelOpen}
            key={item.objectID}
            item={item}
            itemPosition={index + 1}
            setDropDown={setDropDown}
            isGlobalSearch={isGlobalSearch}
            onVisibilityChange={handleVisibilityChange}
            viewItemList={
              isSearchPage || isGlobalSearch
                ? "Search - Products"
                : "All products"
            }
            viewItemListId={isSearchPage || isGlobalSearch ? "7" : "2"}
          />
        ));
      }
      case "articles": {
        const data = slideCount
          ? popularItems.articles.hits.slice(0, slideCount)
          : popularItems.articles.hits;

        return data?.map((item) => (
          <ArticleCard setIsPanelOpen={setIsPanelOpen} key={item.objectID} data={item} />
        ));
      }
      case "recipes": {
        const data = slideCount
          ? popularItems.recipes.hits.slice(0, slideCount)
          : popularItems.recipes.hits;
        return data?.map((item) => (
          <RecipeCard
            setIsPanelOpen={setIsPanelOpen}
            key={item.objectID}
            item={item}
            list_name="Featured Recipes"
          />
        ));
      }
      default:
        return null;
    }
  }, [type, popularItems]);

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
          item_list_id: isSearchPage || isGlobalSearch ? "7" : "2",
          item_list_name:
            isSearchPage || isGlobalSearch
              ? "Search - Products"
              : "All products",
          items: products,
        },
      });
      setLastSentItems((prev) => new Set([...prev, ...newItems]));
    }
    const expectedCount = slideCount ?? popularItems?.products?.hits?.length;
    const allVisible = expectedCount && visibleItems.size === expectedCount;

    if (allVisible) {
      setIsAllProductCapture(true);
    }
  }, [
    visibleItems,
    isAllProductCapture,
    slideCount,
    popularItems?.products,
    lastSentItems,
  ]);

  return (
    <Box as="div" className={`${className}`}>
      <EmblaSlider
        ref={gridRef}
        align="start"
        options={{ loop: true, align: "start", dragFree: true }}
        slidesPerView={finalSlidesPerView}
        slidesToScroll={finalSlidesPerView}
        showControls={showControls}
        thumbnails={false}
        // type={type}
        className={`${isGlobalSearch || isSearchPage ? "globalSearchslider" : `${!isFavouritePage ? "roasterSlider" : "productlistSlider"}`} [&_h3]:line-clamp-2 ${type}-slider`}
      >
        {mappedData}
      </EmblaSlider>
    </Box>
  );
};
