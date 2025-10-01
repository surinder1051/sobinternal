"use client";

import React from "react";
import debounce from "lodash/debounce";
import { Text } from "@dxp-feed/ui/Text";
import {
  HierarchicalCategories,
  NutritionalInformation,
  Product,
  Product as ProductType,
  Slug,
} from "@/utils/types/product";
import { Row } from "@dxp-feed/ui/Row";
import { Columns } from "@dxp-feed/ui/Columns";
import { Tag } from "@dxp-feed/ui/Tag";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
} from "@dxp-feed/ui/Accordion";
import { Container } from "@dxp-feed/ui/Container";
import { Box } from "@dxp-feed/ui/Box";
import Link from "@/components/Link";
import {
  useAppDispatch,
  useAppSelector,
  useCallback,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { searchBySingleIndex, fetchAllProductRecordsBySlug } from "@/services/algolia";
import OfferCard from "@/components/OfferCard";
import { CardTitle } from "@dxp-feed/ui/Card";
import EmblaSlider from "@/components/EmblaSlider";
import StockIndicator from "@/components/StockIndicator";
import FavoriteButton from "@/components/FavoriteButton";
import AnimatedQuantityButton from "@/components/QuantityButton";
import { analyticsViewEvent } from "@/services/algolia/analytics";
import { RootState } from "@/utils/redux/store";
import ImageWrapper from "@/components/ImageWrapper";
import {
  Breadcrumb,
  BreadcrumbProvider,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbLink,
  BreadcrumbSeparator,
} from "@dxp-feed/ui/Breadcrumb";
import { addListItemsToCart, addOrUpdateListItemsToCart } from "@/utils/redux/shoppingList/actions";
import { deleteFavouriteProduct, setItemListData, setShoppingMessage } from "@/utils/redux/shoppingList";
import {
  addDataLayerProductToFavourite,
  addDataLayerProductToList,
  dataLayerProductViewList,
  dataLayerRemoveFormList,
  dataLayerVoilaButton,
  sharePDPDataLayer,
} from "@/helpers/dataLayer";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import { getUTMParameter } from "@/helpers/getUTMParameters";
import {
  getPromotionsAlgoliaFilter,
  GetUniqueOriginalProductImages,
  useDelayedCallback,
} from "@/helpers/useCommonFunctions";
import ProductLoginModal from "@/components/ProductLoginModal";
import { ShoppingListItem } from "@/utils/types/manageList";
// import { getProductDetailsData } from "@/utils/redux/productDisclaimer/actions";
import { Dialog, DialogHeader, DialogBody } from "@dxp-feed/ui/Dialog";
import { Button } from "@dxp-feed/ui/Button";
import {
  setCartItemListData,
  updateCartShoppingList,
} from "@/utils/redux/cartProduct";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import parse from "html-react-parser";
import Loader from "@/components/Loader";
import { addItemToFavouriteList, removeItemFromFavourite } from "@/utils/redux/favouriteProduct/actions";
import OffersCarousal from "../home/_components/Content/OffersCarousal";
import { SiteContainer } from "@/components/Container";
import EmblaShopSlider from "../slider/emblaShopSlider";
import ImageMagnifier from "@/components/ImageMagnifier";
import { setCurrentPage } from "@/utils/redux/ads";
import { fetchContainerData } from "@/services/aem";
import NotFound from "@/app/not-found";
import {
  DropdownContent,
  DropdownMenu,
  DropdownTrigger,
  Toast,
} from "@dxp-feed/ui";
import { promotionMapping } from "@/utils/promotions";
import PromotionsHeader from "@/components/PromotionsHeader";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import { getShareUrls, PRODUCT_ALLERGENS_MAPPING, PromotionKeys, TPromotionKeys, SHOPPING_LIST_NAME_DATALAYER } from "@/utils/constant";
import { useGigya } from "@dxp-feed/gigya";
import { useSelector } from "react-redux";
import { populateFeaturedProductIds } from "@/utils/redux/featuredProducts";
import OfferCardBadge from "@/components/Common/OfferCardBadge";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import { setProductDetailData } from "@/utils/redux/productDisclaimer";
import { formatCategoryPartForURL, getAlcoholStoreFilter } from "@/helpers/productsFilterHelper";
import SplitAmount from "@/utils/offers/SplitAmount";
import useInteractionEventAnalytics from "@/utils/hooks/useInteractionEventAnalytics";
import { usePathname } from "next/navigation";
import { checkOfferIdentifier, isStockIndicator } from "@/helpers/shoppingListHelper";
import { showPromotions } from "@/helpers/shoppingListHelper";
import { setFavouriteMessage } from "@/utils/redux/favouriteProduct";

import GroupOffers from "@/templates/offers/GroupOffers/GroupOffers";
import { getFromLocalStorage, saveToLocalStorage } from "@/helpers/storageHelper";
// import SplitAmount from "@/utils/offers/SplitAmount";

type AllergenKey = keyof typeof PRODUCT_ALLERGENS_MAPPING;

const ProductDetailPage = ({
  params,
  disclaimerData,
  item,
  store,
  isAvailable = true,
}: {
  params: Promise<{ slug: string }>;
  disclaimerData: any;
  item: any;
  store: any;
  isAvailable: any,
}) => {
  const managementListData: any = useAppSelector(
    (state) => state?.manageListSlice
  );

  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    dispatch(setCurrentPage("/products/[slug]"));
    if (disclaimerData) {
      dispatch(setProductDetailData(disclaimerData));
    }
  }, []);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { slug }: Slug = await params;
        setCategories([slug].flat().map(decodeURIComponent));
      } catch (error) {
        console.error("Error fetching params:", error);
      }
    };

    void fetchCategories();
  }, [params]);



  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const handleSelectedIndexChange = (thumbIndex: number) => {
    setCurrentImageIndex(thumbIndex);
  };
  const [productData, setProductData] = useState<Product | null>(item);
  const pathname = usePathname();
  const [loader, setLoader] = useState(true);
  const breadcrumbPDP = productData?.hierarchicalCategories;
  const [relatedPoduct, setRelatedProduct] = useState<ProductType[]>([]);
  const [productQty, setProductQty] = useState(0);
  const [shopPopUp, setShowPopUp] = useState(false);
  const [isOpenList, setIsOpenList] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [available, setAvailable] = useState(isAvailable);
  const dispatch = useAppDispatch();
  const [incrementDisable, setincrementDisable] = useState(false);
  const [decrementDisable, setdecrementDisable] = useState(false);

  const cartList: Record<string, any> = useAppSelector(
    (state) => state?.cartProductSlice
  );
  const { productDetail }: any = useAppSelector(
    (state) => state?.getProductDetailsDataSlice
  );

  const searchDropdown =
    useAppSelector((state) => state.aemStaticSearchData);

  console.log("productDetail->>", productDetail)
  const { search: globalSearch, pathQueue } = useAppSelector(
    (state: RootState) => state.algoliaSlice
  );
  const shoppingList: any = useAppSelector((state) => state?.shoppingListSlice);
  const favouriteList: any = useAppSelector(
    (state) => state?.favouriteProductSlice
  );
  const [quantity, setQuantity] = useState<number>(0);
  const [isProductQtyClick, setIsProductQtyClick] = useState(false);
  const [productToBeAdded, setProductToBeAdded] = useState({});
  const [isListToast, setIsListToast] = useState(false);
  const [isFavouriteToast, setIsFavouriteToast] = useState({
    status: false,
    isAdded: false,
  });
  const [isItemUnFavourite, setIsItemUnFavourite] = useState("");

  const gigyaToken = useGigyaAccountInfo();

  const [hasProductDataUpdated, sethasProductDataUpdated] = useState(true);
  const [productLimitToast, setProductLimitToast] = useState(false);

  const storeObj = localStorage.getItem("store");
  const storeID = storeObj && JSON.parse(storeObj)?.storeNumber || process.env.NEXT_PUBLIC_DEFAULT_STORE_NUMBER
  const storeRegion = storeObj && JSON.parse(storeObj)?.region[0] || process.env.NEXT_PUBLIC_DEFAULT_REGION

  const { gigya } = useGigya();
  const popularItems = useSelector(
    (state: RootState) => state?.algoliaSlice?.popularItems?.products?.hits
  );
  useEffect(() => {
    // if (!productData || storeID != store.storeId) {
    fetchData(storeID, storeRegion);
    // }
  }, [categories, storeID]);

  useEffect(() => {

    if (!productData) return;
    if (productData && Object.keys(productData).length > 0) {
      sethasProductDataUpdated(false);
    }
    if (
      (productData && relatedPoduct.length == 0) ||
      (storeID != store.storeId && storeID != "")
    ) {
      let storeId = storeID == "" ? store.storeId : storeID;
      let storRegion = storeRegion == "" ? store.storeRegion : storeRegion;

      fetchRelatedProductData(productData, storeId, storRegion);
    }
  }, [productData]);

  useEffect(() => {
    fetchMassOffers();
    if (productData) {
      analyticsViewEvent({
        kind: "products",
        index: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
        objectIDs: [String(productData?.objectID)],
        userToken: Uid ?? undefined,
      });
    }
  }, [storeID]);

  useEffect(() => {
    if (relatedPoduct.length <= 0) {
      const popularItemsList = popularItems?.length
        ? popularItems.filter((item) => item?.pageSlug !== categories?.[0])
        : [];
      setRelatedProduct(popularItemsList || []);
    }
  }, [popularItems]);

  const [massOffersData, setMassOffersData] = useState<Product[]>([]);

  const fetchPromotionsDataPDP = async (item: any) => {
    try {
      const data = await promotionMapping([item]);
      return data != undefined ? data : [];
    } catch (error) {
      console.error(error, "Error fetching promotions data");
    }
  };



  const fetchPromotionsForProducts = async (productsData: any[]) => {
    const productsWithPromos = await Promise.all(
      productsData.map(async (product: any) => {
        try {
          const data = await fetchPromotionsDataPDP(product);
          return { product, hasPromotions: data?.length > 0 };
        } catch (error) {
          console.error(error);
          return { product, hasPromotions: false };
        }
      })
    );

    return productsWithPromos.filter(p => p.hasPromotions);
  };

  const fetchMassOffers = async () => {
    const currdate = Math.floor(Date.now() / 1000);


    const massOffersDatafilters = `${getAlcoholStoreFilter(storeID, storeRegion)} AND ${getPromotionsAlgoliaFilter()}`;

    try {
      const productData = await searchBySingleIndex({
        indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
        searchParams: {
          filters: massOffersDatafilters,
        },
      });
      const products = productData?.hits;
      const arr = await fetchPromotionsForProducts(products);
      const output = arr.filter(item => item?.hasPromotions).map(item => item?.product);
      setMassOffersData(output);
    } catch (err: any) {
      console.log("error:", err);
    }
  };

  const { loggedIn: userLoggedIn, uid: Uid } = useAppSelector(
    (state) => state.gigyaslice
  );

  const fetchData = async (
    storeID: string | undefined,
    storeRegion: string | undefined
  ) => {
    setLoader(true);
    try {
      console.log("ABBBB")
      const productSlug = categories.length ? categories : null;

      // const stored = localStorage.getItem("store");
      // const fallbackStoreNumber = stored ? JSON.parse(stored)?.storeNumber?.toString(): "";
      // const storeid=storeID?storeID:fallbackStoreNumber;

      // const fallbackStoreRegion = stored ? JSON.parse(stored)?.region?.[0]?.toString(): "";
      // const storregion=storeRegion?storeRegion:fallbackStoreRegion;
      const filters = `pageSlug:"${productSlug}" AND ${getAlcoholStoreFilter(storeID, storeRegion, null, true)}`;

      if (productSlug) {
        const productData = await fetchAllProductRecordsBySlug({
          indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
          searchParams: {
            filters: filters,
            hitsPerPage: 1000
          },
        });


        const matchedProduct = productData.hits.find((product: any) => product.storeId == storeID);
        let productDetails: any = {}



        if (matchedProduct) {
          productDetails = matchedProduct;
          setAvailable(true)
        }

        else {
          productDetails = productData.hits[0]
          setAvailable(false)
        };


        if (productDetails) {
          const images = GetUniqueOriginalProductImages(productDetails.images);
          productDetails = { ...productDetails, images };
          analyticsViewEvent({
            kind: "products",
            index: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
            objectIDs: [String(productDetails?.objectID)],
            userToken: Uid ?? undefined,
          });

          // await dispatch(getProductDetailsData());
          // dispatch(setProductDetailData(disclaimerData))
        }
        if (!productDetails) {
          sethasProductDataUpdated(false);
        }

        setProductData(productDetails);
      }
    } catch (err: any) {
      console.log("error:", err);
    } finally {
      setLoader(false);
    }
  };

  // const fetchData = async () => {
  //   setLoader(true);
  //   try {
  //     const productSlug = categories.length ? categories : null;
  //     if (!productSlug) {
  //       setLoader(false);
  //       return;
  //     }
  //     // 1. Try getting from IndexedDB
  //     const cachedProduct = await getProductBySlugFromDB(productSlug);
  //     let productDetails = cachedProduct;
  //     // 2. Fallback to Algolia if not found locally
  //     if (!cachedProduct) {
  //       const filters = `pageSlug:"${productSlug}" AND ${getAlcoholStoreFilter(storeID, storeRegion)}`;
  //       const productData = await searchBySingleIndex({
  //         indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
  //         searchParams: { filters },
  //       });
  //       productDetails = productData?.hits[0];
  //       // Save to IndexedDB
  //       if (productDetails) {
  //         await saveProductsToDB([productDetails]); // Add caching
  //       }
  //     }
  //     // 3. Enrich product
  //     if (productDetails) {
  //       const images = GetUniqueOriginalProductImages(productDetails.images);
  //       productDetails = { ...productDetails, images };
  //       analyticsViewEvent({
  //         kind: "products",
  //         index: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
  //         objectIDs: [String(productDetails?.objectID)],
  //         userToken: Uid ?? undefined,
  //       });
  //       // 4. Fetch Related Products
  //       const categoryFilter = productDetails?.hierarchicalCategories?.lvl0?.[0];
  //       const relatedFilter = `hierarchicalCategories.lvl0:"${categoryFilter}" AND ${getAlcoholStoreFilter(storeID, storeRegion)} AND NOT articleNumber:${productDetails?.articleNumber}`;
  //       if (categoryFilter) {
  //         const relatedProducts = await searchBySingleIndex({
  //           indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
  //           searchParams: {
  //             filters: relatedFilter,
  //             hitsPerPage: 18,
  //           },
  //         });
  //         setRelatedProduct(relatedProducts?.hits);
  //       }
  //       setProductData(productDetails);
  //     } else {
  //       sethasProductDataUpdated(false);
  //     }
  //   } catch (err) {
  //     console.error("Error:", err);
  //   } finally {
  //     setLoader(false);
  //   }
  // };

  const fetchRelatedProductData = async (
    data: any,
    storeID: string | undefined,
    storeRegion: string | undefined
  ) => {
    try {
      const lvl1categories = data?.hierarchicalCategories?.lvl1;
      const tempCategories =
        productDetail?.items?.[0]?.temporaryCategories || [];
      // const tempCategories=["Pantry > Spreads, Syrup & Honey"]
      const withoutTempCategories = lvl1categories.filter(
        (category: any) => !tempCategories.includes(category)
      );
      const categoryFilter = withoutTempCategories
        .map((cat: any) => `hierarchicalCategories.lvl1:"${cat}"`)
        .join(" AND ");
      const filters = `${categoryFilter ? categoryFilter + " AND " : ""
        }${getAlcoholStoreFilter(storeID, storeRegion)} AND NOT objectID:${data?.objectID}`;

      if (categoryFilter) {
        const relatedProducts = await searchBySingleIndex({
          indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
          searchParams: {
            filters: filters,
            hitsPerPage: 18,
          },
        });
        setRelatedProduct(relatedProducts?.hits);
      }
    } catch (error) {
      console.log("error:", error);
    }
  };
  const [promotionsItemsData, setPromotionsItemsData] = useState<
    Record<string, any> | undefined
  >([]);
  const [productPromotions, setProductPromotions] = useState<any>([]);


  const fetchPromotions = async (productIds: any) => {
    // const itemsQuery = productIds
    //   .map((id: string) => `articleNumber:${id}`)
    //   .join(" OR ");
    try {
      const productData = await searchBySingleIndex({
        indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
        searchParams: {
          filters: `(promotions.promotionNumber: ${productIds}) AND ${getAlcoholStoreFilter(storeID, storeRegion)}`,
        },
      });
      const products = productData?.hits;
      return products;
    } catch (err: any) {
      console.log("error:", err);
    }
  };

  const fetchPromotionsData = async () => {

    try {
      if (searchDropdown?.dropdown?.hidePromotions) return;
      if (showPromotions(searchDropdown?.dropdown?.hideallpromotions ?? [], storeID)) return;

      const data = await promotionMapping([productData]);
      const key = data?.[0]?.offerType ? PromotionKeys[data[0].offerType as TPromotionKeys] : undefined;
      const dropdownValue = key && searchDropdown?.dropdown ? searchDropdown.dropdown[key as keyof typeof searchDropdown.dropdown] : undefined;
      if (data != undefined) {
        if (item?.hidePromotions || showPromotions(dropdownValue as string[] ?? [], storeID)) setPromotionsItemsData([]);
        else {
          setPromotionsItemsData(data);
        }
      } else {
        setPromotionsItemsData([]);
      }
      return data;

    } catch (error: Error | any) {
      console.error(error, "Error fetching promotions data");
    }
  };
  useEffect(() => {
    fetchPromotionsData();
  }, [productData]);

  const handleEvent = useInteractionEventAnalytics();

  const addToListHandler = (quantity: number) => {
    // algolia add to list event
    if (productData?.objectID) {
      handleEvent({
        id: String(productData?.objectID),
        type: "products",
        eventType: "addToList",
        customPayload: {
          afterSearch: {
            objectIDs: [productData?.objectID],
            userToken: Uid ?? undefined,
            queryID: globalSearch.queryID.products,
            quantity,
          },
          beforeSearch: {
            objectIDs: [productData?.objectID],
            userToken: Uid ?? undefined,
            quantity,
          },
        },
      });
    }
  };

  const removeFromCart = async () => {
    const data = await promotionMapping([productData]);
    const cardType = data?.[0]?.cardType;
    let offerTag = "";
      if (cardType== 'Scene+') {
        offerTag = "Mass offer - Scene+";
      } else if (cardType== 'Non Scene+') {
        offerTag = "Mass offer - Non Scene+";
      }else {
        offerTag = " ";
      };
   
    dataLayerRemoveFormList({
      event: "remove_product_from_list",
      product_name: productData?.name,
      item_list_name: SHOPPING_LIST_NAME_DATALAYER,
      page_title: document.title,
      offer_tag: offerTag,
    });

    sendSalesforceInteraction({
      name: "cartItem",
      banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
      cartItemStatus: "Remove Item from List",
      currency: "CAD",
      price: productData?.price ?? 0,
      quantity: 0,
      catalogObjectId: `${productData?.articleNumber}`,
      catalogObjectType: productData?.name ?? "",
      isAnonymous: Uid ? 0 : 1,
      gigyaUid: Uid,
      cartEventId: "",
      screenName: document.title, //window.location.href,
      screenClass: window.location.href, //document.title,
      utmSource: getUTMParameter("utm_source"),
      utmMedium: getUTMParameter("utm_medium"),
      utmCampaign: getUTMParameter("utm_campaign"),
    });
  };

  const addToCartAnalytics = async (quantity: number) => {
    const data = await promotionMapping([productData]);
    const cardType = data?.[0]?.cardType;
    let offerTag = "";
      if (cardType== 'Scene+') {
        offerTag = "Mass offer - Scene+";
      } else if (cardType== 'Non Scene+') {
        offerTag = "Mass offer - Non Scene+";
      }else {
        offerTag = " ";
      };
  
    addDataLayerProductToList({
      event: `${productData?.allergens?.alcohol ? "add_liquor_product_to_list" : "add_products_to_list"}`,
      product_name: productData?.name ?? "",
      list_name: productData?.hierarchicalCategories?.lvl0?.[0] ?? "",
      item_list_name: SHOPPING_LIST_NAME_DATALAYER,
      page_title: document.title,
      offer_tag: offerTag,
    });

    sendSalesforceInteraction({
      name: "cartItem",
      banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
      cartItemStatus: "Add Item to List",
      currency: "CAD",
      price: productData?.price ?? 0,
      quantity: quantity,
      catalogObjectId: `${productData?.articleNumber}`,
      catalogObjectType: productData?.name ?? "",
      isAnonymous: Uid ? 0 : 1,
      gigyaUid: Uid,
      cartEventId: "",
      screenName: document.title, //window.location.href,
      screenClass: window.location.href, //document.title,
      utmSource: getUTMParameter("utm_source"),
      utmMedium: getUTMParameter("utm_medium"),
      utmCampaign: getUTMParameter("utm_campaign"),
    });
  };
  const [isVoilaToast, setIsVoilaToast] = useState(false);
  const checkQuantityForToast = (isToast: boolean) => {
    setIsVoilaToast(isToast);
  };
  const checkLimitForToast = async (isToast: boolean) => {
    setProductLimitToast(isToast);
  };


  const debouncedAddToCart = useCallback(
    debounce(async (product_quantity: number) => {
      try {
        const getLocalVolia = sessionStorage.getItem("voila_notify");

        await checkLimitForToast(false);
        const prefilledQuantity =
          shoppingList?.shoppingListProducts?.products?.find(
            (product: ShoppingListItem) =>
              product?.item_id == productData?.objectID
          );

        const updatedQuantity = product_quantity === -1 ? 0 : product_quantity;
        setQuantity(updatedQuantity);
        if (!getLocalVolia && updatedQuantity > 0) {
          sessionStorage.setItem("voila_notify", "true");
          checkQuantityForToast(true);
        } else {
          checkQuantityForToast(false);
        }


        addToListHandler(updatedQuantity);
        if (
          updatedQuantity == 0 ||
          (prefilledQuantity && prefilledQuantity?.quantity > updatedQuantity)
        ) {
          removeFromCart();
        } else {
          addToCartAnalytics(updatedQuantity);
        }

        const itemPayload = {
          item_id: `${userLoggedIn ? productData?.articleNumber + "_" + productData?.uom : productData?.objectID}`,
          product_type: "Product",
          quantity: updatedQuantity
        };
        if (userLoggedIn) {
          const userResponse = await gigyaToken();
          if (userResponse.idToken) {
            const payload = {
              userToken: userResponse.idToken,
              items: [itemPayload],
              storeId: storeID,
            };
            const response = await dispatch(addOrUpdateListItemsToCart(payload));
            if (response && response.type == "add_or_update_list_to_cart/fulfilled") {

            } else {
              // setQuantity(product_quantity === -1 ? 0 : -1);
            }


          }
        } else {
          if (
            ((shoppingList?.shoppingListProducts?.custom.length +
              shoppingList?.shoppingListProducts?.products.length) >= 200) &&
            !prefilledQuantity
          ) {
            checkLimitForToast(true);
            setQuantity(product_quantity === -1 ? 0 : -1);
          } else {
            checkLimitForToast(false);
            dispatch(setItemListData({ items: [itemPayload] }));

          }
        }

        setIsProductQtyClick(false);
      } catch (err: any) {
        console.log("error", err);
      } finally {
        setdecrementDisable(false);
        setincrementDisable(false);
      }
    }, 800),
    [
      productData,
      userLoggedIn,
      setQuantity,
      shoppingList?.shoppingListProducts?.products,
      productLimitToast,
      setIsProductQtyClick
    ]
  );

  // const debouncedQuery = useDelayedCallback(productQty, 800);
  const [isFavourite, setIsFavourite] = useState(false);
  useEffect(() => {
    const prefilledQuantity =
      shoppingList?.shoppingListProducts?.products?.find(
        (product: ShoppingListItem) => product?.item_id == productData?.objectID
      );
    if (prefilledQuantity) {
      setQuantity(prefilledQuantity.quantity ?? 0);
      if (prefilledQuantity?.is_favourite == 1) {
        setIsFavourite(true);
      }
    } else {
      setQuantity(0);
    }
    const prefilledFavourite = favouriteList?.favouriteProducts?.products.find(
      (favouriteItem: ShoppingListItem) =>
        favouriteItem?.item_id == productData?.objectID
    );
    if (prefilledFavourite) {
      setIsFavourite(true);
    }
  }, [
    productData,
    shoppingList?.shoppingListProducts?.products,
    favouriteList?.favouriteProducts?.products.length,
  ]);

  // useEffect(() => {
  //   if (isProductQtyClick) {
  //     addToCart(debouncedQuery);
  //   }
  // }, [debouncedQuery]);

  const addToCart = useCallback(
    (product_quantity: number) => {
      debouncedAddToCart(product_quantity);
    },
    [debouncedAddToCart, productData]
  );

  const handleFavouriteList = async (favouiteStatus: boolean) => {
    try {
      if (favouiteStatus && favouriteList?.favouriteProducts?.products.length && favouriteList?.favouriteProducts?.products.length > 199) {
        dispatch(setFavouriteMessage({ errorMessage: "maximum favourite products reached" }));
        setIsItemFavourite(!favouiteStatus);
        setIsFavourite(!favouiteStatus);
        setIsItemUnFavourite(item?.objectID);
        return
      }

      setIsFavouriteToast({ status: false, isAdded: false });
      const isFavourite = favouiteStatus ? 1 : 0;
      if (isFavourite == 1) {
        addToFavouriteAnalytics();
      }
      if (userLoggedIn && Uid && Uid != "") {
        const data = {
          item_ids: [`${item?.articleNumber + "_" + item?.uom}`],
          //is_favourite: isFavourite,
          // user_id: Uid,
          userToken: "",
          storeId: storeID,
        };

        const userResponse = await gigyaToken();
        if (userResponse.idToken) {
          saveToLocalStorage("lastFavourite", {
            ...data,
            articleNumber: item?.articleNumber,
            uom: item?.uom,
            is_favourite: favouiteStatus,
            "objectID": item?.objectID
          });
          data.userToken = userResponse.idToken;
          let result
          if (favouiteStatus) {
            result = await dispatch(addItemToFavouriteList(data));
            setIsItemFavourite(favouiteStatus);
            setIsFavouriteToast({ status: true, isAdded: isFavourite == 1 });
            setIsFavourite(true);
            setIsItemUnFavourite("");
          }
          else {
            result = await dispatch(removeItemFromFavourite(data));
            // dispatch(deleteFavouriteItem(itemInfo?.objectID));
            setIsItemUnFavourite("");
            setIsFavourite(false);
            setIsItemFavourite(false);
          }
        }
      } else {
        setShowPopUp(false);
        setIsItemFavourite(favouiteStatus);
        console.log("No user logged in");
        // need to add popup fo sign up/in
      }
    } catch (err: any) {
      console.log("error", err);
    } finally {
      setTimeout(() => {
        dispatch(setFavouriteMessage());
        dispatch(setShoppingMessage());
      }, 5000)
      setShowPopUp(false);
      setIsItemFavourite(favouiteStatus);
    }
  };
  
  const addToFavouriteAnalytics = () => {
    addDataLayerProductToFavourite({
      event: "add_to_favorite",
      product_name: productData?.name,
      list_name: productData?.hierarchicalCategories?.lvl0?.[0],
      item_list_name: "Favourites",
      page_title: document.title,
      item: "Product",
    });
  };

  const [loginModalOpen, setloginModalOpen] = useState(false);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [showQuantityText, setShowQuantityText] = useState(false);
  const handleLoginModal = () => {
    setloginModalOpen((prev) => !prev);
    setShowQuantityText(false);
  };

  const [isItemFavourite, setIsItemFavourite] = useState(false);
  useEffect(() => {
    const foundItem = shoppingList?.shoppingListProducts?.products.find(
      (iteam: any) =>
        iteam?.item_id == productData?.objectID && iteam?.is_favourite === 1
    );
    if (foundItem) {
      setIsItemFavourite(true);
    }
  }, [shoppingList, productData]);

  const shouldShowControls = (
    relatedProductLength: number,
    windowWidth: number
  ): boolean => {
    return (
      (relatedProductLength >= 4 &&
        windowWidth >= 1024 &&
        windowWidth < 1100) ||
      (relatedProductLength >= 5 && windowWidth < 1280) ||
      (relatedProductLength > 6 && windowWidth >= 1281)
    );
  };

  const getNutrition = (
    key: keyof NutritionalInformation
  ): number | string | string[] => {
    const value =
      productData?.nutritionalInformation?.[key] != 0
        ? productData?.nutritionalInformation?.[key]
        : "";
    return value ?? "0";
  };

  const handleListResponse = () => {
    const getLocalVolia = sessionStorage.getItem("voila_notify");
    if (!getLocalVolia) {
      sessionStorage.setItem("voila_notify", "true");
      checkQuantityForToast(true);
    } else {
      checkQuantityForToast(false);
    }
    setIsListToast(true);
    checkQuantityForToast(true);
  };

  function handleClose(): void {
    console.log("closed.");
  }

  const { isLoading, scene } = useAppSelector((state) => state.gigyaslice);
  useEffect(() => {
    setLoader(true);
    if (!isLoading) {
      setLoader(false);
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }, [userLoggedIn, isLoading]);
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
          item_list_id: "3",
          item_list_name: "Related products",
          items: products,
        },
      });
      setLastSentItems((prev) => new Set([...prev, ...newItems]));
    }
    if (visibleItems.size === relatedPoduct.length) {
      setIsAllProductCapture(true);
    }
  }, [
    visibleItems,
    isAllProductCapture,
    relatedPoduct.length,
    lastSentItems,
    cartList?.listName,
  ]);

  console.log("productData", productData)

  const [isCopiedToast, setIsCopiedToast] = useState(false);

  const handleCloseToast = () => {
    setIsCopiedToast(false);
  };

  const openPopup = (url: string) => {
    const width = 800;
    const height = 600;
    const left = window.innerWidth / 2 - width / 2;
    const top = window.innerHeight / 2 - height / 2;

    window.open(
      url,
      "_blank",
      `toolbar=no, location=no, status=no, menubar=no, scrollbars=yes, resizable=yes, 
     width=${width}, height=${height}, top=${top}, left=${left}`
    );
  };

  const handleShare = (platform: string, imageUrl?: string) => {
    const shareUrl = encodeURIComponent(window.location.href);
    const shareText = encodeURIComponent("Check this out!");

    const mediaParam = imageUrl ? `&media=${encodeURIComponent(imageUrl)}` : "";

    const urls = getShareUrls(shareUrl, shareText, mediaParam);

    handleEvent({ id: item?.objectID, type: "products", eventType: "share" });

    sharePDPDataLayer({
      event: "cta_click",
      event_action: platform,
      event_label:
        platform === "copy" ? window.location.href : urls[platform],
      event_var: document.title,
      event_tag: "Share Product",
    });

    if (platform === "copy") {
      navigator.clipboard
        .writeText(window.location.href)
        .then(() => {
          setIsCopiedToast(true);
        })
        .catch(() => {
          console.error("Failed to copy link");
        });
    } else if (urls[platform]) {
      openPopup(urls[platform]);
    }
  };

  return (
    <>
      {!loader && productData ? (
        <div>
          {(shoppingList?.isError || productLimitToast) &&
            !favouriteList?.isError ? (
            <Toast
              message={
                <Box as="div" className="text-[14px]">
                  {productLimitToast && `Maximum limit is 200 for shopping list.`}
                  {shoppingList?.errorMessage?.[0]?.message ??
                    shoppingList?.errorMessage}
                </Box>
              }
              bgColor={"error"}
              position="top"
              onClose={handleClose}
              autoCloseDuration={3000}
              closeButton={
                <Text
                  as="span"
                  className="demo-icon icon-close text-[14px]"
                ></Text>
              }
              className="font-normal flex z-[9999] w-[90%] md:w-[600px] lg:w-auto bg-brandSecondary"
            />
          ) : null}

          {favouriteList?.isError && favouriteList?.errorMessage != "" ? (
            <Toast
              message={
                <Box as="div" className="text-[14px]">
                  {
                    favouriteList?.errorMessage}
                </Box>
              }
              bgColor={"error"}
              position="top"
              onClose={handleClose}
              autoCloseDuration={3000}
              closeButton={
                <Text
                  as="span"
                  className="demo-icon icon-close text-[14px]"
                ></Text>
              }
              className="font-normal flex z-[9999] w-[90%] md:w-[600px] lg:w-auto bg-brandSecondary"
            />
          ) : null}
          <Container className="px-6 2md:px-12 mx-auto xl:px-10 5xl:px-3 !max-w-[1464px] relative">
            <BreadcrumbProvider separator="/">
              <Breadcrumb className="py-4">
                <BreadcrumbList className="flex-wrap [&_li:>span]:underline [&_li:last-child>a]:font-bold [&_li:last-child>a]:no-underline !items-start">
                  <BreadcrumbItem>
                    <BreadcrumbLink href={"/"}>Home</BreadcrumbLink>
                    <BreadcrumbSeparator />
                  </BreadcrumbItem>

                  {breadcrumbPDP &&
                    (
                      Object.keys(breadcrumbPDP).sort((a, b) => {
                        const levelA = parseInt(a.replace("lvl", ""));
                        const levelB = parseInt(b.replace("lvl", ""));
                        return levelA - levelB;
                      }) as Array<keyof HierarchicalCategories>
                    )

                      .filter((key) => breadcrumbPDP[key]?.[0])
                      .slice(0, 2)
                      .map((key, index) => {
                        const fullCategoryValue = breadcrumbPDP[key]?.[0];
                        if (!fullCategoryValue) return null;

                        const displayValue =
                          fullCategoryValue.split(">").pop()?.trim() ??
                          fullCategoryValue;


                        const categoryPath = fullCategoryValue
                          .replace(/\s*>\s*/g, "/")
                          .replace(/\s+/g, "%20");

                        const formattedPath = formatCategoryPartForURL(categoryPath);

                        return (
                          <BreadcrumbItem key={`${key}-${index}`} className="[&>a]:break-all [&>a]:line-clamp-1">
                            <BreadcrumbLink
                              href={`/products/category/${formattedPath}`}
                            >
                              {displayValue}
                            </BreadcrumbLink>
                            <BreadcrumbSeparator />
                          </BreadcrumbItem>
                        );
                      })}

                  <BreadcrumbItem className="[&>a]:break-all [&>a]:line-clamp-1">
                    <Text as="span" className="font-bold">
                      {productData?.name}
                    </Text>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </BreadcrumbProvider>
            {/* Want to Shop Online Toast  */}
            {isVoilaToast && (
              <Toast
                message={
                  <Box as="div" className="block md:flex items-center">
                    <Box as="span" className="pr-4">
                      {productDetail?.items?.[0]?.voilaToastMessage ||
                        "Want to shop online for home delivery?"}
                    </Box>
                    <Link
                      href="https://voila.ca/"
                      target="_blank"
                      onClick={() => {
                        dataLayerVoilaButton({
                          event: "voila_button",
                          click_text: "Head to Voila",
                          click_url: "https://voila.ca/",
                          page_title: document.title,
                        });
                      }}
                      className="text-body px-3 ml-0 md:ml-[18px] mt-[10px] md:mt-0 flex items-center justify-center w-full min-w-[167px] max-w-[167px] text-black bg-[#00D6FF] border-[#00D6FF] hover:bg-[#00D6FF] hover:border-[#00D6FF] focus:bg-[#00D6FF] focus:border-[#00D6FF] rounded-full h-[40px] z-0 relative top-[-2px]"
                    >
                      {productDetail?.items?.[0]?.voilaRedirectionText ||
                        "Head to"}

                      <Text as="span" className="ml-[3px]">
                        <ImageWrapper
                          src="/assets/manageList/voila.svg"
                          width={55}
                          height={17}
                          className="relative top-[-2px]"
                          alt="voila"
                        />
                      </Text>
                    </Link>
                  </Box>
                }
                bgColor="success"
                className="max-w-[432px] md:max-w-[538px] min-w-[280px] xs:min-w-[432px] md:min-w-[538px] fixed !top-[140px] !bg-[#DDFAFF] !text-brandBlack text-[14px] font-normal   
                  [&_button]:relative [&_button]:inline-block [&_button]:ml-5 [&_button]:top-0 [&_button]:text-[20px] [&_button]:text-[#394933]  [&_button]:hover:text-[#000]
                  w-fit py-[14px] pr-12 md:pr-4 md:py-[11px]  mb-5 [&>.icon-close]:absolute md:[&>.icon-close]:relative [&>.icon-close]:right-[17px] [&>.icon-close]:top-[14px] md:[&>.icon-close]:right-0 md:[&>.icon-close]:top-0 [&>.icon-close]:cursor-pointer z-[21]"
                position="top"
                autoCloseDuration={5000}
                onClose={() => console.log("Toast manually closed")}
              />
            )}
          </Container>
          {productData?.allergens?.alcohol && (
            <Box as="div" className="bg-grey300">
              <Container className="px-6 2md:px-12 py-[14px] mx-auto xl:px-10 5xl:px-3 !max-w-[1464px]">
                <Text
                  as="p"
                  className="sm:text-center 2lg:text-base sm:text-body text-sm"
                >
                  {(productDetail?.items?.[0]?.alcoholDisclaimer?.html && parse(productDetail?.items?.[0]?.alcoholDisclaimer?.html)) ||
                    "Note: This product requires age verification upon purchase. Please ensure you meet the legal age requirement in your region."}
                </Text>
              </Container>
            </Box>
          )}
          {/* Will use it later promotions offer bar */}
          {/* {promotionsItemsData?.length > 0 && (
            <Box as="div" className="bg-[#9C42FF80] max-sm:-mb-6">
              <Container className="px-6 2md:px-12 py-[14px] mx-auto xl:px-10 5xl:px-3 !max-w-[1464px]">
                <Text
                  as="p"
                  className="sm:text-base lg:flex items-center w-full max-lg:text-center max-lg:max-w-[738px] lg:max-w-[980px] mx-auto max-sm:text-left text-sm max-sm:pr-3"
                >
                  <strong className="max-sm:font-normal">[FPO]</strong> This product may have an offer! Discover
                  exclusive deals tailored just for you on your Offers page.
                  <Link
                    href={"/offers"}
                    className="sm:text-base text-sm font-bold underline text-black lg:ml-auto ml-10"
                  >
                    View Offers
                  </Link>
                </Text>
              </Container>
            </Box>
          )} */}
          <Container className="px-6 2md:px-12 mx-auto xl:px-10 5xl:px-3 !max-w-[1464px] pb-6">
            <Box as="div" className="productListing" role="contentinfo">
              <Row className="gap-6 lgs:pt-6 lg:pb-6">
                {/* {productDetail?.items?.[0]?.displayProduct &&  */}
                {/* {!isStockIndicator(productDetail?.items?.[0]?._tags, storeID) &&
                  (<StockIndicator
                    className="sm:hidden min-w-[100vw] -ml-[12px]"
                    stockStatus={available && productData?.inStock}
                  //stockHasLowQuantity={true}
                  >
                    <Text
                      as="p"
                      className="text-sm text-brandBlack font-light relative pl-4 sm:hidden"
                    >
                      <Text as="i">
                        {(productDetail?.items?.[0]?.productAvailabilityDisclaimer
                          ?.html && parse(
                            productDetail?.items?.[0]?.productAvailabilityDisclaimer
                              ?.html
                          )) ||
                          "Product availability may vary. See in-store for accurate product availability."}
                      </Text>
                    </Text>
                  </StockIndicator>)} */}

                <Columns className="col-12 col-lg-6 mx-auto lgs:!max-w-[464px] lg:!max-w-[488px] md:!px-0 pb-0">
                  {productData?.images && productData?.images?.length > 0 ? (
                    <EmblaSlider
                      options={{ loop: true, align: "start", dragFree: true }}
                      sendSelectedIndex={handleSelectedIndexChange}
                      onExpandClick={() => setIsOpen(true)}
                      images={GetUniqueOriginalProductImages(
                        productData?.images
                      )}
                      slidesPerView={{ base: 1 }}
                      slidesToScroll={{ base: 1 }}
                      showControls={true}
                      thumbnails={true}
                      className="!max-w-[464px] lg:!max-w-full product-thumbnail-slider [&_.embla__thumbnail]:w-20 [&_.embla__thumbnail]:h-20 relative"
                      thumbnailsClassName="max-sm:!hidden"
                      emblaControlsClassName="sm:!hidden"
                      prevBtnClassName="absolute top-1/2 translate-y-[-50%] left-0 p-0 !w-auto !h-auto !border-0 !border-transparent"
                      nextBtnClassName="absolute top-1/2 translate-y-[-50%] right-0 p-0 !w-auto !h-auto !border-0 !border-transparent"
                      promotionsItemsData={promotionsItemsData}
                      productName={productData?.name}
                    />
                  ) : (
                    <Box as="div" className="space-y-4">
                      <Box
                        as="div"
                        className="w-full h-[432px] md:h-[464px] rounded-md"
                      >
                        <Box
                          as="div"
                          className="flex flex-col items-center justify-center h-full"
                        >
                          <ImageWrapper
                            src={`/grocerry.svg`}
                            className={`object-contain w-full mx-auto`}
                            alt={"Dummy image"}
                            width={400}
                            height={350}
                          />
                        </Box>
                        {/* Render the OfferCardBadge if there are no images */}
                        <Box className="OfferBageCon relative [&>div]:left-0">
                          <OfferCardBadge promotions={promotionsItemsData} />
                        </Box>
                      </Box>
                      <Box as="div" className="hidden md:flex justify-between">
                        <Box
                          as="div"
                          className="w-[120px] h-[120px] border-black border rounded-md"
                        >
                          <Box
                            as="div"
                            className="flex flex-col items-center justify-center h-full text-center"
                          >
                            <Text
                              as="span"
                              className="icon-camera text-grey600 text-2xl"
                            ></Text>
                            <Text
                              as="p"
                              className="text-grey600 text-base mt-2.5"
                            >
                              {productDetail?.items?.[0]?.noImageText ||
                                "Image not available"}
                            </Text>
                          </Box>
                        </Box>
                      </Box>
                    </Box>
                  )}
                  {/* <Box as="div" className="w-full m-auto block mt-4">
                    <ImageWrapper
                      src={"/assets/placeholder-image.jpg"}
                      alt={"Fruits & Vegetables"}
                      width={728}
                      height={90}
                      className="h-[90px] object-cover rounded-md"
                    />
                  </Box> */}
                </Columns>
                <Columns className="flex-1 2md:px-4 px-3 lg:mt-0 mt-6 relative  flex flex-col">
                  {/* <Box as="div" className="w-full m-auto block mb-6">
                    <ImageWrapper
                      src={"/assets/placeholder-image.jpg"}
                      alt={"Fruits & Vegetables"}
                      width={728}
                      height={90}
                      className="h-[90px] object-cover rounded-md"
                    />
                  </Box> */}
                  <Box as="div" className="col-12">
                    {/* To be use later  */}
                    {/* <Toast
                  message="How's this product working for you? Let us know with a quick rating!"
                  bgColor="success"
                  className="absolute !bg-primary100 !text-brandBlack text-[14px] font-normal   
                    [&_button]:relative [&_button]:inline-block [&_button]:ml-5 [&_button]:top-0 [&_button]:text-[20px] [&_button]:text-[#394933]  [&_button]:hover:text-[#000]
                    w-fit py-2  mb-5 !left-0 !transform-none !top-[-60px]"
                  position="top" 
                  autoCloseDuration={2000}
                  onClose={() => console.log("Toast manually closed")}
                  /> */}
                  </Box>
                  {productData?.name && (
                    <Text as="h1" className="sr-only">
                      {productData?.name}
                    </Text>
                  )}
                  {/* {productData?.brand && (
                    <CardTitle className="sm:!order-1 !text-[14px] !leading-[21px] order-2 mb-2">
                      <Link
                        href={`/products/brand/${productData?.brand}`}
                        className="!text-brandBlack font-bold !text-[14px] !leading-[21px] uppercase inline-block w-auto"
                      >
                        {productData?.brand}
                      </Link>
                    </CardTitle>
                  )}
                  {productData?.name && (
                    <Text
                      as="h2"
                      className="font-sans font-extraBold text-2xl inline-block w-full sm:!order-2 order-3 mb-6"
                    >
                      {productData?.name}
                    </Text>
                  )}  */}

                  <Box as="div" className="block md:flex items-start justify-between w-full">
                    <Box as="div" className="w-full relative">
                      <Box as="div" className="flex items-end justify-between w-full mb-2">
                        {productData?.brand && (
                          <CardTitle className="!text-[14px] !leading-[21px]">
                            <Link
                              href={`/products/brand/${productData?.brand}`}
                              className="!text-brandBlack font-bold !text-[14px] !leading-[21px] uppercase inline-block w-full"
                            >
                              {productData?.brand}
                            </Link>
                          </CardTitle>
                        )}
                        <Box as="div" className="min-w-[40px] relative md:absolute right-0 top-0">
                          <DropdownMenu className="">
                            <DropdownTrigger className="!p-0 bg-brandWhite w-10 h-10 rounded-full border border-grey350 [&_span]:relative [&_span]:top-auto [&_span]:right-auto [&_span]:!-translate-y-0 [&_span]:w-10 [&_span]:h-10 [&_span]:text-center bg-transparent text-brandSecondary hover:border-brandSecondary hover:bg-brandSecondary hover:text-brandWhite focus:border-brandSecondary focus:bg-brandSecondary focus:text-brandWhite flex items-center justify-center transition-all duration-200">
                              <Text
                                as="span"
                                className="icon-share text-[22px] flex items-center justify-center left-[1px]"
                              />
                              <Text as="span" className="hidden">
                                Share Icon
                              </Text>
                            </DropdownTrigger>
                            <DropdownContent className="w-[164px] min-w-[164px] absolute right-0 left-auto bottom-auto !text-left p-0 shadow-[0_0_4px_0_rgba(0,0,0,0.25)] !rounded-large bg-brandWhite z-[9]">
                              <ul>
                                <li className="h-[40px]">
                                  <Button
                                    className="py-[9.5px] px-[13.5px] block text-brandSecondary w-full hover:bg-grey300 text-left rounded-none font-bold underline"
                                    aria-label="Email"
                                    variant="icon"
                                    size="none"
                                    onClick={() => handleShare('email')}
                                  >
                                    <Text
                                      as="span"
                                      className="icon-mail text-brandSecondary text-[12.5px]"
                                    />
                                    <Text as="span" className="text-body ml-3">
                                      Email
                                    </Text>
                                  </Button>
                                </li>
                                <li className="border-t border-grey300 h-[40px]">
                                  <Button
                                    className="py-[9.5px] px-[13.5px] block text-brandSecondary w-full hover:bg-grey300 text-left rounded-none font-bold underline"
                                    aria-label="Pinterest"
                                    variant="icon"
                                    size="none"
                                    onClick={() => handleShare('pinterest', `${productData?.images?.[0]}`)}
                                  >
                                    <Text
                                      as="span"
                                      className="icon-pinterest-round text-brandSecondary text-[13.5px]"
                                    />
                                    <Text as="span" className="text-body ml-3">
                                      Pinterest
                                    </Text>
                                  </Button>
                                </li>
                                <li className="border-t border-grey300 h-[40px]">
                                  <Button
                                    className="py-[9.5px] px-[13.5px] block text-brandSecondary w-full hover:bg-grey300 text-left rounded-none font-bold underline"
                                    aria-label="Facebook"
                                    variant="icon"
                                    size="none"
                                    onClick={() => handleShare('facebook')}
                                  >
                                    <Text
                                      as="span"
                                      className="icon-fb-round text-brandSecondary text-[13.5px]"
                                    />
                                    <Text as="span" className="text-body ml-3">
                                      Facebook
                                    </Text>
                                  </Button>
                                </li>
                                <li className="border-t border-grey300 h-[40px]">
                                  <Button
                                    className="py-[9.5px] px-[13.5px] block text-brandSecondary w-full hover:bg-grey300 text-left rounded-none font-bold underline"
                                    aria-label="Twitter"
                                    variant="icon"
                                    size="none"
                                    onClick={() => handleShare('twitter')}
                                  >
                                    <Text
                                      as="span"
                                      className="icon-x text-brandSecondary text-[12.5px]"
                                    />
                                    <Text as="span" className="text-body ml-3">
                                      Twitter
                                    </Text>
                                  </Button>
                                </li>
                                {/* <li className="border-t border-grey300 h-[40px]">
                                  <Button
                                    className="py-[9.5px] px-[13.5px] block text-brandSecondary w-full hover:bg-grey300 text-left rounded-none font-bold underline"
                                    aria-label="Instagram"
                                    variant="icon"
                                    size="none"
                                    onClick={() => handleShare('instagram')}
                                  >
                                    <Text
                                      as="span"
                                      className="icon-instagram text-brandSecondary text-[13.5px]"
                                    />
                                    <Text as="span" className="text-body ml-3">
                                      Instagram
                                    </Text>
                                  </Button>
                                </li> */}
                                <li className="border-t border-grey300 h-[40px]">
                                  <Button
                                    className="py-[9.5px] px-[13.5px] block text-brandSecondary w-full hover:bg-grey300 text-left rounded-none font-bold underline"
                                    aria-label="Whatsapp"
                                    variant="icon"
                                    size="none"
                                    onClick={() => handleShare('whatsapp')}
                                  >
                                    <Text
                                      as="span"
                                      className="icon-whatsapp text-brandSecondary text-[13.5px]"
                                    />
                                    <Text as="span" className="text-body ml-3">
                                      Whatsapp
                                    </Text>
                                  </Button>
                                </li>
                                <li className="border-t border-grey300 h-[40px]">
                                  <Button
                                    className="py-[9.5px] px-[13.5px] block text-brandSecondary w-full hover:bg-grey300 text-left rounded-none font-bold underline"
                                    aria-label="Copy"
                                    variant="icon"
                                    size="none"
                                    onClick={() => handleShare('copy')}
                                  >
                                    <Text
                                      as="span"
                                      className="icon-copy text-brandSecondary text-[12.5px]"
                                    />
                                    <Text as="span" className="text-body ml-3">
                                      Copy link
                                    </Text>
                                  </Button>
                                </li>
                              </ul>
                            </DropdownContent>
                          </DropdownMenu>
                          {/* <Button
                            className="w-10 h-10 bg-brandWhite border border-solid border-grey350 rounded-full ml-[10px]"
                            aria-label="Hidden password"
                            variant="icon"
                            size="none"
                          >
                            <Text
                              as="span"
                              className="icon-hide-pass text-brandSecondary text-[22px] flex items-center justify-center"
                            />
                            <Text as="span" className="hidden">
                              Hidden password Icon
                            </Text>
                          </Button> */}
                        </Box>
                      </Box>
                      <Text
                        as="h2"
                        className="!text-brandBlack !font-sans font-extrabold text-xl md:text-2xl inline-block w-full mb-4 md:mb-6 pr-0 md:pr-10"
                      >
                        {productData?.name}
                      </Text>
                    </Box>
                  </Box>

                  <Box
                    as="div"
                    className="flex flex-wrap gap-2 mb-4 md:mb-6 empty:mb-0"
                  >
                    {productData?.allergens &&
                      Object.entries(productData.allergens)
                        .filter(([_, value]) => value)
                        .map(([key]) => {
                          const allergenKey = key as AllergenKey;
                          return (
                            <Tag
                              variant="secondary"
                              className="h-[29px] !rounded-[4px] leading-[21px] font-normal !px-2 !py-1 !bg-[rgba(122,122,122,0.12)] backdrop-blur-[5px] !cursor-text"
                              key={key}
                              tabIndex={-1}
                              aria-disabled="true"
                            >
                              {PRODUCT_ALLERGENS_MAPPING[allergenKey]}
                            </Tag>
                          );
                        })}
                  </Box>

                  <Box as="div" className="flex flex-col">
                    <Box as="div" className="font-sans font-extrabold text-xl">
                      <Text as="p" className="flex gap-1 items-center">
                        {promotionsItemsData &&
                          promotionsItemsData?.length > 0 ? (
                          <>
                            {checkOfferIdentifier(promotionsItemsData?.[0]?.offerIdentifier) &&
                              promotionsItemsData?.[0]?.salePrice <
                              promotionsItemsData?.[0]?.price && (
                                <Text
                                  as="span"
                                  className="text-red200 font-extrabold"
                                >
                                  $
                                  {promotionsItemsData?.[0]?.salePrice?.toFixed(
                                    2
                                  )}
                                </Text>
                              )}

                            {/* {promotionsItemsData?.[0]?.offerIdentifier ===
                              "No Min Condition" && (
                              <>
                                {promotionsItemsData?.[0]?.rewardDescription ==
                                  "AMT OFF" &&
                                  promotionsItemsData?.[0]?.salePrice <
                                    promotionsItemsData?.[0]?.price && (
                                    <>
                                      <Text
                                        as="span"
                                        className="bg-yellow150 text-brandBlack inline-flex xs:text-body text-sm px-[5px] rounded-tl-[5px] rounded-br-[5px] h-[24px] max-h-[24px] items-center font-bold"
                                      >
                                        SAVE
                                      </Text>
                                      <Text
                                        as="span"
                                        className="inline-flex font-bold text-base"
                                      >
                                        {promotionsItemsData?.[0]
                                          ?.rewardValue && (
                                          <SplitAmount
                                            amount={(
                                              promotionsItemsData?.[0]?.rewardValue?.split(
                                                "."
                                              )[0] / 100
                                            )?.toString()}
                                          />
                                        )}
                                      </Text>
                                    </>
                                  )}
                                {promotionsItemsData?.[0]?.rewardDescription ==
                                  "% OFF" &&
                                  promotionsItemsData?.[0]?.salePrice <
                                    promotionsItemsData?.[0]?.price && (
                                    <>
                                      <Text
                                        as="span"
                                        className="bg-yellow150 text-brandBlack inline-flex xs:text-body text-sm px-[5px] rounded-tl-[5px] rounded-br-[5px] h-[24px] max-h-[24px] items-center font-bold"
                                      >
                                        SAVE
                                      </Text>
                                      <Text
                                        as="span"
                                        className="inline-flex font-bold xs:text-body text-sm"
                                      >
                                        {promotionsItemsData?.[0]
                                          ?.rewardValue && (
                                          <Text
                                            as="span"
                                            className="pt-[0px] mb-[-6px] inline-flex font-bold text-base"
                                          >
                                            {
                                              promotionsItemsData?.[0]?.rewardValue
                                                ?.toString()
                                                ?.split(".")[0]
                                            }
                                            %
                                          </Text>
                                        )}
                                      </Text>
                                    </>
                                  )}
                                {promotionsItemsData?.[0]?.rewardDescription ==
                                  "PRICE" &&
                                  promotionsItemsData?.[0]?.salePrice <
                                    promotionsItemsData?.[0]?.price && (
                                    <>
                                      <Text
                                        as="span"
                                        className="bg-yellow150 text-brandBlack inline-flex xs:text-body text-sm px-[5px] rounded-tl-[5px] rounded-br-[5px] h-[24px] max-h-[24px] items-center font-bold"
                                      >
                                        {productDetail?.items?.[0]?.saveText ||
                                          "SAVE"}
                                      </Text>
                                      <Text
                                        as="span"
                                        className="inline-flex font-extrabold xs:text-body text-xl"
                                      >
                                        $
                                        {(
                                          promotionsItemsData?.[0]?.price -
                                          promotionsItemsData?.[0]?.salePrice
                                        ).toFixed(2)}
                                      </Text>
                                    </>
                                  )}
                              </>
                            )}  */}
                            <Text
                              as="span"
                              className={`font-extrabold text-xl ${(checkOfferIdentifier(promotionsItemsData?.[0]?.offerIdentifier)) &&
                                promotionsItemsData?.[0]?.salePrice <
                                promotionsItemsData?.[0]?.price
                                ? "line-through"
                                : ""
                                }`}
                            >
                              ${promotionsItemsData?.[0]?.price?.toFixed(2)}
                              {productData?.uom === "KG" ? "/kg" : ""}
                            </Text>
                            {(checkOfferIdentifier(promotionsItemsData?.[0]?.offerIdentifier)) && (
                              <>
                                {promotionsItemsData?.[0]?.rewardType == 1 &&
                                  promotionsItemsData?.[0]?.salePrice <
                                  promotionsItemsData?.[0]?.price && (
                                    <>
                                      <Text
                                        as="span"
                                        className="bg-yellow150 text-brandBlack inline-flex xs:text-body text-sm px-[5px] rounded-tl-[5px] rounded-br-[5px] h-[24px] max-h-[24px] items-center font-bold"
                                      >
                                        SAVE
                                      </Text>
                                      <Text
                                        as="span"
                                        className="inline-flex font-bold text-base"
                                      >
                                        {promotionsItemsData?.[0]
                                          ?.rewardValue && (
                                            <SplitAmount
                                              amount={(
                                                promotionsItemsData?.[0]?.rewardValue?.split(
                                                  "."
                                                )[0] / 100
                                              )?.toString()}
                                            />
                                          )}
                                      </Text>
                                    </>
                                  )}
                                {promotionsItemsData?.[0]?.rewardType == 2 &&
                                  promotionsItemsData?.[0]?.salePrice <
                                  promotionsItemsData?.[0]?.price && (
                                    <>
                                      <Text
                                        as="span"
                                        className="bg-yellow150 text-brandBlack inline-flex xs:text-body text-sm px-[5px] rounded-tl-[5px] rounded-br-[5px] h-[24px] max-h-[24px] items-center font-bold"
                                      >
                                        SAVE
                                      </Text>
                                      <Text
                                        as="span"
                                        className="inline-flex font-bold text-body"
                                      >
                                        {promotionsItemsData?.[0]
                                          ?.rewardValue && (
                                            <Text
                                              as="span"
                                              className="inline-flex font-bold xs:text-body text-sm"
                                            >
                                              {
                                                promotionsItemsData?.[0]?.rewardValue
                                                  ?.toString()
                                                  ?.split(".")[0]
                                              }
                                              %
                                            </Text>
                                          )}
                                      </Text>
                                    </>
                                  )}
                                {/* {promotionsItemsData?.[0]?.rewardType == 3 &&
                                promotionsItemsData?.[0]?.salePrice <
                                  promotionsItemsData?.[0]?.price && (
                                  <>
                                    <Text
                                      as="span"
                                      className="bg-yellow150 text-brandBlack inline-flex xs:text-body text-sm px-[5px] rounded-tl-[5px] rounded-br-[5px] h-[24px] max-h-[24px] items-center font-bold"
                                    >
                                    {item?.uom !== "KG" ?  "SAVE" : ""}

                                    </Text>
                                    <Text
                                      as="span"
                                      className="inline-flex font-extrabold xs:text-body text-xl"
                                    >
                                      $
                                      {(
                                        promotionsItemsData?.[0]?.price -
                                        promotionsItemsData?.[0]?.salePrice
                                      ).toFixed(2)}
                                       {productData?.uom === "KG"
                                        ? "/kg"
                                        : ""}
                                    </Text>
                                  </>
                                )} */}
                              </>
                            )}
                          </>
                        ) : (
                          productData?.price && (
                            <Text as="span" className="font-extrabold text-xl">
                              ${productData.price.toFixed(2)}
                              {productData?.uom === "KG" ? "/kg" : ""}
                            </Text>
                          )
                        )}
                      </Text>
                    </Box>
                    {searchDropdown?.dropdown?.showWeight &&
                      productData?.weight && (
                        <Box as="div" className="mt-1">
                          <Text as="p" className="text-sm text-brandBlack">
                            {productData.weight}
                          </Text>
                        </Box>
                      )}
                  </Box>

                  {promotionsItemsData?.[0]?.offerIdentifier !==
                    "No Min Condition" &&
                    promotionsItemsData?.[0]?.offerIdentifier !==
                    "No Min Condition with Multi Promo" &&
                    promotionsItemsData?.[0]?.offerIdentifier !==
                    "Multi Reward" &&
                    promotionsItemsData?.[0]?.offerIdentifier !==
                    "multi promo type 1" &&
                    promotionsItemsData?.[0]?.offerIdentifier !==
                    "Multi promo only VKAO" &&
                    promotionsItemsData?.[0]?.offerIdentifier !==
                    "3 Promotions" &&
                    promotionsItemsData?.[0]?.promotionDescription && (
                      <Box
                        as="div"
                        className="flex items-center gap-[6px] text-body mt-1 max-w-[500px]"
                      >
                        {promotionsItemsData?.[0]?.memberType?.includes("Y") ||
                          (promotionsItemsData?.[0]?.offerIdentifier ==
                            "multi promo type 2" &&
                            promotionsItemsData?.[0]?.memberType?.includes("N")) ? (
                          <ImageWrapper
                            src="/home/scene-plus.svg"
                            width={16}
                            height={16}
                            alt="scene plus image"
                            className="relative top-[2px]"
                          />
                        ) : (
                          promotionsItemsData?.[0]?.promotionDescription && (
                            <span className="w-2 h-2 rounded-full bg-red-500 min-w-2 min-h-2"></span>
                          )
                        )}
                          <Text
                            as="p"
                            className={`card-title text-[14px] z-[8] ${isOpen ? "font-bold text-brandSecondary underline [&>strong]:font-bold" : ""}`}
                          >
                          {promotionsItemsData?.[0]?.isGroupOfferReward &&
                            !isOpen ? (
                            <>
                              <button
                                onClick={async () => {
                                  if (promotionsItemsData?.[0]?.isGroupOfferReward) {
                                    const data = await fetchPromotions(
                                      promotionsItemsData?.[0]?.promotionNumber
                                    );
                                    setProductPromotions(data);
                                    setIsPanelOpen(true);
                                  }
                                }}
                                className="!pb-0 !px-0  !pt-1 text-left gap-[2px] font-normal text-body !rounded-none underline text-brandBlack"
                              >
                                {promotionsItemsData?.[0]?.promotionDescription}
                              </button>
                            </>
                          ) :
                            promotionsItemsData?.[0]?.promotionDescription
                          }
                        </Text>

                        {/* <Text as="span" className="text-red400">
                          {promotionsItemsData?.[0]?.promotionFullDesc}
                        </Text> */}
                      </Box>
                    )}

                  <Box
                    as="div"
                    className="flex justify-between md:justify-normal gap-2 max-4xs:gap-1 w-full my-4 md:my-6"
                  >
                    <Box
                      as="div"
                      className="flex gap-2 max-4xs:gap-1 w-[calc(100%-40px)] md:w-auto"
                    >
                      <AnimatedQuantityButton
                        // shopPopUp={
                        //   managementListData?.itemsList?.length == 0 ||
                        //   (managementListData?.itemsList?.length == 1 &&
                        //     favouriteList?.listName == "Favourites")
                        // }
                        isFullView={true}
                        maxQuantity={99}
                        productQuantity={quantity}
                        className={`min-w-full md:!min-w-[220px] md:[&>div]:!min-w-[220px]  md:[&>div]:justify-between [&>div]:!w-full md:[&>div]:!w-auto [&>div]:px-[10px] 2xs:[&>div]:px-4
                              max-md:[&>div]:!w-full max-md:[&>div]:justify-between ${productData?.inStock ? "" : "[&>div]:!text-grey550 [&>div]:!bg-grey300 [&>div]:!border-grey300 [&>div]:!pointer-events-none !cursor-not-allowed !pointer-events-auto"}`}
                        addListBtn={quantity > 0 ? false : true}
                        clickCallbackHandler={(newQuantity) => {
                          console.log("newQuantity--", newQuantity)
                          checkLimitForToast(false);
                          if (newQuantity > quantity) {
                            setdecrementDisable(true);
                          } else {
                            setincrementDisable(true);
                          }
                          addToCart(newQuantity == 0 ? -1 : newQuantity);
                        }}
                        isIncrementDisabled={incrementDisable}
                        isDecrementDisabled={decrementDisable}
                        disabled={available && productData?.inStock ? false : true}
                      />
                    </Box>
                    <FavoriteButton
                      unFavourite={isItemUnFavourite}
                      isUserLoggedOut={!userLoggedIn}
                      onFavoriteToggle={() => {
                        if (!userLoggedIn) {
                          handleLoginModal();
                          return;
                        }
                        handleFavouriteList(
                          isFavourite ? !isFavourite : !isItemFavourite
                        );
                      }}
                      itemDetail={productData}
                      disabled={!available}
                      favouriteStatus={isFavourite}
                      className="min-w-[40px]"
                    />
                  </Box>
                  <Box as="div" className="flex items-center">
                    <PromotionsHeader
                      productData={promotionsItemsData}
                      CardArticalId={productData?.articleNumber}
                      className="mr-2"
                      expClassName="mr-2"
                    />
                    {/* <Box as="div" className="font-sans font-extrabold text-xl">
                     
                      {promotionsItemsData?.[0]?.salePrice && (
                        <Text
                          as="span"
                          className="text-red200 font-extrabold mr-1"
                        >
                          ${promotionsItemsData[0].salePrice.toFixed(2)}
                        </Text>
                      )}
                      <Text
                        as="span"
                        className={`${promotionsItemsData?.[0]?.salePrice ? "line-through" : ""}`}
                      >
                        ${productData?.price?.toFixed(2)}
                      </Text>
                    </Box> */}
                  </Box>
                  {/* {productDetail?.items?.[0]?.displayProduct && ( */}
                  {!isStockIndicator(productDetail?.items?.[0]?._tags, storeID) && (
                  <Box
                    as="div"
                    className={`flex flex-wrap mb-0 ${promotionsItemsData?.length > 0 ? "mt-4 md:mt-6" : ""}  `}
                  >
                    <>
                      <StockIndicator
                        className="w-full flex"
                        stockStatus={available && productData?.inStock}
                      //stockHasLowQuantity={true}
                      />
                      <Text
                        as="p"
                        className="text-sm text-brandBlack font-light relative pl-6 flex"
                      >
                        <Text as="i">
                          {productDetail?.items?.[0]
                            ?.productAvailabilityDisclaimer?.html && parse(
                              productDetail?.items?.[0]
                                ?.productAvailabilityDisclaimer?.html
                            ) ||
                            "Product availability may vary. See in-store for accurate product availability."}
                        </Text>
                      </Text>
                    </>
                  </Box>
                  )}
                  {/* )} */}


                  <Accordion
                    className="flex flex-col gap-4 mt-4 md:mt-6"
                    defaultActiveKey="item-3"
                    multiplePanelOpen={true}
                  >
                    <AccordionItem
                      id="description"
                      className='[&[data-open="true"]]:border-b-0'
                    >
                      <AccordionHeader
                        id="description"
                        className="font-extraBold text-xl font-sans !px-0 !pt-0 !pb-2 [&_.icon-down-arrow]:text-brandSecondary [&_span]:leading-[30px]"
                      >
                        {productDetail?.items?.[0]?.accordionTitles?.[0] ||
                          "Product description"}
                      </AccordionHeader>
                      <AccordionPanel
                        id="description"
                        className="[&>div]:p-0 [&>div]:flex [&>div]:flex-col [&>div]:gap-2  
                    [&>div]:border-t [&>div]:border-[#C9C9C9] text-[14px]"
                      >
                        {productData?.description?.length > 0 ? (
                          <Text className="text-[14px] pt-3 font-bold">
                            {productDetail?.items?.[0]
                              ?.productDescriptionText || "Description"}
                          </Text>
                        ) : (
                          <Text className="text-[14px] pt-3 font-bold">
                            No Description Available
                          </Text>
                        )}
                        <Text className="text-[14px] flex font-normal">
                          {productData?.description}
                        </Text>
                      </AccordionPanel>
                    </AccordionItem>

                    {productData?.nutritionalInformation?.ingredients &&
                      productData?.nutritionalInformation?.ingredients[0]
                        .length > 0 && (
                        <AccordionItem
                          id="ingredients"
                          className='[&[data-open="true"]]:border-b-0'
                        >
                          <AccordionHeader
                            id="ingredients"
                            className="font-extraBold text-xl font-sans !px-0 !pt-0 !pb-2 [&_.icon-down-arrow]:text-brandSecondary [&_span]:leading-[30px]"
                          >
                            {productDetail?.items?.[0]?.accordionTitles?.[1] ||
                              "Ingredients"}
                          </AccordionHeader>
                          <AccordionPanel
                            id="ingredients"
                            className="[&>div]:p-0 [&>div]:flex [&>div]:flex-col [&>div]:gap-2
                    [&>div]:border-t [&>div]:border-[#C9C9C9]"
                          >
                            <Text className="text-[14px] flex pt-3 font-normal whitespace-normal break-words break-all">
                              {productData?.nutritionalInformation?.ingredients?.join(
                                ", "
                              ) ?? "N/A"}
                            </Text>

                            {/* {productData?.nutritionalInformation?.ingredients ? (
                      <div className="pt-3 space-y-1">
                        {productData?.nutritionalInformation?.ingredients[0]
                          .split(",")
                          .map((ingredient: string, index: number) => (
                            <p key={index} className="text-[14px] font-normal break-words">
                              {ingredient.trim().charAt(0).toUpperCase() + ingredient.trim().slice(1).toLowerCase()}
                            </p>
                          ))}
                      </div>
                    ) : (
                      <p className="text-[14px] pt-3 font-normal">N/A</p>
                    )} */}
                          </AccordionPanel>
                        </AccordionItem>
                      )}

                    <AccordionItem
                      id="nutrition"
                      className='[&[data-open="true"]]:border-b-0'
                    >
                      <AccordionHeader
                        id="nutrition"
                        className="font-extraBold text-xl font-sans !px-0 !pt-0 !pb-2 [&_.icon-down-arrow]:text-brandSecondary [&_span]:leading-[30px]"
                      >
                        {productDetail?.items?.[0]?.accordionTitles?.[2] ||
                          "Nutrition"}
                      </AccordionHeader>
                      <AccordionPanel
                        id="nutrition"
                        className="[&>div]:p-0 [&>div]:flex [&>div]:flex-col [&>div]:gap-2
                    [&>div]:border-t [&>div]:border-[#C9C9C9]"
                      >
                        <Box as="div" className="w-full">
                          <table
                            role="table"
                            className="table-auto w-full border-collapse"
                          >
                            <thead className="hidden">
                              <tr role="row">
                                <th className="hidden"> </th>
                              </tr>
                            </thead>
                            <tbody>
                              <tr
                                role="row"
                                className="border-b border-[#D9D9D9]"
                              >
                                <td className="py-4 align-top" valign="top">
                                  <table
                                    role="table"
                                    className="w-full text-left"
                                  >
                                    <thead className="hidden">
                                      <tr role="row">
                                        <th className="hidden"> </th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      <tr role="row">
                                        <td
                                          className="text-dark-600 font-normal text-[14px]"
                                          colSpan={2}
                                          valign="top"
                                        >
                                          {productDetail?.items?.[0]
                                            ?.nutritionServingsPerContainer ||
                                            "servings per container"}
                                        </td>
                                      </tr>
                                      <tr role="row" className="mt-4">
                                        <td
                                          className="font-semibold text-[14px] text-brandBlack"
                                          valign="top"
                                        >
                                          {productDetail?.items?.[0]
                                            ?.nutritionServingSize ||
                                            "Serving Size"}
                                        </td>
                                        <td
                                          className="font-bold text-[14px] text-brandBlack text-right"
                                          valign="top"
                                        >
                                          {getNutrition("servingSize")}
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </td>
                              </tr>
                              <tr className="border-b border-[#D9D9D9]">
                                <td className="py-4 align-top" valign="top">
                                  <table
                                    role="table"
                                    className="w-full text-left"
                                  >
                                    <thead className="hidden">
                                      <tr role="row">
                                        <th className="hidden"> </th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      <tr role="row">
                                        <td
                                          className="text-brandBlack font-bold text-sm"
                                          colSpan={2}
                                          valign="top"
                                        >
                                          {productDetail?.items?.[0]
                                            ?.nutritionAmountPerServing ||
                                            "Amount per serving"}
                                        </td>
                                      </tr>
                                      <tr role="row" className="mt-4">
                                        <td
                                          className="font-bold text-brandBlack text-[14px]"
                                          valign="top"
                                        >
                                          {productDetail?.items?.[0]
                                            ?.nutritionCalories || "Calories"}
                                        </td>
                                        <td
                                          className="font-bold text-brandBlack text-[14px] text-right"
                                          valign="top"
                                        >
                                          {getNutrition(
                                            "caloriesRoundedOffValue"
                                          )}
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </td>
                              </tr>
                              <tr className="border-b border-[#D9D9D9]">
                                <td
                                  className="pt-2 pb-4 align-top"
                                  valign="top"
                                >
                                  <table
                                    role="table"
                                    className="w-full text-left text-brandBlack valign-top"
                                  >
                                    <thead>
                                      <tr role="row">
                                        <th className="font-medium text-dark-600"></th>
                                        <th className="font-bold text-dark-600 text-right">
                                          {productDetail?.items?.[0]
                                            ?.nutritionDailyValue ||
                                            "% Daily Value* "}
                                        </th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      <tr role="row">
                                        <td className="text-base" valign="top">
                                          <dl>
                                            <dd className="text-[14px] text-brandBlack">
                                              <strong>
                                                {productDetail?.items?.[0]
                                                  ?.nutritionTotalFat ||
                                                  "Total Fat"}
                                              </strong>
                                              <Box as="span" className="ml-2">
                                                {getNutrition(
                                                  "saturatedAndTransFatRoundedOffValue"
                                                )}
                                                {getNutrition(
                                                  "fatRoundedOffValue"
                                                ) == ""
                                                  ? "\u00A0"
                                                  : "g"}
                                              </Box>
                                            </dd>
                                          </dl>
                                          <dl className="pl-4">
                                            <dt className="text-[14px] text-brandBlack">
                                              {productDetail?.items?.[0]
                                                ?.nutritionSaturatedFat ||
                                                "Saturated Fat"}
                                              <Box as="span" className="ml-4">
                                                {getNutrition(
                                                  "saturatedFatRoundedOffValue"
                                                )}
                                                {getNutrition(
                                                  "saturatedFatRoundedOffValue"
                                                ) == ""
                                                  ? "\u00A0"
                                                  : "g"}
                                              </Box>
                                            </dt>
                                          </dl>
                                          <dl className="pl-4">
                                            <dt className="text-[14px] text-brandBlack">
                                              <i>
                                                {productDetail?.items?.[0]
                                                  ?.nutritionTransFat ||
                                                  "Trans Fat"}
                                              </i>
                                              <Box as="span" className="ml-4">
                                                {getNutrition(
                                                  "transFatRoundedOffValue"
                                                )}
                                                {getNutrition(
                                                  "transFatRoundedOffValue"
                                                ) == ""
                                                  ? "\u00A0"
                                                  : "g"}
                                              </Box>
                                            </dt>
                                          </dl>
                                          <dl className="pl-4">
                                            <dt className="text-[14px] text-brandBlack">
                                              <i>
                                                {productDetail?.items?.[0]
                                                  ?.nutritionOmega3 || "Omega3"}
                                              </i>
                                              <Box as="span" className="ml-4">
                                                {getNutrition(
                                                  "omega3PublishNutritional"
                                                )}
                                                {getNutrition(
                                                  "omega3PublishNutritional"
                                                ) == ""
                                                  ? "\u00A0"
                                                  : "g"}
                                              </Box>
                                            </dt>
                                          </dl>
                                          <dl className="pl-4">
                                            <dt className="text-[14px] text-brandBlack">
                                              <i>
                                                {productDetail?.items?.[0]
                                                  ?.nutritionOmega6 || "Omega6"}
                                              </i>
                                              <Box as="span" className="ml-4">
                                                {getNutrition(
                                                  "omega6PublishNutritional"
                                                )}
                                                {getNutrition(
                                                  "omega6PublishNutritional"
                                                ) == ""
                                                  ? "\u00A0"
                                                  : "g"}
                                              </Box>
                                            </dt>
                                          </dl>
                                        </td>
                                        <td
                                          className="text-right text-base"
                                          valign="top"
                                        >
                                          <dl>
                                            <dd className="text-[14px] text-brandBlack">
                                              <strong>
                                                {getNutrition(
                                                  "saturatedAndTransFatValuePercentage"
                                                )}
                                                {getNutrition(
                                                  "saturatedAndTransFatValuePercentage"
                                                ) == ""
                                                  ? "\u00A0"
                                                  : "%"}
                                              </strong>
                                            </dd>
                                          </dl>
                                          <dl>
                                            <dd className="text-[14px] text-brandBlack">
                                              <strong>
                                                {getNutrition(
                                                  "saturatedFatValuePercentage"
                                                )}
                                                {getNutrition(
                                                  "saturatedFatValuePercentage"
                                                ) == ""
                                                  ? "\u00A0"
                                                  : "%"}
                                              </strong>
                                            </dd>
                                          </dl>
                                          <dl>
                                            <dd className="text-[14px] text-brandBlack">
                                              <strong>&nbsp;</strong>
                                            </dd>
                                            <dd className="text-[14px] text-brandBlack">
                                              <strong>&nbsp;</strong>
                                            </dd>
                                            <dd className="text-[14px] text-brandBlack">
                                              <strong>&nbsp;</strong>
                                            </dd>
                                          </dl>
                                        </td>
                                      </tr>
                                      <tr>
                                        <td className="text-base" valign="top">
                                          <strong>
                                            {productDetail?.items?.[0]
                                              ?.nutritionCholesterol ||
                                              "Cholesterol"}
                                          </strong>
                                          <Box as="span" className="ml-2">
                                            {getNutrition(
                                              "cholesterolRoundedOffValue"
                                            )}
                                            {getNutrition(
                                              "cholesterolRoundedOffValue"
                                            ) == ""
                                              ? "\u00A0"
                                              : "g"}
                                          </Box>
                                        </td>
                                        <td
                                          className="text-right text-base"
                                          valign="top"
                                        >
                                          <strong>
                                            {getNutrition(
                                              "cholesterolValuePercentage"
                                            )}
                                            {getNutrition(
                                              "cholesterolValuePercentage"
                                            ) == ""
                                              ? "\u00A0"
                                              : "%"}
                                          </strong>
                                        </td>
                                      </tr>
                                      <tr>
                                        <td className="text-base" valign="top">
                                          <strong>
                                            {productDetail?.items?.[0]
                                              ?.nutritionSodium || "Sodium"}
                                          </strong>
                                          <Box as="span" className="ml-2">
                                            {getNutrition(
                                              "sodiumRoundedOffValue"
                                            )}
                                            {getNutrition(
                                              "sodiumRoundedOffValue"
                                            ) == ""
                                              ? "\u00A0"
                                              : "g"}
                                          </Box>
                                        </td>
                                        <td
                                          className="text-right text-base"
                                          valign="top"
                                        >
                                          <strong>
                                            {getNutrition(
                                              "sodiumValuePercentage"
                                            )}
                                            {getNutrition(
                                              "sodiumValuePercentage"
                                            ) == ""
                                              ? "\u00A0"
                                              : "%"}
                                          </strong>
                                        </td>
                                      </tr>
                                      <tr>
                                        <td className="text-base" valign="top">
                                          <dl className="text-[14px]">
                                            <dt className="text-brandBlack">
                                              <strong>
                                                {productDetail?.items?.[0]
                                                  ?.nutritionTotalCarbohydrate ||
                                                  "Total Carbohydrate"}
                                              </strong>
                                              <Box as="span" className="ml-2">
                                                {getNutrition(
                                                  "carbohydratesRoundedOffValue"
                                                )}
                                                {getNutrition(
                                                  "carbohydratesRoundedOffValue"
                                                ) == ""
                                                  ? "\u00A0"
                                                  : "g"}
                                              </Box>
                                            </dt>
                                          </dl>
                                          <dl className="pl-4 text-[14px]">
                                            <dt className="text-brandBlack">
                                              {productDetail?.items?.[0]
                                                ?.nutritionDietaryFiber ||
                                                "Dietary Fiber"}
                                              <Box as="span" className="ml-4">
                                                {getNutrition(
                                                  "fibreRoundedOffValue"
                                                )}
                                                {getNutrition(
                                                  "fibreRoundedOffValue"
                                                ) == ""
                                                  ? "\u00A0"
                                                  : "g"}
                                              </Box>
                                            </dt>
                                          </dl>
                                          <dl className="pl-4 text-[14px]">
                                            <dt className="text-brandBlack">
                                              {productDetail?.items?.[0]
                                                ?.nutritionTotalSugars ||
                                                "Total Sugars"}
                                              <Box as="span" className="ml-4">
                                                {getNutrition(
                                                  "sugarRoundedOffValue"
                                                )}
                                                {getNutrition(
                                                  "sugarRoundedOffValue"
                                                ) == ""
                                                  ? "\u00A0"
                                                  : "g"}
                                              </Box>
                                            </dt>
                                          </dl>
                                        </td>
                                        <td
                                          className="text-righ text-brandBlack text-right"
                                          valign="top"
                                        >
                                          <dl className="text-[14px]">
                                            <dt className="text-brandBlack">
                                              <strong>
                                                {getNutrition(
                                                  "carbohydratesValuePercentage"
                                                )}
                                                {getNutrition(
                                                  "carbohydratesValuePercentage"
                                                ) == ""
                                                  ? "\u00A0"
                                                  : "%"}
                                              </strong>
                                            </dt>
                                          </dl>
                                          <dl>
                                            <dd className="text-[14px] text-brandBlack">
                                              <strong>
                                                {getNutrition(
                                                  "fibreValuePercentage"
                                                )}
                                                {getNutrition(
                                                  "fibreValuePercentage"
                                                ) == ""
                                                  ? "\u00A0"
                                                  : "%"}
                                              </strong>
                                            </dd>
                                          </dl>
                                          <dl>
                                            <dd className="text-[14px] text-brandBlack">
                                              <strong>
                                                {getNutrition(
                                                  "sugarValuePercentage"
                                                )}
                                                {getNutrition(
                                                  "sugarValuePercentage"
                                                ) == ""
                                                  ? "\u00A0"
                                                  : "%"}
                                              </strong>
                                            </dd>
                                          </dl>
                                        </td>
                                      </tr>
                                      <tr>
                                        <td valign="top">
                                          <strong>
                                            {productDetail?.items?.[0]
                                              ?.nutritionProtein || "Protein"}
                                          </strong>
                                          <Box as="span" className="ml-2">
                                            {getNutrition(
                                              "proteinRoundedOffValue"
                                            )}
                                            {getNutrition(
                                              "proteinRoundedOffValue"
                                            ) == ""
                                              ? "\u00A0"
                                              : "g"}
                                          </Box>
                                        </td>
                                        <td className="text-right" valign="top">
                                          <strong>
                                            {getNutrition(
                                              "proteinValuePercentage"
                                            )}
                                            {getNutrition(
                                              "proteinValuePercentage"
                                            ) == ""
                                              ? "\u00A0"
                                              : "%"}
                                          </strong>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </td>
                              </tr>
                              <tr className="border-b border-[#D9D9D9]">
                                <td className="py-4 align-top" valign="top">
                                  <table
                                    role="table"
                                    className="w-full text-left"
                                  >
                                    <thead>
                                      <tr role="row">
                                        <th className="hidden"> </th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      <tr role="row">
                                        <td
                                          className="text-brandBlack text-[14px]"
                                          valign="top"
                                        >
                                          {productDetail?.items?.[0]
                                            ?.nutritionCalcium || "Calcium"}
                                          <Box as="span" className="ml-4">
                                            {getNutrition(
                                              "calciumRoundedOffValue"
                                            )}
                                            {getNutrition(
                                              "calciumRoundedOffValue"
                                            ) == ""
                                              ? "\u00A0"
                                              : "mg"}
                                          </Box>
                                        </td>
                                        <td
                                          className="text-dark-600 text-right"
                                          valign="top"
                                        >
                                          <strong>
                                            {getNutrition(
                                              "calciumValuePercentage"
                                            )}
                                            {getNutrition(
                                              "calciumValuePercentage"
                                            ) == ""
                                              ? "\u00A0"
                                              : "%"}
                                          </strong>
                                        </td>
                                      </tr>
                                      <tr role="row">
                                        <td
                                          className="text-brandBlack text-[14px]"
                                          valign="top"
                                        >
                                          {productDetail?.items?.[0]
                                            ?.nutritionIron || "Iron"}
                                          <Box as="span" className="ml-4">
                                            {getNutrition(
                                              "ironRoundedOffValue"
                                            )}
                                            {getNutrition(
                                              "ironRoundedOffValue"
                                            ) == ""
                                              ? "\u00A0"
                                              : "mg"}
                                          </Box>
                                        </td>
                                        <td
                                          className="text-dark-600 text-right"
                                          valign="top"
                                        >
                                          <strong>
                                            {getNutrition(
                                              "ironValuePercentage"
                                            )}
                                            {getNutrition(
                                              "ironValuePercentage"
                                            ) == ""
                                              ? "\u00A0"
                                              : "%"}
                                          </strong>
                                        </td>
                                      </tr>
                                      <tr role="row">
                                        <td
                                          className="text-brandBlack text-[14px]"
                                          valign="top"
                                        >
                                          {productDetail?.items?.[0]
                                            ?.nutritionPotassium || "Potassium"}
                                          <Box as="span" className="ml-4">
                                            {getNutrition(
                                              "potassiumRoundedOffValue"
                                            )}
                                            {getNutrition(
                                              "potassiumRoundedOffValue"
                                            ) == ""
                                              ? "\u00A0"
                                              : "mg"}
                                          </Box>
                                        </td>
                                        <td
                                          className="text-dark-600 text-right"
                                          valign="top"
                                        >
                                          <strong>
                                            {getNutrition(
                                              "potassiumValuePercentage"
                                            )}
                                            {getNutrition(
                                              "potassiumValuePercentage"
                                            ) == ""
                                              ? "\u00A0"
                                              : "%"}
                                          </strong>
                                        </td>
                                      </tr>
                                    </tbody>
                                  </table>
                                </td>
                              </tr>
                            </tbody>
                          </table>

                          {/* Footer */}
                          {/* <Box
                            as="div"
                            className="text-brandBlack font-bold text-[10px] my-3"
                          >
                            *The % Daily Value (DV) tells you how much a
                            nutrient in a serving of food contributes to a daily
                            diet. 2,000 calories a day is used for general
                            nutrition advice.
                            <p className="mt-2">
                              One serving adds 17 g of sugar to your diet and
                              represents 34% of the Daily Value for Added
                              Sugars.
                            </p>
                          </Box> */}
                        </Box>

                        {/*  */}
                      </AccordionPanel>
                    </AccordionItem>

                    <AccordionItem
                      id="disclaimer"
                      className='last:!border-b [&[data-open="true"]]:!border-b-0'
                    >
                      <AccordionHeader
                        id="disclaimer"
                        className="font-extraBold text-xl font-sans !px-0 !pt-0 !pb-2 [&_.icon-down-arrow]:text-brandSecondary [&_span]:leading-[30px]"
                      >
                        {productDetail?.items?.[0]?.accordionTitles?.[3] ||
                          "Disclaimer"}
                      </AccordionHeader>
                      <AccordionPanel
                        id="disclaimer"
                        className="[&>div]:p-0 [&>div]:flex [&>div]:flex-col [&>div]:gap-2 [&>div]:py-2 
                    [&>div]:border-t [&>div]:border-[#C9C9C9]"
                      >
                        <Text className="text-[14px] font-normal">
                          {productDetail?.items?.length
                            ? parse(productDetail?.items?.[0]?.disclaimer?.html)
                            : "We seek to be accurate with respect to the ingredients, nutritional information, product images and descriptions listed on our website, however, this information may change from time to time. Please always refer to the product package for the most current and accurate ingredient and nutrition information or other product information. Please note that prices may change from time to time."}
                        </Text>
                      </AccordionPanel>
                    </AccordionItem>
                  </Accordion>
                </Columns>

                {userLoggedIn && Uid && scene?.cardNumber ? (
                  <Columns>
                    <Box as="div" className="flex align-center justify-between">
                      <Text
                        as="h2"
                        className="font-sans font-extraBold text-xl xs:text-2xl mb-5"
                      >
                        {productDetail?.items?.[0]?.offersForYouText ||
                          "Your Scene+ Loaded Offers"}
                      </Text>
                      <Link
                        href="/offers"
                        className="font-extraBold text-sm xs:text-body mb-5 text-brandSecondary py-[4.5px] xs:py-[9.5px]"
                      >
                        {productDetail?.items?.[0]?.viewAllText || "View All"}
                      </Link>
                    </Box>
                    <SiteContainer className="!pl-0 !pr-0">
                      <Box as="div" className="mb-[48px] relative">
                        <OffersCarousal headingParam={productDetail?.items?.[0]?.offersForYouText ||
                          "Your Scene+ Loaded Offers"} />
                      </Box>
                    </SiteContainer>
                  </Columns>
                ) : (
                  <>
                    {massOffersData?.length > 0 && (
                      <Columns>
                        <Text
                          as="h2"
                          className="font-sans font-extraBold text-xl xs:text-2xl mb-5 mt-4"
                        >
                          {productDetail?.items?.[0]?.featuredOffersText ||
                            "Offers"}
                        </Text>
                        <SiteContainer className="!pl-0 !pr-0">
                          <Box as="div" className="mb-[0]">
                            <EmblaShopSlider
                              base={1.2}
                              sm={2.07}
                              ssm={2.8}
                              md={3.32}
                              lg={4}
                              xl={5}
                              xxl={6}
                              item_id="3"
                              displayedFrom={"productDetail"}
                              massOffersData={massOffersData}
                              listName="Related products"
                            />
                          </Box>
                        </SiteContainer>
                      </Columns>
                    )}
                  </>
                )}

                {relatedPoduct?.length > 0 && (
                  <Columns className="col-12">
                    <Text
                      as="h2"
                      className="font-sans font-extraBold text-xl xs:text-2xl mb-5"
                    >
                      {productDetail?.items?.[0]?.relatedProductsText ||
                        "You might also like"}
                    </Text>
                    {productData ? (
                      <EmblaSlider
                        align="start"
                        containScrollSnap={"true"}
                        thumbnails={false}
                        showControls={true}
                        options={{ loop: true, dragFree: true }}
                        slidesPerView={{
                          base: 1.2,
                          sm: 2.07,
                          ssm: 2.8,
                          md: 3.32,
                          lg: 4,
                          xl: 5,
                          xxl: 6,
                        }}
                        slidesToScroll={{
                          base: 1,
                          sm: 2,
                          ssm: 2,
                          md: 3,
                          lg: 4,
                          xl: 5,
                          xxl: 6,
                        }}
                        className="productlistSlider"
                      >
                        {relatedPoduct?.map((ele: any, index) => (
                          <OfferCard
                            key={ele.objectID}
                            item={ele}
                            onVisibilityChange={handleVisibilityChange}
                            viewItemList={"Related products"}
                            viewItemListId={"3"}
                            itemPosition={index + 1}

                          />
                        )) || (
                            <p>
                              {productDetail?.items?.[0]?.noProductsText ||
                                "No products available"}
                            </p>
                          )}
                      </EmblaSlider>
                    ) : (
                      <Box
                        as="div"
                        className="flex space-x-4 p-4 overflow-x-auto"
                      >
                        <Box
                          as="div"
                          className="w-[220px] h-[342px] bg-gray-200 rounded-md animate-pulse"
                        ></Box>
                        <Box
                          as="div"
                          className="w-[220px] h-[342px] bg-gray-200 rounded-md animate-pulse"
                        ></Box>
                        <Box
                          as="div"
                          className="w-[220px] h-[342px] bg-gray-200 rounded-md animate-pulse"
                        ></Box>
                        <Box
                          as="div"
                          className="w-[220px] h-[342px] bg-gray-200 rounded-md animate-pulse"
                        ></Box>
                        <Box
                          as="div"
                          className="w-[220px] h-[342px] bg-gray-200 rounded-md animate-pulse"
                        ></Box>
                        <Box
                          as="div"
                          className="w-[220px] h-[342px] bg-gray-200 rounded-md animate-pulse"
                        ></Box>
                      </Box>
                    )}
                  </Columns>
                )}
              </Row>
            </Box>
            {loginModalOpen && (
              <ProductLoginModal
                loginModalOpen={loginModalOpen}
                loginModalClose={handleLoginModal}
                showQuantityText={showQuantityText}
                productToBeAdded={productToBeAdded}
                onQuantityUpdate={() => setQuantity(1)}
                listStatus={handleListResponse}
                item={productData}
                storeId={storeID}
              />
            )}
            {isPanelOpen && (
              <GroupOffers
                productPromotions={productPromotions}
                isPanelOpen={isPanelOpen}
                setIsPanelOpen={setIsPanelOpen}
                promotionsItemsData={promotionsItemsData}
              />
            )}
          </Container>
          <Dialog
            className="w-[90%] max-w-[800px] h-[90%] max-sm:max-h-[432px] max-sm:max-w-[432px]  max-lg:max-w-[738px] max-lg:max-h-[738px] max-h-[800px] overflow-hidden"
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
          >
            <DialogHeader className="absolute top-3 right-3">
              <Button
                variant="icon"
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-gray-800 ml-auto p-0 w-6"
                aria-label="close button"
              >
                <Text
                  as="span"
                  className="icon-close cursor-pointer text-grey950 text-[14px] w-[24px] h-[24px]"
                ></Text>
              </Button>
            </DialogHeader>
            <DialogBody className="py-0 w-full h-full">
              <ImageMagnifier
                images={GetUniqueOriginalProductImages(productData?.images)}
                thumbnailSize={120}
                zoomLevel={2}
                maxWidth={730}
                maxHeight={630}
                selectedIndex={currentImageIndex}
                onIndexChange={setCurrentImageIndex}
              />
            </DialogBody>
          </Dialog>
        </div>
      ) : // : (
        //   <Loader className="fixed inset-0 bg-[#fff] bg-opacity-70 z-[9999] flex items-center justify-center" />
        //   // ) : (
        //   //   <NotFound />
        // )}
        isLoading || loader || hasProductDataUpdated ? (
          <Loader className="fixed inset-0 bg-[#fff] bg-opacity-70 z-[9999] flex items-center justify-center" />
        ) : (
          // <Box
          //   as="div"
          //   className="flex items-center justify-center h-60 w-full text-xl font-semibold text-gray-500"
          // >
          //   No items found.
          <NotFound />
          // </Box>
        )}
    </>
  );
};
export default ProductDetailPage;