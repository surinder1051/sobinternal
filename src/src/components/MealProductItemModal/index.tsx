"use client";
import React from "react";
import { useAppSelector, useEffect, useState } from "@/utils/hooks/reactUseCustomHooks";
import {
  Button,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Box,
  Text,
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
} from "@dxp-feed/ui";
import EmblaSlider, { DotButton, NextButton, PrevButton } from "../EmblaSlider";
import OfferCard from "../OfferCard";
import { ALGOLIA_ANALYTICS_TAGS, NO_ALCOHOL_STORES } from "@/utils/constant";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { algolia } from "@/services/algolia";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import { parseHtml } from "@/helpers/useCommonFunctions";
import Loader from "../Loader";
import { getAlcoholStoreFilter } from "@/helpers/productsFilterHelper";

const MealProductItemModal = ({
  modalHeading,
  isOpen,
  onClose,
  buttonText,
  selectedMealPlans,
}: any) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [productList, setProductList] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [recipeName, setRecipeName] = useState("");
  const { storeID, storeRegion } = useStoreDetails();
  const shoppingList: any = useAppSelector((state) => state?.shoppingListSlice?.shoppingListProducts?.products);


  type AlgoliaMultiIndexResponse = {
    results: Array<{
      hits: any[];
      [key: string]: any;
    }>;
  };
 
  useEffect(() => {
    fetchMealData(0);
    if (selectedMealPlans.length > 1) {
      prefetchNextItem(1);
    }
  }, []);
 
  const handleNext = () => {
    const nextIndex = activeIndex + 1;
    if (nextIndex < selectedMealPlans.length) {
      fetchMealData(nextIndex);
      if (nextIndex + 1 < selectedMealPlans.length) {
        prefetchNextItem(nextIndex + 1);
      }
    }
  };
 
  const handlePrevious = () => {
    if (activeIndex > 0) {
      fetchMealData(activeIndex - 1);
    }
  };
 
  const fetchMealData = async (parentIndex: number, silent = false) => {
 
    if (!silent) setLoading(true);
 
    try {
      const parentItem = selectedMealPlans[parentIndex];
      const listOfProducts = parentItem.ingredients;
      const isNoAlcoholStore = NO_ALCOHOL_STORES.includes(storeRegion);
 
      const stored = localStorage.getItem("store");
      const fallbackStoreNumber = stored
        ? JSON.parse(stored)?.storeNumber?.toString()
        : "";
      const storeid = storeID || fallbackStoreNumber;
      const storedRegion = localStorage.getItem("storeRegion");
      const fallbackRegion = storedRegion
        ? JSON.parse(storedRegion)?.toString()
        : "";
      const storeregion = storeRegion || fallbackRegion;
      const searchRequests = listOfProducts.map((product: any) => {
        const filters = getAlcoholStoreFilter(storeid, storeregion);

        return {
          indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
          query: product.ingredient,
          filters,
          analyticsTags: ALGOLIA_ANALYTICS_TAGS,
        };
      });
 
      const algoliaData = (await algolia.multiIndexSearch(
        searchRequests
      )) as AlgoliaMultiIndexResponse;
 
      const results = algoliaData.results.map((res, i) => {
        const originalProduct = listOfProducts[i];
        return {
          IngredientName: `${originalProduct?.quantity?.value} ${originalProduct?.unit?.imperial} ${originalProduct?.ingredient}`,
          products: res.hits || [],
        };
      });
 
      if (!silent) {
        setProductList(results);
        setRecipeName(parentItem?.title);
        setActiveIndex(parentIndex);
      }
    } catch (err: any) {
      console.log("error:", err);
    } finally {
      if (!silent) setLoading(false);
    }
  };
 
  const prefetchNextItem = (index: number) => {
    if (index < selectedMealPlans.length) {
      fetchMealData(index, true);
    }
  };
  const generateProductId = (label: string) => {
    return `product-${label
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "")}`;
  };
  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      className={`rounded-none md:rounded-lg px-0 pt-4 pb-0 max-w-full md:max-w-[756px] overflow-hidden 2xl:max-h-[600px] 2xl:min-h-[400px] max-h-[85%] md:min-h-[70%] min-h-[85%] flex flex-col`}
      positionClass="px-0 md:px-5 items-end md:items-center !z-[9999]"
    >
      <DialogHeader className="flex-wrap items-start 2lg:px-6 px-5 border-0">
        <Text as="h2" className="text-body text-brandBlack pr-6 sm:pr-4">
          {modalHeading}
        </Text>
        <Button
          className="text-grey950 font-bold text-lg rounded-none min-w-6 absolute right-5 top-4"
          onClick={onClose}
          aria-label="Close modal"
          variant="icon"
          size="none"
        >
          <Text
            as="span"
            className="icon-close text-grey950 text-[14px]"
          ></Text>
        </Button>
        <Box as="div" className="w-full">
        { selectedMealPlans.length >1 && (<Box
            as="div"
            className="flex  items-center my-1 gap-6 py-[2px]"
          >
            <PrevButton
              className="w-auto bg-transparent border-none text-brandSecondary [&]:before:hidden hover:bg-transparent focus:bg-transparent px-0 text-body flex items-center gap-3 rounded-none"
              onClick={handlePrevious}
              disabled={activeIndex === 0}
            >
              <Text
                as="p"
                className="text-body font-bold text-brandSecondary"
              >
                Previous
              </Text>
            </PrevButton>
            <Box
              as="div"
              className="flex gap-1 max-[400px]:hidden items-center"
            >
              {selectedMealPlans.map((_: any, index: number) => {
                const lastIndex = selectedMealPlans.length - 1;

                if (index < 3) {
                  return (
                    <DotButton
                      key={index}
                      aria-label={`slide ${index}`}
                      onClick={() => fetchMealData(index)}
                      className={`embla__dot bg-neutral100 border border-neutral100 p-0 text-xl w-4 h-4 ${index === activeIndex
                          ? "embla__dot--selected bg-green w-8 border-green pointer-events-none"
                          : ""
                        }`}
                    />
                  );
                }

                if (index === 3) {
                  return (
                    <span
                      key="ellipsis"
                      className="px-2 text-neutral400 text-lg"
                    >
                      ...
                    </span>
                  );
                }

                if (index === lastIndex) {
                  return (
                    <DotButton
                      key={index}
                      aria-label={`slide ${index}`}
                      onClick={() => fetchMealData(index)}
                      className={`embla__dot bg-neutral100 border border-neutral100 p-0 text-xl w-4 h-4 ${index === activeIndex
                          ? "embla__dot--selected bg-green w-8 border-green"
                          : ""
                        }`}
                    />
                  );
                }

                return null;
              })}
            </Box>

            <NextButton
              className="w-auto bg-transparent border-none text-brandSecondary [&]:before:hidden hover:bg-transparent focus:bg-transparent px-0 text-body flex items-center gap-3 flex-row-reverse rounded-none"
              onClick={handleNext}
              disabled={activeIndex === selectedMealPlans?.length - 1}
            >
              <Text
                as="p"
                className="text-body font-bold text-brandSecondary"
              >
                Next Recipe
              </Text>
            </NextButton>
          </Box>)
        }
        <Text
          as="h3"
          className="font-sans text-xl font-extraBold mt-1 mb-3"
        >
          {recipeName}
        </Text>
      </Box>
      </DialogHeader>
      <DialogBody className={`py-0 px-0 overflow-auto custom-scroll !pr-0 ${selectedMealPlans.length >1 ? "max-h-[calc(100%-210px)]" : "max-h-[calc(100%-170px)]" }`}>
        {loading ? (
          <Loader className="absolute inset-0 bg-[#fff] bg-opacity-70 z-[999] flex items-center justify-center" />
        ) : (
          <>
            <EmblaSlider
              align="start"
              containScrollSnap={"false"}
              thumbnails={false}
              showControls={false}
              options={{ loop: false, dragFree: false, watchDrag: false }}
              slidesPerView={{
                base: 1,
                sm: 1,
                ssm: 1,
                md: 1,
                lg: 1,
              }}
              slidesToScroll={{
                base: 1,
                sm: 1,
                ssm: 1,
                md: 1,
                lg: 1,
              }}
              className="pr-0  overflow-hidden ingredients-shopping-list-slider"
              rowClassName="!mx-0"
              emblaControlsClassName="!mt-[-0px] mb-4"
              containerClassName="!ml-[0px]"
              slideClassName="!px-[0px] !pb-0"
              viewportClassName="!px-0"
              prevBtnClassName="relative !w-[125px] [&:after]:content-['Previous']"
              nextBtnClassName="relative !w-[148px] [&:after]:content-['Next']"
            >
              <Box as="div" className="mealSlide">
                <Box as="div" className="border-t-[1px] border-grey350">
                  <Box
                    as="div"
                    className="pb-0 !px-5 max-lg:pb-10"
                  >
                    <Accordion
                      className="flex flex-col"
                      multiplePanelOpen={false}
                    >
                      {productList.length > 0 &&
                        productList.map((productitem) =>{ 
                          const mealItemId = generateProductId(productitem?.IngredientName);
                          const haveIngredient= shoppingList.some((item: { meta: string; }) => {
                              const meta = item.meta && JSON.parse(item.meta);
                              if(meta){
                              return (
                                Array.isArray(meta.recipeIngredient) &&
                                meta.recipeIngredient.includes(parseHtml(productitem?.IngredientName))
                              );
                           
                            }
                          });

                          return(
                          <AccordionItem
                            key={productitem?.IngredientName}
                            id={`description-${productitem?.IngredientName}`}
                            className='[&[data-open="true"]]:border-b-0'
                          >
                            <AccordionHeader
                              id={mealItemId}
                              className="text-base font-bold !px-0 !pt-4 !pb-2 [&_.icon-down-arrow]:text-green [&>span:last-of-type]:leading-[30px] [&>span:first-child]:w-full [&>span:first-child]:flex [&>span:first-child]:justify-between"
                            >
                              {parseHtml(productitem?.IngredientName)}
                              {
                                haveIngredient ? 
                                <Box as="div" className="mr-3 max-md:ml-3 flex justify-between items-center">
                               <Text
                                as="span"
                                className={`icon-filled-check text-[18px] text-brandPrimary w-5 h-5`}
                                ></Text><Text
                                      as="span"
                                      className={`text-body text-brandBlack font-normal ml-2 max-md:hidden`}
                                    >Ingredients added to List</Text></Box> 
                                : ""
                              }
                            </AccordionHeader>
                            <AccordionPanel
                              id={mealItemId}
                              className="[&>div]:p-0 [&>div]:flex [&>div]:flex-col [&>div]:gap-2 [&>div]:border-t [&>div]:border-[#C9C9C9] text-[14px] [&>div]:pt-4"
                              aria-hidden={!isOpen}
                            >
                              {productitem?.products ? (
                                <EmblaSlider
                                  align="start"
                                  containScrollSnap={"true"}
                                  thumbnails={false}
                                  showControls={true}
                                  options={{ loop: false, dragFree: true }}
                                  slidesPerView={{
                                    base: 1,
                                    sm: 2,
                                    ssm: 2.2,
                                    md: 3,
                                    lg: 3,
                                  }}
                                  slidesToScroll={{
                                    base: 1,
                                    sm: 2,
                                    ssm: 2.2,
                                    md: 3,
                                    lg: 3,
                                  }}
                                  className="pr-0 ingredients-shopping-list-slider"
                                  emblaControlsClassName="!mt-2 mb-1 max-md:!hidden"
                                >
                                  {Array.isArray(productitem?.products) &&
                                  productitem?.products.length > 0 ? (
                                    productitem?.products.map((item: any) => (
                                      <OfferCard
                                        key={item.objectID}
                                        item={item}
                                        recipeName={recipeName}
                                        recipeIngredient={parseHtml(productitem?.IngredientName)}
                                      />
                                    ))
                                  ) : (
                                    <p>No products available</p>
                                  )}
                                  {/* <div ref={loaderRef} className="h-10 w-full flex items-center justify-center col-span-full">
                                  {loading && <p>Loading more...</p>}
                                </div> */}
                                </EmblaSlider>
                              ) : (
                                "No products found"
                              )}
                            </AccordionPanel>
                          </AccordionItem>
                        )})}
                    </Accordion>
                  </Box>
                </Box>
              </Box>
            </EmblaSlider>
          </>
        )}
      </DialogBody>
      <DialogFooter className="border-0 pt-4 px-6 shadow-[0_0_4px_0_rgba(0,0,0,0.25)] pb-4 relative z-10 bg-white mt-auto">
        {buttonText && (
          <Button
            onClick={onClose}
            className="w-auto h-[40px] !text-body text-white font-normal !px-[23px] ml-5 !rounded-[100px] flex-auto sm:flex-none"
            aria-label="Click here for confirmation"
          >
            {buttonText}
          </Button>
        )}
      </DialogFooter>
    </Dialog>
  );
};
 
export default MealProductItemModal;
