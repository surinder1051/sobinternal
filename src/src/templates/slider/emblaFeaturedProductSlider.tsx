import React, { useEffect, useState } from "react";
import "@/styles/emblaShopSlider.css";
import { Box } from "@dxp-feed/ui/Box";
import EmblaSlider from "@/components/EmblaSlider";
import AnimatedQuantityButton from "@/components/QuantityButton";
import FavoriteButton from "@/components/FavoriteButton";
import { getUTMParameter } from "@/helpers/getUTMParameters";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import {
  addDataLayerProductToFavourite,
  addDataLayerProductToList,
  dataLayerProductViewList,
  dataLayerRemoveFormList,
} from "@/helpers/dataLayer";
import { useAppDispatch, useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import ImageWrapper from "@/components/ImageWrapper";
import { ProductType } from "@/utils/types/product";
import { searchBySingleIndex } from "@/services/algolia";
import OfferCard from "@/components/OfferCard";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import { NO_ALCOHOL_STORES } from "@/utils/constant";
import { populateFeaturedProductLists } from "@/utils/redux/featuredProducts";
import { getAlcoholStoreFilter } from "@/helpers/productsFilterHelper";
import StoreDetails from "@/app/[locale]/(root)/stores/[slug]/page";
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
export default function EmblaFeaturedProductSlider({
  productIds,
  displayedFrom,
  base,
  xsm,
  sm,
  ssm,
  md,
  lg,
  xl,
  xml,
  xxl,
}: {
  productIds?: string[];
  displayedFrom?: string
  base?: number;
  xsm?: number;
  sm?: number;
  ssm?: number,
  md?: number;
  lg?: number;
  xl?: number;
  xml?: number;
  xxl?: number;
}) {
  const [productsData, setProductsData] = useState<ProductType[]>([]);
  const { storeID, storeRegion } = useStoreDetails();

  const [featuredProductData, setFeaturedProductData] = useState([]);
// console.log('storeID',storeID)
  const fetchData = async () => {
    if (!Array.isArray(productIds) || productIds.length === 0) {
      return;
    }

    const itemsQuery = productIds
      .map((id: string) => `articleNumber:${id}`)
      .join(" OR ");
      console.log(storeID,"storeID  ")

    const filters = `(${itemsQuery}) AND ${getAlcoholStoreFilter(storeID, storeRegion)}`;

    try {
      const productData = await searchBySingleIndex({
        indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
        searchParams: {
          filters: filters,
        },
      });

      const products = productData?.hits || [];
      console.log(products,"hit product")
      setFeaturedProductData(products);
    
    } catch (err: any) {
      console.log("error:", err);
    }
  };

  useEffect(() => {
      fetchData();
  }, [productIds, storeID]);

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
          item_list_name: "Homepage - Products",
          items: products,
        },
      });
      setLastSentItems((prev) => new Set([...prev, ...newItems]));
    }
    if (visibleItems.size === productsData.length) {
      setIsAllProductCapture(true);
    }
  }, [
    visibleItems,
    isAllProductCapture,
    featuredProductData.length,
    lastSentItems,
  ]);

  return (
    <Box as="div">
      <EmblaSlider
        align="center"
        options={{ loop: true, align: "start", dragFree: true }}
        slidesPerView={customSlidesToScroll}
        slidesToScroll={customSlidesToScroll}
        showControls={true}
        thumbnails={false}
        className="productlistSlider sm:overflow-x-hidden overflow-x-hidden px-1"
      >
        
        {featuredProductData?.map((products: any) => (
          <OfferCard key={products.articleNumber} item={products} onVisibilityChange={handleVisibilityChange}
            viewItemList={"Homepage - Products"}
            viewItemListId={"1"}
          />
        ))}
      </EmblaSlider>
    </Box>
  );
}
