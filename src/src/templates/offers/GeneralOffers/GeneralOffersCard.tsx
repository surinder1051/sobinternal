import { GLOBAL_SEARCH_RESULTS_SECTIONS } from "@/utils/constant";
import {
  useCallback,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { useAlgoliaViewAnalyticsEvent } from "@/utils/hooks/useAlgoliaViewAnalyticsEvent";
import useMediaQuery from "@/utils/hooks/useMediaQuery";
import { Box } from "@dxp-feed/ui";
import React from "react";
import OfferCard from "@/components/OfferCard";
import { usePagination } from "@dxp-feed/algolia";
import { dataLayerProductViewList } from "@/helpers/dataLayer";

const GeneralOffersCard = ({ offerItems, gridClass }: any) => {
  const [columnsx, setColumnsx] = useState(5);
  const innerWidth = useMediaQuery();
  const gridRef = useAlgoliaViewAnalyticsEvent(
    offerItems,
    GLOBAL_SEARCH_RESULTS_SECTIONS.PRODUCT
  );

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

  const { currentRefinement } = usePagination();

  useEffect(() => {
    // Reset tracking when refinement changes
    setVisibleItems(new Set());
    setPendingItems(new Set());
    setIsAllOffersCapture(false);
    setLastSentItems(new Set());
  }, [currentRefinement]);

  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const [pendingItems, setPendingItems] = useState<Set<string>>(new Set());
  const [isAllOffersCapture, setIsAllOffersCapture] = useState(false);
  const [lastSentItems, setLastSentItems] = useState<Set<string>>(new Set());

  const handleVisibilityChange = (item: any, isVisible: boolean) => {
    const itemString = JSON.stringify(item);

    if (isAllOffersCapture) return;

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
    if (isAllOffersCapture || visibleItems.size === 0) return;
    const newItems = new Set(
      [...visibleItems].filter((x) => !lastSentItems.has(x))
    );
    if (newItems.size > 0) {
      const generalOffers = Array.from(newItems).map((item) => {
        const parsed = JSON.parse(item);
        return {
          ...parsed,
          item_list_name: "Mass Offers",
          item_list_id: "4",
        };
      });
      dataLayerProductViewList({
        event: "view_item_list",
        ecommerce: {
          item_list_name: "Mass Offers",
          item_list_id: "4",
          items: generalOffers,
        },
      });
      setLastSentItems((prev) => new Set([...prev, ...newItems]));
    }
    if (visibleItems.size === offerItems.length) {
      setIsAllOffersCapture(true);
    }
  }, [visibleItems, isAllOffersCapture, offerItems.length, lastSentItems]);

  return (
    <Box
      as="div"
      className={`${gridClass ?? "grid grid-cols-1 4xs:grid-cols-2 md:grid-cols-3 2lg:grid-cols-4 xl::grid-cols-4 2xl:grid-cols-5 3xl:grid-cols-5 gap-2 xs:gap-4 lg:gap-6 mb-6"}`}
      ref={gridRef}
    >
      {offerItems?.map((item: any) => {
        return (
          <React.Fragment key={item.objectID}>
            <OfferCard
              item={item}
              onVisibilityChange={handleVisibilityChange}
              observerAffilation={"Mass Offers"}
            />
          </React.Fragment>
        );
      })}
    </Box>
  );
};

export default GeneralOffersCard;
