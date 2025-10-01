"use client";
import "@/styles/emblaProductSlider.css";
import "@/styles/emblaArticleSlider.css";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import EmblaSlider from "@/components/EmblaSlider";
import OfferCard from "@/components/OfferCard";
import { Text } from "@dxp-feed/ui";
import { useEffect, useState } from "@/utils/hooks/reactUseCustomHooks";
import { dataLayerProductViewList } from "@/helpers/dataLayer";
import { capitalizeFirst } from "@/helpers/ServerFuncytions";
import { usePathname } from "next/navigation";

const ProductListWithoutSlider = ({ props }: any) => {
      const pathName = usePathname();
      const [isAllProductCapture, setIsAllProductCapture] = useState(false);
      const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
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
        } else {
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
          const products = Array.from(newItems).map((item: any, index: number) =>( {...JSON.parse(item),index}));
          dataLayerProductViewList({
            event: "view_item_list",
            ecommerce: {
              item_list_id: "10",
              item_list_name: `${capitalizeFirst(pathName)} - Products`,
              items: products,
            },
          });
          setLastSentItems((prev) => new Set([...prev, ...newItems]));
        }
        if (visibleItems.size === props?.products?.length) {
          setIsAllProductCapture(true);
        }
      }, [visibleItems, isAllProductCapture, props?.products, lastSentItems]);
  return (
    <>
      {props?.products && props?.products.length > 0 ? (
        <Box as="div" className=" bg-[rgba(206,143,129,0.15)] lg:pb-10 pb-4">
          <SiteContainer className="w-full mx-auto !pl-6 2md:!pl-12 lgs:!px-[48px]">
            <EmblaSlider
              align="start"
              options={{ loop: true, align: "start", dragFree: true }}
              slidesPerView={{ base: 1, sm: 2, md: 2, lg: 5, xl: 5, xxl: 5 }}
              slidesToScroll={{
                base: 6,
                sm: 2,
                md: 4,
                lg: 5,
                xl: 5,
                xxl: 6,
              }}
              showControls={true}
              thumbnails={false}
              className="embla_ProductSlider embla_ArticleSlider [&>div>div>div]:!pt-2 lg:ml-0 sm:ml-[-16px] ml-0 [&>div>div]:pl-0"
            >
              {Array.isArray(props?.products) &&
                props?.products?.map((products: any) => (
                  <OfferCard
                    key={products.articleNumber}
                    item={products}
                    onVisibilityChange={handleVisibilityChange}
                    viewItemList={`${capitalizeFirst(pathName)} - Products`}
                    viewItemListId={"10"}
                  />
                ))}
            </EmblaSlider>
          </SiteContainer>
        </Box>
      ) : (
        <Text
          as="h2"
          className="text-center p-6 lg:pb-12 bg-[rgba(206,143,129,0.15)] lg:pb-10 pb-4"
        >
          {props?.message}
        </Text>
      )}
    </>
  );
};

export default ProductListWithoutSlider;
