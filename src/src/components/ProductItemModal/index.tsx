"use client";
import React from "react";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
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
import EmblaSlider from "../EmblaSlider";
import OfferCard from "../OfferCard";
import { ALGOLIA_ANALYTICS_TAGS, NO_ALCOHOL_STORES } from "@/utils/constant";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { algolia, searchBySingleIndex } from "@/services/algolia";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import { parseHtml } from "@/helpers/useCommonFunctions";
import Loader from "../Loader";
import { Product } from "@/utils/types/product";
// import { SubstituteProductProduct } from "@/utils/types/manageList";
import { subtituteProductFromShopList } from "@/utils/redux/shoppingList";
import { subtituteProductFromCartList } from "@/utils/redux/cartProduct";
import { substituteShopItem } from "@/utils/redux/shoppingList/actions";
import { substitueProduct } from "@/helpers/dataLayer";
import { getAlcoholStoreFilter } from "@/helpers/productsFilterHelper";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";

const ProductItemModal = ({
  modalHeading,
  IsSingleIngredient,
  isOpen,
  onClose,
  dataItems,
  buttonText,
  listOfProducts,
  clickedFrom,
  measuringUnit
}: any) => {
  const [productList, setproductList] = useState<any[]>([]);
  const { substituteListData,listId,shoppingListProducts,listName } = useAppSelector(
    (state) => state?.shoppingListSlice
  );
  const dispatch = useAppDispatch();

  const [loading, setLoading] = useState<boolean>(false);
  const [loadMoreLoading, setLoadMoreLoading] = useState(false);
  const { storeID, storeRegion } = useStoreDetails();
  const [paginationState, setPaginationState] = useState<Record<string, number>>({});
  const [ingredientPage, setIngredientPage] = useState(0); // pagination for listOfProducts
  const ingredientsPerPage = 20;
  
  const { loggedIn: userLoggedIn, uid: Uid } = useAppSelector(
    (state) => state.gigyaslice
  );

  const shouldPaginate = clickedFrom === "productpage";
  const shoppingList: any = useAppSelector((state) => state?.shoppingListSlice?.shoppingListProducts?.products);

  // useEffect(() => {
  //   if (isOpen) {
  //     fetchData();
  //   }
  // }, [isOpen, listOfProducts]);

  // const fetchData = async () => {
  //   setLoading(true);
  //   try {
  //     const isNoAlcoholStore = NO_ALCOHOL_STORES.includes(storeRegion);
  
  //     const stored = localStorage.getItem("store");
  //     const fallbackStoreNumber = stored
  //       ? JSON.parse(stored)?.storeNumber?.toString()
  //       : "";
  //     const storeid = storeID || fallbackStoreNumber;
  
  //     const searchRequests = listOfProducts.map((product: any) => {
  //       if (clickedFrom === "productpage") {

  //         const excludeIds = shoppingListProducts?.products
  //           ?.map((item: any) => `NOT objectID:${item.item_id}`)
  //           .join(" AND ");


  //         const categoryFilter = product?.hierarchicalCategories?.lvl1?.[0]
  //           ? `hierarchicalCategories.lvl1:"${product.hierarchicalCategories.lvl1[0]}"`
  //           : `hierarchicalCategories.lvl0:"${product.hierarchicalCategories?.lvl0?.[0]}"`;
  
  //         const filters = isNoAlcoholStore
  //           ? `${categoryFilter} AND storeId:${storeid} AND allergens.alcohol:"false" AND ${excludeIds} AND isVisible:true AND isMassOffers:false AND inStock:true`
  //           : `${categoryFilter} AND storeId:${storeid} AND ${excludeIds} AND isVisible:true AND isMassOffers:false AND inStock:true`;
  
  //         return {
  //           indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
  //             filters
  //         };
  //       } else {
  //         const filters = isNoAlcoholStore
  //           ? `storeId:${storeid} AND allergens.alcohol:"false" AND isVisible:true AND isMassOffers:false AND inStock:true`
  //           : `storeId:${storeid} AND isVisible:true AND isMassOffers:false AND inStock:true`;
  
  //         return {
  //           indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
  //             query: product.ingredient,
  //             filters,
  //         };
  //       }
  //     });
  
  //     const algoliaData = await algolia.multiIndexSearch(searchRequests) as AlgoliaMultiIndexResponse;
  
  //     const results = algoliaData.results.map((res, i) => {
  //       const originalProduct = listOfProducts[i];
  //       return {
  //         IngredientName: clickedFrom === "productpage"
  //           ? originalProduct?.name
  //           : measuringUnit?measuringUnit=="metric"?`${originalProduct?.quantity?.metric} ${originalProduct?.ingredient}`:`${originalProduct?.quantity?.value} ${originalProduct?.ingredient}`:originalProduct?.ingredient,
  //         ProductID: originalProduct?.objectID,
  //         products: res.hits || [],
  //       };
  //     });
  
  //     setproductList(results);
  //   } catch (err: any) {
  //     console.log("error:", err);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  
  const fetchMultiProductData = async (isLoadMore = false) => {
    if (isLoadMore) setLoadMoreLoading(true);
    else setLoading(true);
  
    try {
      const stored = localStorage.getItem("store");
      const fallbackStoreNumber = stored ? JSON.parse(stored)?.storeNumber?.toString() : "";
      const storeid = storeID || fallbackStoreNumber;
  
      const shouldPaginate = clickedFrom === "productpage";
      const currentPage = isLoadMore ? ingredientPage + 1 : 0;
      const start = currentPage * ingredientsPerPage;
      const end = start + ingredientsPerPage;
  
      const ingredientChunk = shouldPaginate
        ? listOfProducts.slice(start, end)
        : listOfProducts;
  
      const newPaginationState = { ...paginationState };
  
      // const searchRequests = ingredientChunk
      //   .map((product: any) => {
      //     const objectID = product.objectID;
      //     const page = newPaginationState[objectID] ?? 0;
      //     if (shouldPaginate) {
      //       newPaginationState[objectID] = isLoadMore ? page + 1 : 0;
      //     }
      //     const excludeIds =
      //     shouldPaginate && shoppingListProducts?.products?.length
      //       ? shoppingListProducts.products
      //           .map((item: any) => `NOT objectID:${item.item_id}`)
      //           .join(" AND ")
      //       : null;
  
      //     const commonFilters = [
      //       `storeId:${storeid}`,
      //       isNoAlcoholStore ? `allergens.alcohol:"false"` : null,
      //       excludeIds,
      //       `isVisible:true`,
      //       `isMassOffers:false`,
      //     ];
  
      //     const isIngredientSearch =
      //       clickedFrom !== "productpage" &&
      //       !product?.hierarchicalCategories?.lvl0?.[0] &&
      //       !product?.hierarchicalCategories?.lvl1?.[0];
  
      //     if (isIngredientSearch) {
      //       const filters = commonFilters.filter(Boolean).join(" AND ");
      //       return {
      //         indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
      //         query: product.ingredient,
      //         filters
      //       };
      //     }
  
      //     let categoryFilter = "";
      //     if (product?.hierarchicalCategories?.lvl1?.[0]) {
      //       categoryFilter = `hierarchicalCategories.lvl1:"${product.hierarchicalCategories.lvl1[0]}"`;
      //     } else if (product?.hierarchicalCategories?.lvl0?.[0]) {
      //       categoryFilter = `hierarchicalCategories.lvl0:"${product.hierarchicalCategories.lvl0[0]}"`;
      //     } else {
      //       console.warn("Missing hierarchicalCategories for product", product);
      //       return null;
      //     }
  
      //     const filters = [categoryFilter, ...commonFilters]
      //       .filter(Boolean)
      //       .join(" AND ");
  
      //     return {
      //       indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
      //       filters,
      //       hitsPerPage: 10
      //     };
      //   })
      //   .filter(Boolean);
  
      const searchRequests = ingredientChunk
        .map((product: any) => {
          const objectID = product.objectID;
          const page = newPaginationState[objectID] ?? 0;

          if (shouldPaginate) {
            newPaginationState[objectID] = isLoadMore ? page + 1 : 0;
          }

          const excludeIds =
            shouldPaginate && shoppingListProducts?.products?.length
              ? shoppingListProducts.products
                  .map((item: any) => `NOT objectID:${item.item_id}`)
                  .join(" AND ")
              : null;

          // Use the common helper to get store filters
          const storeFilters = getAlcoholStoreFilter(storeid, storeRegion); // pass brand if needed

          // Append excludeIds if applicable
          const commonFilterString = excludeIds
            ? `${storeFilters} AND ${excludeIds}`
            : storeFilters;

          const isIngredientSearch =
            clickedFrom !== "productpage" &&
            !product?.hierarchicalCategories?.lvl0?.[0] &&
            !product?.hierarchicalCategories?.lvl1?.[0];
          if (isIngredientSearch) {
            return {
              indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
              query: product.ingredient,
              filters: commonFilterString,
            };
          }
          let categoryFilter = "";
          if (product?.hierarchicalCategories?.lvl1?.[0]) {
            categoryFilter = `hierarchicalCategories.lvl1:"${product.hierarchicalCategories.lvl1[0]}"`;
          } else if (product?.hierarchicalCategories?.lvl0?.[0]) {
            categoryFilter = `hierarchicalCategories.lvl0:"${product.hierarchicalCategories.lvl0[0]}"`;
          } else {
            console.warn("Missing hierarchicalCategories for product", product);
            return null;
          }

          const filters = `${categoryFilter} AND ${commonFilterString}`;

          return {
            indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
            filters,
            hitsPerPage: 10,
            analyticsTags: ALGOLIA_ANALYTICS_TAGS,
          };
        })
        .filter(Boolean);

        setPaginationState(newPaginationState);
      const algoliaData = await algolia.multiIndexSearch(
        searchRequests
      ) as AlgoliaMultiIndexResponse;
  
      const updatedList: any[] = [...productList];
      algoliaData.results.forEach((res, index) => {
        const product = ingredientChunk[index];
        console.log("product", product)
        const objectID = product.objectID;
        const hits = res.hits || [];
        const ingredientName =
          clickedFrom === "productpage"
            ? product?.name
            : measuringUnit
            ? measuringUnit === "metric"
              ? `${product?.quantity?.metric} ${product?.unit?.metric} ${product?.ingredient}`
              : `${product?.quantity?.value} ${product?.unit?.imperial} ${product?.ingredient}`
            : product?.ingredient;
          const newEntry = {
            IngredientName: ingredientName,
            ProductID: objectID,
            products: hits,
          };
        if(clickedFrom == "productpage"){
          const existingIndex = updatedList.findIndex(item => item.ProductID === objectID);
          if (existingIndex !== -1) {
            updatedList[existingIndex] = newEntry;
          } else {
            updatedList.push(newEntry);
          }
        }else{
          updatedList.push(newEntry);
        }
      });
      setproductList(updatedList);
      if (shouldPaginate) {
        setPaginationState(newPaginationState);
        if (isLoadMore) setIngredientPage(currentPage);
      }
    } catch (error) {
      console.error("Multi product fetch error:", error);
    } finally {
      if (isLoadMore) setLoadMoreLoading(false);
      else setLoading(false);
    }
  };
  
  type AlgoliaMultiIndexResponse = {
    results: Array<{
      hits: any[]; // Replace `any` with your product type if available
      [key: string]: any;
    }>;
  };

  const gigyaToken = useGigyaAccountInfo();

  const getSubstitutedProductDetails = (
    itemId: string,
    productList: any[]
  ): { name: string; category: string } | null => {
    for (const group of productList) {
      const match = group.products.find((p: any) => p.objectID === itemId);
      if (match) {
        return {
          name: match.name,
          category: group.IngredientName || "Unknown Category",
        };
      }
    }
    return null;
  };

  const handleSubstituteProduct = async ()=>{
    try {
      setLoading(true)
      if (substituteListData?.length>0)
        {
          if (userLoggedIn) {
            const userResponse = await gigyaToken();
            
            if (userResponse.idToken != "") {
              const dataAction = {
                substituteListData,
                userToken:userResponse.idToken,
                categoryId:String(listId),
              }
              const result = await dispatch(substituteShopItem(dataAction));
              const pageTitle = document.title || "";
              const updatedItems = result?.payload?.updatedProducts || [];
                updatedItems.forEach((item: { substituteProductID: string }) => {
                const details = getSubstitutedProductDetails(item.substituteProductID, productList);
                if (details) {
                  substitueProduct({
                    event: "swap_and_save",
                    event_action: details.name,
                    event_category: listName || "Unknown List",
                    event_var: pageTitle
                  });
                }
              });

              if (result) {
                dispatch(subtituteProductFromCartList(result?.payload?.updatedProducts));
                dispatch(subtituteProductFromShopList(result?.payload?.updatedProducts));
              }
            }
          } else {
            dispatch(subtituteProductFromShopList(substituteListData));
            dispatch(subtituteProductFromCartList(substituteListData));
          }
          
        }
    } catch (error) {
      console.error(error, "Error Substitution Products");
    }
    finally{
      onClose();
      setLoading(false)
    }
   
  }

  // useEffect(() => {
  //   if (!hasMore || loading) return;

  //   const observer = new IntersectionObserver(
  //     (entries) => {
  //       if (entries[0].isIntersecting) {
  //         const nextPage = page + 1;
  //         setPage(nextPage);
  //         fetchData(nextPage);
  //       }
  //     },
  //     { threshold: 1.0 }
  //   );

  //   if (loaderRef.current) {
  //     observer.observe(loaderRef.current);
  //   }

  //   return () => {
  //     if (loaderRef.current) {
  //       observer.unobserve(loaderRef.current);
  //     }
  //   };
  // }, [loaderRef.current, hasMore, loading]);

  useEffect(() => {
    if (isOpen && listOfProducts?.length > 0) {
      setproductList([]);
      setPaginationState({});
      setIngredientPage(0);
      fetchMultiProductData(false);
    }
  }, [isOpen, listOfProducts]);

  return !loading ? (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      className={`rounded-none md:rounded-lg px-0 py-4 max-w-full md:max-w-[756px] ${IsSingleIngredient ? `max-h-[540px] md:max-h-[500px]` : `max-h-[678px] md:max-h-[742px]`}`}
      positionClass="px-0 md:px-5 items-end md:items-center !z-[9999]"
    >
      <DialogHeader className="items-start px-6 border-0">
        <Text as="h2" className="text-base font-extrabold text-brandBlack pr-4 ">
          {modalHeading}
        </Text>
        <Button
          className="text-grey950 font-bold text-lg rounded-none min-w-6 justify-end"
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
      </DialogHeader>
      <DialogBody className="py-0 px-1">
        {IsSingleIngredient ? (
          <Box
            as="div"
            className="max-h-[330px] 2xs:max-h-[388px] xs:max-h-[368px] md:max-h-[388px] lg:max-h-[370px] overflow-y-scroll p-1 pb-2 px-5"
          >
            <Box
              as="div"
              className="grid grid-cols-1 2xs:grid-cols-2 md:grid-cols-3 2lg:grid-cols-3 2xl:grid-cols-3 gap-6"
            >
              {Array.isArray(productList[0]?.products) &&
              productList[0]?.products.length > 0 ? (
                productList[0]?.products.map((item: any) => (
                  <OfferCard
                    key={item.objectID}
                    item={item}
                    recipeName={dataItems}
                  />
                ))
              ) : (
                <p>No products available</p>
              )}
            </Box>
          </Box>
        ) : (
          <Box
            as="div"
            className="max-h-[500px] md:max-h-[550px] overflow-y-scroll overflow-x-hidden pb-2 px-5"
          >
            {console.log("productList", productList)}
            <Accordion className="flex flex-col" multiplePanelOpen={false}>
              {productList.length > 0 &&
                productList.map((productitem) => { 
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
                      id={`description-${productitem?.IngredientName}`}
                      className="text-base font-bold !px-0 !pt-4 !pb-2 [&_.icon-down-arrow]:text-green [&>span:last-of-type]:leading-[30px] [&>span:first-child]:w-full [&>span:first-child]:flex [&>span:first-child]:justify-between"
                    >
                      {parseHtml(productitem?.IngredientName)}
                        {haveIngredient ? 
                          <Box as="div" className="mr-[14px] flex justify-between items-center">
                          <Text
                            as="span"
                            className={`icon-filled-check text-[18px] text-brandPrimary w-5 h-5`}
                          ></Text>
                          <Text
                            as="span"
                            className={`text-body text-brandBlack font-normal ml-2`}
                          >Ingredients added to List</Text></Box> 
                          : ""
                        }                      
                    </AccordionHeader>
                    <AccordionPanel
                      id={`description-${productitem?.IngredientName}`}
                      className="[&>div]:p-0 [&>div]:flex [&>div]:flex-col [&>div]:gap-2 [&>div]:border-t [&>div]:border-[#C9C9C9] text-[14px] [&>div]:pt-4"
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
                          className="productlistSlider pr-2"
                          emblaControlsClassName="!mt-2 mb-1"
                        >
                          {Array.isArray(productitem?.products) &&
                          productitem?.products.length > 0 ? (
                            productitem?.products.map((item: any) => (
                              <OfferCard
                                key={item.objectID}
                                item={item}
                                recipeName={dataItems}
                                clickedFrom={clickedFrom}
                                currentProductID={productitem?.ProductID}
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
            {shouldPaginate && (ingredientPage + 1) * ingredientsPerPage < listOfProducts.length && (
                <Button 
                    onClick={() => fetchMultiProductData(true)}
                    className="mt-4 text-sm font-bold underline text-white no-underline mx-auto block" 
                >
                  {loadMoreLoading ? "Loading..." : "Load More"}
                </Button>
            )}
          </Box>
        )}
      </DialogBody>
      <DialogFooter className="border-0 pt-2 px-6">     
         {clickedFrom=="productpage" && <Button
            className="text-body text-brandSecondary font-bold underline rounded-none"
            onClick={onClose}
            aria-label="Click here to cancel"
            variant="icon"
            size="none"
          >
            Cancel
          </Button>}
        {buttonText && (
          <Button
            onClick={clickedFrom === "productpage"?handleSubstituteProduct:onClose}
            className="w-auto h-[40px] !text-body text-white font-normal !px-[23px] ml-5 !rounded-[100px] flex-auto sm:flex-none"
            aria-label={`Click to confirm ${buttonText}`}
          >
            {buttonText}
          </Button>
        )}
      </DialogFooter>
    </Dialog>
  ) : (
    <Loader className="fixed inset-0 bg-[#fff] bg-opacity-70 z-[9999] flex items-center justify-center" />
  );
};

export default ProductItemModal;
