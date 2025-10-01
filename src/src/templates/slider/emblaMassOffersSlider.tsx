import EmblaSlider, { OffersCarousalSkeleton } from "@/components/EmblaSlider";
import OfferCard from "@/components/OfferCard";
import { dataLayerProductViewList } from "@/helpers/dataLayer";
import { getAlcoholStoreFilter } from "@/helpers/productsFilterHelper";
import { getPromotionsAlgoliaFilter } from "@/helpers/useCommonFunctions";
import { searchBySingleIndex } from "@/services/algolia";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import "@/styles/emblaShopSlider.css";
import { useAppDispatch } from "@/utils/hooks/reactUseCustomHooks";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { promotionMapping } from "@/utils/promotions";
import { Box } from "@dxp-feed/ui/Box";
import { getUnixTime } from "date-fns";
import { useEffect, useMemo, useState } from "react";

interface SlideScrollProps {
  base: number;
  xsm: number;
  sm: number;
  ssm: number;
  md: number;
  lg: number;
  xl: number;
  xml: number;
  xxl: number;
}
export default function EmblaMassOfferSlider({
  base,
  sm,
  ssm,
  md,
  lg,
  xl,
  xml,
  xxl,
}: {
  displayedFrom?: string;
  base?: number;
  xsm?: number;
  sm?: number;
  ssm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  xml?: number;
  xxl?: number;
}) {
  const [productsData, setProductsData] = useState<any[]>([]);
  const { storeID, storeRegion } = useStoreDetails();
  const dispatch = useAppDispatch();
  const [currentDate, setCurrentDate] = useState<Date | number | null>(
    getUnixTime(new Date())
  );

  const fetchData = async () => {
    const filters = `${getAlcoholStoreFilter(storeID, storeRegion)} AND ${getPromotionsAlgoliaFilter()}`;

    try {
      const productData = await searchBySingleIndex({
        indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
        searchParams: {
          filters: filters,
        },
      });
      setProductsData(productData?.hits);
    } catch (err: any) {
      console.log("error:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, [storeID]);

  const customSlidesToScroll: SlideScrollProps = {
    base: base ?? 1,
    xsm: base ?? 2,
    sm: sm ?? 2,
    ssm: ssm ?? 2.8,
    md: md ?? 4,
    lg: lg ?? 4,
    xl: xl ?? 5,
    xml: xml ?? 5,
    xxl: xxl ?? 5,
  };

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
          item_list_id: "1",
          item_list_name: "Homepage - Flyer Offers",
          items: products,
        },
      });
      setLastSentItems((prev) => new Set([...prev, ...newItems]));
    }
    if (visibleItems.size === productsData.length) {
      setIsAllProductCapture(true);
    }
  }, [visibleItems, isAllProductCapture, productsData.length, lastSentItems]);

  const fetchPromotionsData = async (item: any) => {
    try {
      const data = await promotionMapping([item]);
      return data != undefined ? data : [];
    } catch (error) {
      console.error(error, "Error fetching promotions data");
    }
  };
  const [productsWithPromotions, setProductsWithPromotions] = useState<any[]>(
    []
  );

  useEffect(() => {
    const fetchPromotionsForProducts = async () => {
      const productsWithPromos = await Promise.all(
        productsData.map(async (product: any) => {
          try {
            const data = await fetchPromotionsData(product);
            return { product, hasPromotions: data?.length > 0 };
          } catch (error) {
            console.error(error);
            return { product, hasPromotions: false };
          }
        })
      );

      setProductsWithPromotions(
        productsWithPromos.filter((p) => p.hasPromotions)
      );
    };

    fetchPromotionsForProducts();
  }, [productsData]);

  return (
    <Box as="div">
      {productsWithPromotions?.length ? (
        <EmblaSlider
          align="center"
          options={{ loop: true, align: "start", dragFree: true }}
          slidesPerView={customSlidesToScroll}
          slidesToScroll={customSlidesToScroll}
          showControls={true}
          thumbnails={false}
          className="flyerofferlistSlider"
        >
          {productsWithPromotions.map((item: any) => (
            <OfferCard
              key={item?.product.articleNumber}
              item={item?.product}
              onVisibilityChange={handleVisibilityChange}
              viewItemList={"Homepage - Flyer Offers"}
              viewItemListId={"1"}
            />
          ))}
        </EmblaSlider>
      ) : (
        <OffersCarousalSkeleton />
      )}
    </Box>
  );
}
