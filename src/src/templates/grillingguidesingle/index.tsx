"use client";
import React, { useEffect, useState } from "react";
import { Box } from "@dxp-feed/ui/Box";
import Banner from "./_components/Banner";
import GrillingGuideContent from "./_components/GrillingGuideContent";
import GrillingGuideContenDescp from "./_components/GrillingGuideContentDescp";

import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { SiteContainer } from "@/components/Container";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { fetchAlgoliaProduct } from "@/helpers/shoppingListHelper";
import EmblaShopSlider from "../slider/emblaShopSlider";
import { Text } from "@dxp-feed/ui";
import "@/styles/emblaProductSlider.css";

const GrillingGuideSingle: React.FC<any> = ({ category, props }) => {
  const [filteredCategory, setFilteredCategory] = useState<any>();
  const { selectedCat } = useAppSelector((state) => state.getGrillingGuideLayoutSlice);

  useEffect(() => {
    showCategoryData();
  }, [selectedCat]);

  const showCategoryData = () => {
    const filterCat = props?.categorieslist?.find((cat: any) => cat?.label === category?.selectedCategory);
    const filterSubCat = filterCat?.subLinks?.find((cat: any) => cat?.label === selectedCat);
    setFilteredCategory(filterSubCat);
  };

  const handleDate = () => {
    const dateObj = new Date(filteredCategory?.grillingGuideDetails?.postedDate);
    const timestamp = Math.floor(dateObj.getTime() / 1000);
    return timestamp.toString();
  };
  const { storeID, storeRegion } = useStoreDetails();
  const [products, setProducts] = useState<any>({});
  useEffect(() => {
    const getProductsData = async () => {
      try {
        const productArray = Array.isArray(filteredCategory?.grillingGuideDetails?.productIds) ? filteredCategory?.grillingGuideDetails?.productIds.map((item: any) => ({ item_id: item })) : [];
        const productData = await fetchAlgoliaProduct(
          productArray,
          storeID,
          storeRegion
        );
        setProducts(productData)
      } catch (error) {
        console.error("Error fetching product data:", error);
      }
    };

    void getProductsData();
  }, [storeID, storeRegion, filteredCategory]);


  
  return (
    <>
      <Banner props={filteredCategory} />
      <Box className="[&_.article-content]:max-w-[1536px] [&_.article-content]:mt-6 [&_.article-content]:lgs:mt-12 [&_.article-banner]:hidden">

        <Box as="div">
          <Box as="div" className="min-[1921px]:w-[1536px]  min-[1921px]:px-12 mx-auto">
            <GrillingGuideContenDescp category={category} props={props} />
          </Box>
        </Box>
      </Box>
      <GrillingGuideContent props={filteredCategory?.grillingGuideDetails?.guidelist} />
      {products.length > 0 &&
        <Box as="div" className="py-6 lg:pt-12  md:pb-6 lg:pb-[38px] bg-grey50">
          <SiteContainer>
            <Box as="div" className="max-w-[1196px] mx-auto flex flex-col gap-3 md:gap-4 lg:gap-8">
              {filteredCategory?.grillingGuideDetails?.heading &&
                <Text as="h3" className="text-center font-sans font-bold !text-2xl">{filteredCategory?.grillingGuideDetails?.heading}
                </Text>}
              <Box as="div" className="grillingGuideProducts">
                <EmblaShopSlider
                  displayedFrom={"homeContentPage"}
                  homeProductData={products || []}
                  base={1}
                  xsm={2}
                  sm={2.1}
                  md={3.5} 
                  sectionTitle={filteredCategory?.heading} />
              </Box>
            </Box>
          </SiteContainer>
        </Box>
      }
    </>
  );
};
export default GrillingGuideSingle;
