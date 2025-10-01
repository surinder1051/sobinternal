"use client";
import "@/styles/emblaProductSlider.css";
import "@/styles/emblaArticleSlider.css";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import Link from "@/components/Link";
import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import OfferCard from "@/components/OfferCard";
import EmblaSlider from "@/components/EmblaSlider";
import { capitalizeFirst, convertColor, RenderHTML } from "@/helpers/ServerFuncytions";
import { useEffect, useState } from "@/utils/hooks/reactUseCustomHooks";
import { dataLayerProductViewList } from "@/helpers/dataLayer";
import { usePathname } from "next/navigation";

const ProductListing: React.FC<any> = ({ props }) => {
  const pathName = usePathname();
  const colOneProps = props?.[":items"]?.["column-1"]?.[":items"]?.bscards;
  const productsData = props?.products;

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

  let colorCode = "#D44325";
  if (typeof colOneProps !== "undefined") {
    colorCode = convertColor(colOneProps?.themeBgColor);
  }

  return (
    <Box as="div" className="lg:mt-8 mt-6">
      <SiteContainer className="w-full lgs:!px-[48px] pb-1 md:pb-2 lgs:pb-12">
        <Box as="div" className="flex flex-col lg:gap-8 gap-6 featuredIdeas">
          <Box as="div" className={`grid lg:grid-cols-2 gap-6 `}>
            <Box
              as="div"
              className={`h-full rounded-xl`}
              style={
                colOneProps?.contentBgImage
                  ? {
                      backgroundImage: `url(${AemHost + colOneProps.contentBgImage})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }
                  : { backgroundColor: colorCode }
              }
            >
              <ImageWrapper
                src={AemHost + colOneProps?.image}
                height={90}
                width={720}
                alt="snacks"
                className="rounded-t-xl w-full min-h-[240px] md:min-h-[464px] object-cover"
              ></ImageWrapper>
              <Box
                className={`w-full rounded-b-xl p-6 md:p-8 text-brandWhite min-h-[244px] flex justify-center flex-col flex-wrap ${colOneProps?.textColor}`}
                style={
                  colOneProps?.contentBgImage
                    ? {
                        backgroundImage: `url(${AemHost + colOneProps.contentBgImage})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }
                    : { backgroundColor: colorCode }
                }
              >
                <Text
                  as="h3"
                  className={`text-2xl font-sans font-bold ${colOneProps?.textColor} mb-4`}
                >
                  {colOneProps?.heading}
                </Text>
                <Box
                  as="div"
                  className={`${colOneProps?.textColor} mb-6 `}
                >{RenderHTML( colOneProps?.description)}</Box>
                <Link
                  href={colOneProps?.ctaList[0]?.link ?? "#"}
                  aria-label={colOneProps?.ctaList[0]?.ariaLabel}
                  className={`font-body !text-base w-full md:w-auto 2xs:w-auto max-w-max ${colOneProps?.textColor} flex gap-2`}
                >
                  <Text as="span" className="font-bold">
                    {colOneProps?.ctaList[0]?.linkTitle}
                  </Text>
                  <Text as="span" className="icon icon-right-arrow"></Text>
                </Link>
              </Box>
            </Box>
            {Array.isArray(productsData) && productsData.length > 0 ? (
              <Box className="hidden lg:block">
                <Box className="grid lg:grid-cols-3 gap-4  5xl:gap-6 h-full [&_p]:line-clamp-2">
                  {Array.isArray(productsData) &&
                    productsData.length > 0 &&
                    productsData
                      .slice(0, 6)
                      .map((products: any) => (
                        <OfferCard
                          key={products?.articleNumber}
                          onVisibilityChange={handleVisibilityChange}
                          viewItemList={`${capitalizeFirst(pathName)} - Products`}
                          viewItemListId={"10"}
                          item={products}
                        />
                      ))}
                </Box>
              </Box>
            ) : (
              <Box className="flex h-full items-center  justify-center">
                {" "}
                <Text as="h3" className="text-xl font-sans">
                  {" "}
                  {
                    props?.[":items"]?.["column-2"]?.[":items"]
                      ?.featuredproducts?.message
                  }
                </Text>
              </Box>
            )}
          </Box>
        </Box>
      </SiteContainer>
      <Box className="block lg:hidden">
        <SiteContainer className="!pl-6 !pr-0 2md:!pl-12 mx-auto  mb-4 md:mb-[6px] lgs:mb-0 lgs:mt-[16px]">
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
            className="embla_ProductSlider embla_ArticleSlider [&>div>div>div]:!pt-2 [&>div]:mr-0"
          >
            {Array.isArray(productsData) &&
              productsData.length > 0 &&
              productsData.map((products: any) => (
                <OfferCard
                  key={products.articleNumber}
                  onVisibilityChange={handleVisibilityChange}
                  viewItemList={`${capitalizeFirst(pathName)} - Products`}
                  viewItemListId={"10"}
                  item={products}
                />
              ))}
          </EmblaSlider>
        </SiteContainer>
      </Box>
    </Box>
  );
};

export default ProductListing;
