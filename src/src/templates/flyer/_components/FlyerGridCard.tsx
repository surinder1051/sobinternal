import OfferCard from "@/components/OfferCard";
import { dataLayerProductViewList } from "@/helpers/dataLayer";
import AdSlot from "@/helpers/gpt";
import { adsScript } from "@/utils/adsTempConstant";
import { GLOBAL_SEARCH_RESULTS_SECTIONS } from "@/utils/constant";
import {
  useAppSelector,
  useCallback,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { useAlgoliaViewAnalyticsEvent } from "@/utils/hooks/useAlgoliaViewAnalyticsEvent";
import useGoogleAdsReload from "@/utils/hooks/useGoogleAdsReload";
import useMediaQuery from "@/utils/hooks/useMediaQuery";
import { Box } from "@dxp-feed/ui";
import React from "react";

const FlyerGridCard = ({ flyerItems, gridClass, isSearchPage, headingParam, }: any & { headingParam?: string }) => {
  const [columnsx, setColumnsx] = useState(5);
  const innerWidth = useMediaQuery();
  const path = useAppSelector((state) => state?.adsSclice?.page ?? "");
  const gridRef = useAlgoliaViewAnalyticsEvent(
    flyerItems,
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
    if (width >= 1366) return 5;
    if (width >= 1200) return 4;
    if (width >= 768) return 3;
    if (width >= 414) return 2;
    return 1;
  }, [innerWidth]);

  useEffect(() => {
    setColumnsx(getColumns());
  }, [innerWidth, getColumns]);

  // Refresh ads when items change (pagination change)
  useGoogleAdsReload(
    [adsScript?.[path]?.leaderboardBottom_A?.id],
    [flyerItems]
  );


  const [isAllProductCapture, setIsAllProductCapture] = useState(false);
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const [lastSentItems, setLastSentItems] = useState<Set<string>>(new Set());

  const onVisibilityChange = useCallback((item: any, isVisible: boolean) => {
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
  }, []);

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
          item_list_id: "8",
          item_list_name: "Flyers - Products",
          items: products,
        },
      });
      setLastSentItems((prev) => new Set([...prev, ...newItems]));
    }
    if (newItems.size === flyerItems.length) {
      setIsAllProductCapture(true);
    }
  }, [
    visibleItems,
    isAllProductCapture,
    flyerItems.length,
    lastSentItems,
  ]);

  return (
    <Box
      as="div"
      className={`${gridClass ?? "grid grid-cols-1 4xs:grid-cols-2 md:grid-cols-3 2lg:grid-cols-4 xl::grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-5 gap-2 xs:gap-4 lg:gap-6 mb-6"}`}
      ref={gridRef}
    >
      {flyerItems.map((item: any, index: number) => {
        const showAd = isSearchPage && (index + 1) % (columnsx * 3) === 0;
        return (
          <React.Fragment key={item.objectID}>
            <OfferCard
              headingParam={headingParam}
              viewItemList={"Flyers - Products"}
              viewItemListId={"8"}
              onVisibilityChange={onVisibilityChange}
              item={item} />
            {showAd && (
              <AdSlot
                key={`ad-${index}-${columnsx}-${path}-${flyerItems.length}`}
                id={adsScript?.[path]?.leaderboardBottom_A?.id}
                className={`${getColSpanClass(columnsx)} text-center mx-auto`}
              />
            )}
          </React.Fragment>
        );
      })}
    </Box>
  );
};

export default FlyerGridCard;

