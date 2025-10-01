"use client";

import React from "react";
import { SiteContainer } from "@/components/Container";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbProvider,
  BreadcrumbSeparator,
  Columns,
  Row,
  Box,
  Button,
  DropdownMenu,
  DropdownTrigger,
  DropdownContent,
  Radio,
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionPanel,
  Card,
} from "@dxp-feed/ui";
import { Text } from "@dxp-feed/ui/Text";
import PopularSliderSection from "../home/_components/Search/PopularSliderSection";
import {
  useAppDispatch,
  useAppSelector,
  useCallback,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import AnimatedQuantityButton from "@/components/QuantityButton";
import Link from "@/components/Link";
import OfferCard from "@/components/OfferCard";
import {
  ArticleWithUserData,
  ShoppedInterface,
  ShoppingListItem,
  SortedListing,
} from "@/utils/types/manageList";
import { Product } from "@/utils/types/product";
import { fetchDataWithFallback } from "@/lib/indexedDb/product";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import CateListSort from "@/components/CateListSort";
import { setFavouriteMessage } from "@/utils/redux/favouriteProduct";
import {NO_FILTERED_RESULTS_PROP_FOR_POPULAR_PRODUCTS_SLIDER_FAVOURITES } from "@/utils/constant";
import { useLogin } from "@/helpers/useCommonFunctions";

const Favourite = () => {
  const favList: any = useAppSelector((state) => state?.favouriteProductSlice);

  const {
    loggedIn: userLoggedIn,
    uid: Uid,
    scene,
    isLoading,
  } = useAppSelector((state) => state.gigyaslice);

  const { loadLogin } = useLogin();
  const dispatch = useAppDispatch();
  const { shoppingListAemData }: any = useAppSelector(
    (state) => state?.getShoppingListDataSlice
  );
  const productSortOptions =
    shoppingListAemData?.items?.[0]?.productSortOptions;
  const filterOptions = [
    {
      optionname: productSortOptions?.[3] || "Alphabetical",
      optionval: "alphabatical",
    },
    {
      optionname: productSortOptions?.[0] || "By Department",
      optionval: "byDepartment",
    },
    {
      optionname: productSortOptions?.[1] || "Price (High to Low)",
      optionval: "priceHightoLow",
    },
    {
      optionname: productSortOptions?.[2] || "Price (Low to High)",
      optionval: "priceLowToHigh",
    }
  ];
  const [listSort, setListSort] = useState("alphabatical");

  const [filterName, setFilterName] = useState<string>(
    productSortOptions?.[0] || "Alphabetical"
  );
  const [filterClose, setFilterClose] = useState(true);
  const [isInfoVisible, setIsInfoVisible] = useState(true);

  const { storeID } = useStoreDetails();

  const [sortedListing, setSortedListing] = useState<SortedListing>({});
  const [productList, setProductList] = useState<Product[]>([]);
  const [isSortVisible, setIsSortVisible] = useState(false);
  const toggleSort = () => setIsSortVisible((prev) => !prev);
  const closeSortHandler = useCallback(() => {
    setIsSortVisible(false);
  }, [setIsSortVisible]);
  useEffect(() => {
    if (isSortVisible) {
      document.body.classList.add("noScroll");
    } else {
      document.body.classList.remove("noScroll");
    }
    return () => {
      document.body.classList.remove("noScroll");
    };
  }, [isSortVisible]);
  let transformedData = {};

  const sortList = (updatedArticles: Record<string, any>) => {
    switch (listSort) {
      case "byDepartment": {
        const sortByDepartment = updatedArticles.reduce(
          (acc: Record<string, any[]>, product: ArticleWithUserData) => {
            const lvl0: string =
              product?.hierarchicalCategories?.lvl0?.[0] ?? "No Category Items"; //Too be Changed
            if (!acc[lvl0]) {
              acc[lvl0] = [];
            }
            acc[lvl0].push(product);
            return acc;
          },
          {} as Record<string, ArticleWithUserData[]>
        );

        const updatedAtMap: Record<string, string> = {};
        favList?.favouriteProducts?.products.forEach(
          (item: ShoppingListItem) => {
            if (item.item_id && item.createdAt) {
              updatedAtMap[item.item_id] = item.createdAt;
            }
          }
        );

        for (const department in sortByDepartment) {
          sortByDepartment[department].sort((a: Product, b: Product) => {
            const timeA = updatedAtMap[a?.objectID]
              ? new Date(updatedAtMap[a?.objectID]).getTime()
              : 0;
            const timeB = updatedAtMap[b?.objectID]
              ? new Date(updatedAtMap[b?.objectID]).getTime()
              : 0;
            return timeB - timeA;
          });
        }
        transformedData = sortByDepartment;

        break;
      }
      case "priceHightoLow": {
        const sortPriceHighToLow = updatedArticles.sort(
          (a: { price: number }, b: { price: number }) => b.price - a.price
        );
        transformedData = {
          "Price High to Low": [...sortPriceHighToLow],
        };
        break;
      }

      case "priceLowToHigh": {
        const sortPriceLowToHigh = updatedArticles.sort(
          (a: { price: number }, b: { price: number }) => a.price - b.price
        );
        transformedData = {
          "Price Low to High": [...sortPriceLowToHigh],
        };
        break;
      }

      case "alphabatical": {
        const sortAlphabatetical = updatedArticles.sort(
          (a: { name: string }, b: { name: any }) =>
            a.name.localeCompare(b.name)
        );
        transformedData = {
          Alphabatetical: [...sortAlphabatetical],
        };
        break;
      }

      default:
        break;
    }

    setSortedListing(transformedData);
  };
  useEffect(() => {
    sortList(productList);
  }, [filterName, listSort, productList]);

  const fetchProductData = async () => {
    try {
      // setLoader(true);
      const articleIds = favList?.favouriteProducts?.products
        .filter((item: ShoppingListItem) => item?.item_id !== "")
        .map((item: ShoppingListItem) => item);
      console.log("articleIds", articleIds);
      if (!articleIds || articleIds.length === 0) {
        setProductList([]); // Clear product list if no items
        setSortedListing({}); // Clear sorted list too
        // setLoader(false);
        return;
      }

      const itemIds = articleIds.map((item: { item_id: any }) =>
        String(item.item_id?.split("_").slice(0, 2).join("_"))
      );
      const finalProducts = await fetchDataWithFallback(itemIds);
      // console.log("finalProducts", finalProducts);
      if (finalProducts) {
        const sortedProducts = finalProducts?.sort((a: Product, b: Product) => {
          return articleIds.indexOf(a?.objectID) - itemIds.indexOf(b?.objectID);
        });
        console.log("sortedProducts", sortedProducts);
        setProductList(sortedProducts); // Only set the product list here
        // NO sortList(finalProducts); here
      } else {
        setProductList([]);
      }
    } catch (error) {
      console.error("Error in fetchProductData:", error);
      setProductList([]); // Handle errors by clearing the list
    } finally {
      setTimeout(() => {
        // setLoader(false);
      }, 1000);
    }
  };

  useEffect(() => {
    if (storeID) fetchProductData();
  }, [favList?.favouriteProducts?.products?.length, storeID]);

  const handleFilterChange = async (option: {
    optionval: string;
    optionname: string;
  }) => {
    dispatch(setFavouriteMessage());
    setFilterName(option.optionname);
    setListSort(option.optionval);
    setTimeout(() => {
      setFilterClose(false);
      setTimeout(() => {
        setFilterClose(true);
      }, 100);
    });
  };

  const handleCloseInfo = () => {
    setIsInfoVisible(false);
  };

  useEffect(() => {
    if (filterClose) {
      const radios = document.querySelectorAll(
        'input[type="radio"][name="department"]'
      );
      if (radios.length > 0) {
        (radios[0] as HTMLInputElement).focus();
      }
    }
  }, [filterClose]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const radios = Array.from(
      document.querySelectorAll('input[type="radio"][name="department"]')
    ) as HTMLInputElement[];
    const currentIndex = radios.findIndex((r) => r === document.activeElement);

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = radios[(currentIndex + 1) % radios.length];
      next?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = radios[(currentIndex - 1 + radios.length) % radios.length];
      prev?.focus();
    }
  };
  return (
    <>
      <SiteContainer>
        <Row>
          <Columns>
            <BreadcrumbProvider separator="/">
              <Breadcrumb className="py-4 w-full">
                <BreadcrumbList className="[&_li:>span]:underline [&_li:last-child>a]:font-bold [&_li:last-child>a]:no-underline">
                  <BreadcrumbItem>
                    <BreadcrumbLink href={"/"}>{"Home"}</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <Text as="span" className="font-bold captalize">
                      {"Your Favourites"}
                    </Text>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </BreadcrumbProvider>
          </Columns>
          <Columns>
            {favList?.favouriteProducts?.products.length > 0 ? (
              <Box as="div" className="pt-4 pb-6">
                <Box as="div" className="flex items-center justify-between mb-4">
                  <Text
                    as="h1"
                    className="font-sans font-extrabold text-2xl md:text-3xl"
                  >
                    Your Favourites
                  </Text>
                  <Box
                    as="div"
                    id="favourite_sort_desktop"
                    className="items-center z-1 relative max-lg:hidden ml-4"
                  >
                    <DropdownMenu className="relative z-1">
                      <DropdownTrigger
                        asChild
                        className="text-grey950 font-bold text-lg rounded-full justify-end border border-grey350 w-10 h-10 bg-transparent hover:border-brandSecondary hover:bg-brandSecondary hover:text-brandWhite focus:border-brandSecondary focus:bg-brandSecondary focus:text-brandWhite flex items-center justify-center transition-all duration-200"
                      >
                        <Text
                          as="span"
                          className="icon-swap w-[16px] h-[16px] text-[16px] flex items-center justify-center"
                        ></Text>
                        <Box
                          as="span"
                          className="absolute left-3 top-1/2 -translate-y-1/2 lgs:hidden icon-swap w-[12px] lg:text-[10px] text-[14px]  text-grey950 "
                        ></Box>
                      </DropdownTrigger>
                      {filterClose && (
                        <DropdownContent className="bg-brandWhite shadow-md rounded-lg p-4 z-50 max-w-[200px] min-w-[200px] absolute -right-[4px] left-auto">
                          <Box as="div" onKeyDown={handleKeyDown} className="flex flex-col gap-5">
                            {filterOptions.map((option) => (
                              <label
                                key={option.optionval}
                                className="flex items-center space-x-2 cursor-pointer"
                                htmlFor={option.optionval}
                              >
                                <Radio
                                  id={option.optionval}
                                  role="radio"
                                  aria-checked={listSort === option.optionval}
                                  tabIndex={0}
                                  name="department"
                                  value={option.optionval}
                                  checked={listSort === option.optionval}
                                  onChange={() => handleFilterChange(option)}
                                />
                                <Box
                                  as="span"
                                  className="lgs:text-[14px] text-[12px]"
                                >
                                  {option.optionname}
                                </Box>
                              </label>
                            ))}
                          </Box>
                        </DropdownContent>
                      )}
                    </DropdownMenu>
                  </Box>
                  <Box
                    as="div"
                    className="lg:hidden flex ml-4"
                    id="manageList_filters_mobile"
                  >
                    <Button
                      variant="outlneWhite"
                      onClick={toggleSort}
                      className="text-grey950 font-bold text-lg rounded-full justify-end border border-grey350 w-10 h-10 bg-transparent flex items-center justify-center ml-2 hover:bg-transparent hover:border-grey350 focus:bg-transparent focus:border-grey350 before:hidden"
                      aria-label={
                        filterOptions.find(
                          (option) => option.optionval === listSort
                        )?.optionname
                      }
                    >
                      <Text
                        as="span"
                        className="icon-swap w-[16px] h-[16px] text-[16px] flex items-center justify-center text-grey950"
                        ></Text>
                    </Button>
                  </Box>
                </Box>
                <Box as="div">
                  <Box as="div">
                    {favList?.favouriteProducts?.products.length > 0 &&
                      productList?.length > 0 &&
                      Object.keys(sortedListing).map((key, index) => {
                        const objectID = new Set(
                          sortedListing[key]?.map(
                            (p: { objectID: string }) => p?.objectID
                          )
                        );
                        let count =
                          favList?.favouriteProducts?.products?.reduce(
                            (sum: number, item: { item_id: string }) => {
                              return objectID.has(item?.item_id)
                                ? sum + 1
                                : sum;
                            },
                            0
                          );

                        return (
                          <Accordion
                            defaultActiveKey={[`item-${key + 1}`]}
                            multiplePanelOpen={true}
                            key={key}
                          >
                            <AccordionItem id={`item-${key + 1}`} className="">
                              <AccordionHeader
                                id={`item-${key + 1}`}
                                className="sm:!px-0 border-b-2 border-grey250 [&>span:first-child]:w-full  [&>span:first-child]:flex  !py-[12px] sm:mx-0 -mx-6 !px-6 w-screen sm:w-full"
                              >
                                <Text
                                  as="h3"
                                  className="text-base text-brandBlack font-bold"
                                >
                                  {key}
                                </Text>
                                <Text
                                  as="span"
                                  className="text-body text-brandBlack font-normal ml-auto flex items-center"
                                >
                                  {count} {"item"}
                                  {count > 1 ? "s" : ""}
                                </Text>
                              </AccordionHeader>
                              <AccordionPanel
                                id={`item-${key + 1}`}
                                className="-mx-4 [&>div]:pb-6"
                              >
                                <Row className="mx-0 grid grid-cols-1 2xs:grid-cols-2 md:grid-cols-3 2lg:grid-cols-4 3xl:grid-cols-5 gap-6">
                                  {sortedListing[key]?.map(
                                    (ele: ShoppedInterface) => (
                                      <Columns
                                        className=" !px-0  [&>a]:py-0"
                                        key={ele.objectID}
                                      >
                                        <OfferCard
                                          item={ele}
                                          isShopped={false}
                                          checked={false}
                                          checkBoxClass="checkFalse"
                                          // onCheckboxClick={() =>
                                          //   setTimeout(() => {
                                          //     handleUpdateIsShoppedItem({
                                          //       ...ele,
                                          //       item_id: userLoggedIn
                                          //         ? ele.objectID.toString()
                                          //         : ele.objectID,
                                          //       listType: "Product",
                                          //     });
                                          //   }, 300)
                                          // }
                                          // listId={Number(1)}
                                          recipeName=""
                                        />
                                      </Columns>
                                    )
                                  ) || <p>{"No products availablem"}</p>}
                                </Row>
                              </AccordionPanel>
                            </AccordionItem>
                          </Accordion>
                        );
                      })}
                  </Box>
                </Box>
              </Box>
            ) : (
              <>
                <Box as="div">
                  {!userLoggedIn && isInfoVisible && !isLoading && (
                    <>
                      <Card className="!shadow-cardShadow mt-4 p-3 2xs:p-4 bg-primary100 relative w-full">
                        <Box as="div" className="flex items-start gap-2 2xs:gap-3">
                          <Box as="div" className="rounded-full flex-shrink-0">
                            <Text
                              as="span"
                              className="demo-icon icon-sponsored text-brandBlack text-[18px] w-6 h-6 flex items-center justify-center"
                            ></Text>
                          </Box>
                          <Box as="div" className="flex-grow flex flex-wrap">
                            <Box as="div" className="w-full">
                              <Text
                                as="span"
                                className="font-primaryFont text-body font-bold pr-7"
                              >
                                Looks like you're logged out
                              </Text>
                              <Button
                                variant="icon"
                                onClick={handleCloseInfo}
                                className="text-gray-600 hover:text-gray-800 transition-colors p-0 ml-auto absolute right-2 top-2"
                                aria-label="Close notification"
                              >
                                <Text
                                  as="span"
                                  className="demo-icon icon-close text-body w-4 h-4 2xs:w-6 2xs:h-6 flex items-center justify-center"
                                ></Text>
                              </Button>
                            </Box>
                            <Text
                              as="p"
                              className="mt-[9.5px] w-full text-body text-left"
                            >
                              <Button
                                className="text-body text-brandBlack font-bold underline rounded-none"
                                onClick={() => loadLogin("login")}
                                variant="icon"
                                size="none"
                                aria-label="Sign In"
                              >
                                Sign In
                              </Button>
                              <Text as="span" className="ml-1">
                                to save your favourites list and come back to it anytime. 
                              </Text>
                            </Text>
                          </Box>
                        </Box>
                      </Card>
                    </>
                  )}

                  <Box
                    as="div"
                    className="!pt-6 md:!pt-4 lg:!pt-[56px] pb-6 md:pb-12 lg:pb-8 text-center"
                  >
                    <Box as="div">
                      <Text as="span" className="icon-favourite !text-[36px]" />
                    </Box>
                    <Box as="div" className="mt-4">
                      <Text
                        as="span"
                        className="font-sans font-extrabold text-2xl xs:text-3xl"
                      >
                        You do not have any favourites yet.
                      </Text>
                      <Text as="p" className="text-body text-grey900 mt-2">
                        Select your favourite products and save time by adding
                        them to your shopping list with one click!
                      </Text>
                    </Box>
                    <Box as="div" className="mt-4">
                      <Button
                        asChild
                        variant="primary"
                        className="font-normal !text-body w-full 2xs:w-auto"
                      >
                        <Link
                          className="py-[9.5px] px-6 !text-body text-brandWhite"
                          href={"/products"}
                          aria-label={"Shop Now"}
                        >
                          Explore Products
                        </Link>
                      </Button>
                    </Box>
                  </Box>
                </Box>
                <Box
                  as="div"
                  className="w-full pb-12 border-grey350 border-t-[1px] lg:border-t-0 pt-[10px] lg:pt-[0px]"
                >
                  <PopularSliderSection
                    isFavouritePage={true}
                    {...NO_FILTERED_RESULTS_PROP_FOR_POPULAR_PRODUCTS_SLIDER_FAVOURITES}
                  />
                </Box>
              </>
            )}
          </Columns>
        </Row>
      </SiteContainer>
      <CateListSort
        isSortVisible={isSortVisible}
        closeSort={closeSortHandler}
        options={filterOptions}
        currentSortValue={
          filterOptions.find((option) => option.optionval === listSort)
            ?.optionval
        }
        onChange={(option) => handleFilterChange(option)}
      />
    </>
  );
};

export default Favourite;
