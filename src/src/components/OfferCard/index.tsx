"use client";
import React, { useEffect } from "react";
import  debounce  from "lodash/debounce";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import AnimatedQuantityButton from "../QuantityButton";
import FavoriteButton from "../FavoriteButton";
import { Checkbox } from "@dxp-feed/ui/Checkbox";
import ImageWrapper from "@/components/ImageWrapper";

import {
  analyticsAddToCartEventAfterSearch,
  analyticsAddToCartEventBeforeSearch,
  analyticsClickEventAfterSearch,
  analyticsClickEventBeforeSearch,
} from "@/services/algolia/analytics";
import { ALGOLIA_INDEXES, algoliaConfig } from "@/services/algolia/config";
import {
  useAppSelector,
  useAppDispatch,
  useState,
  useCallback,
  useRef,
} from "@/utils/hooks/reactUseCustomHooks";
import { HighlightText } from "../Header/Search/HighlightText";
import {
  setItemListData,
  setShoppingMessage,
  setSubstituteListData,
} from "@/utils/redux/shoppingList";
import {
  dataLayerRemoveFormList,
  addDataLayerProductToList,
  addDataLayerProductToFavourite,
  dataLayerProductSelectList,
  dataLayerResetEcomm,
} from "@/helpers/dataLayer";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import { getUTMParameter } from "@/helpers/getUTMParameters";
import {
  ShoppingListItem,
} from "@/utils/types/manageList";
import {
  addOrUpdateListItemsToCart,
} from "@/utils/redux/shoppingList/actions";
import ProductLoginModal from "@/components/ProductLoginModal";
import { Product } from "@/utils/types/product";
import {  addItemToFavouriteList, removeItemFromFavourite } from "@/utils/redux/favouriteProduct/actions";
import { truncateString } from "@/helpers/global";
import {
  CheckValidProductImage,
} from "@/helpers/useCommonFunctions";
import { usePathname, useRouter } from "next/navigation";
import PromotionsHeader from "../PromotionsHeader";
import { promotionMapping } from "@/utils/promotions";
import { CustomToast } from "../CustomToast";
import GroupOffers from "@/templates/offers/GroupOffers/GroupOffers";
import { searchBySingleIndex } from "@/services/algolia";
//import { fetchAlgoliaProduct } from "@/helpers/shoppingListHelper";
import { Button } from "@dxp-feed/ui";
import {
  showPromotions,
} from "@/helpers/shoppingListHelper";
// import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import {
  NO_ALCOHOL_STORES,
  PromotionKeys,
  SHOPPING_LIST_NAME_DATALAYER,
  TPromotionKeys,
} from "@/utils/constant";
import OfferCardBadge from "../Common/OfferCardBadge";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import Link from "@/components/Link";
import { addOrUpdateProductAndRefreshExisting } from "@/lib/indexedDb/product";
import SplitAmount from "@/utils/offers/SplitAmount";
import { AemSearchDropDown } from "@/utils/types/aem";
import { setFavouriteMessage } from "@/utils/redux/favouriteProduct";
import { getAlcoholStoreFilter } from "@/helpers/productsFilterHelper";
import { formatDotProductSlug } from "@/helpers/productsFilterHelper";
import { getFromLocalStorage, saveToLocalStorage } from "@/helpers/storageHelper";
import Image from "next/image";
import CroppedImage from "../CropImage";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";

interface OfferCardProps {
  item?: any;
  isSearchPage?: boolean;
  isGlobalSearch?: boolean;
  isShopped?: boolean;
  showFavoriteButton?: boolean;
  showAddToCartButton?: boolean;
  query?: string;
  checked?: boolean;
  onCheckboxClick?: (e: React.MouseEvent<HTMLElement>) => void;
  className?: string;
  checkBoxClass?: string;
  listId?: number;
  onVisibilityChange?: (items: object, isVisible: boolean) => void;
  observerAffilation?: string;
  pageId?: number;
  viewItemList?: string;
  viewItemListId?: string;
  recipeName?: string;
  clickedFrom?: string;
  currentProductID?: string | number;
  isOpen?: boolean;
  datalayerTitle?: string;
  itemPosition?: number;
  displayedFrom?: string;
  onSubstitutionChange?: any;
  headingParam?: string;
  recipeIngredient?: string;
  isUnoptimized?: boolean;
  setDropDown?: (value: boolean) => void;
  stockoutlabel?: string;
  brand?: boolean;
  isShopingView?: boolean;
  isCartSidebarView?: boolean;
  onProductLinkClick?: (isclick: boolean) => void;
  setIsMobilePanelOpen?: any;

  fromCartSide ?:boolean
}

const OfferCard: React.FC<OfferCardProps> = ({
  item,
  isSearchPage = false,
  isGlobalSearch = false,
  isShopped = false,
  showAddToCartButton = true,
  showFavoriteButton = true,
  query,
  checked,
  onCheckboxClick,
  className = "",
  checkBoxClass,
  listId = 0,
  onVisibilityChange,
  observerAffilation,
  pageId = "",
  viewItemList,
  viewItemListId,
  recipeName,
  clickedFrom,
  currentProductID,
  isOpen = false,
  datalayerTitle,
  itemPosition,
  displayedFrom,
  onSubstitutionChange,
  headingParam,
  recipeIngredient,
  stockoutlabel,
  brand = false,
  setDropDown,
  isUnoptimized = false,
  isShopingView = false,
  isCartSidebarView = false,
  onProductLinkClick,
  setIsMobilePanelOpen,
  fromCartSide = false
}) => {
  const pathname = usePathname();
  const { loggedIn: userLoggedIn, uid: Uid, isLoading: isGigyaLoad } = useAppSelector(
    (state) => state.gigyaslice
  );
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const dispatch = useAppDispatch();
  const managementListData: any = useAppSelector(
    (state) => state?.manageListSlice
  );
  const imageURL = CheckValidProductImage(item?.images);
  const globalSearch = useAppSelector((state) => state.algoliaSlice.search);
  const [isChecked, setIsChecked] = useState(checked);

  const [productToBeAdded, setProductToBeAdded] = useState({});

  const shoppingList: any = useAppSelector((state) => state?.shoppingListSlice);
  const favouriteList: any = useAppSelector(
    (state) => state?.favouriteProductSlice
  );
  const [productImageSrc, setProductImageSrc] = useState<string>(
    imageURL ? imageURL : "/grocerry.svg"
  );
  const searchDropdown = useAppSelector((state) => state.aemStaticSearchData);

  const gigyaToken = useGigyaAccountInfo();

  const [quantity, setQuantity] = useState(0);
  const [isFavourite, setIsFavourite] = useState(false);
  const [incrementDisable, setincrementDisable] = useState(false);
  const [decrementDisable, setdecrementDisable] = useState(false);
  const [articleId, setArticleId] = useState("");
  const [lastRecipeName, setlastRecipeName] = useState("");


  const [productLimitToast, setProductLimitToast] = useState(false);
  const store = localStorage.getItem("store");
  const storeID =
    (store && JSON.parse(store)?.storeNumber) ||
    process.env.NEXT_PUBLIC_DEFAULT_STORE_NUMBER;
  const { storeRegion } = useStoreDetails();
  const [clickCount, setClickCount] = useState(0);
  const timerRef = useRef<NodeJS.Timeout>(null);
  const [showQuantitySkeleton, setShowQuantitySkeleton] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const prefilledQuantity =
      shoppingList?.shoppingListProducts?.products?.find(
        (product: ShoppingListItem) => product?.item_id == item?.objectID
      );

    if (prefilledQuantity) {
      setQuantity(prefilledQuantity?.quantity);
      const jsonrecipeName = prefilledQuantity?.meta && JSON.parse(prefilledQuantity?.meta)?.recipeName;
      let recipename = "";
      if (Array.isArray(jsonrecipeName)) {
        if (jsonrecipeName.length > 0 && Array.isArray(jsonrecipeName[0]?.recipeName)) {
            recipename = jsonrecipeName[0]?.recipeName?.at(-1) || "";
        } 
        else {
            recipename = jsonrecipeName?.at(-1) || "";
        }
      }
      if (recipename && recipename.length > 20) {
          recipename = recipename.substring(0, 20) + "...";
      }
      // setlastRecipeName(recipename);
      setlastRecipeName("");
    } else {
      setQuantity(0);
    }
    if (favouriteList?.favouriteProducts?.products.length > 0) {
      const prefilledFavourite =
        favouriteList?.favouriteProducts?.products.find(
          (favouriteItem: ShoppingListItem) =>
            favouriteItem?.item_id == item?.objectID
        );
      if (prefilledFavourite) {
        setIsFavourite(true);
      }
    }
    if (imageURL) {
      setProductImageSrc(imageURL);
    }
  }, [
    favouriteList,
    shoppingList?.shoppingListProducts?.products?.length,
    favouriteList?.favouriteProducts?.products.length,
    item?.objectID,
    storeID,
  ]);

  const cardClickHandler = () => {
    // algolia click event
    itemClickAnalytics();
    if (globalSearch?.queryValue?.length && item?.__queryID?.length) {
      analyticsClickEventAfterSearch({
        kind: "products",
        index: algoliaConfig.indexNames.products,
        objectIDs: [String(item.objectID)],
        userToken: Uid ?? undefined,
        positions: [item.__position!],
        queryID: String(item.__queryID),
      });
    } else {
      analyticsClickEventBeforeSearch({
        kind: "products",
        index: algoliaConfig.indexNames.products,
        objectIDs: [String(item.objectID)],
        userToken: Uid ?? undefined,
      });
    }
    if(onProductLinkClick){
      onProductLinkClick(false)
    }
  };

  const checkboxHandler = (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
    setIsChecked(!isChecked);
    if (onCheckboxClick) {
      onCheckboxClick(e);
    }
  };

  const [shopPopUp, setShowPopUp] = useState(false);
  const [promotionsItemsData, setPromotionsItemsData] = useState<any>([]);
  const [productPromotions, setProductPromotions] = useState<any>([]);

  const fetchData = async () => {
    try {
      if (searchDropdown?.dropdown?.hidePromotions) return;
      if (
        showPromotions(
          searchDropdown?.dropdown?.hideallpromotions ?? [],
          storeID
        )
      )
        return;
      const data = await promotionMapping([item]);
      const key = data?.[0]?.offerType
        ? PromotionKeys[data[0].offerType as TPromotionKeys]
        : undefined;
      const dropdownValue =
        key && searchDropdown?.dropdown
          ? searchDropdown.dropdown[key as keyof typeof searchDropdown.dropdown]
          : undefined;
      if (data != undefined) {
        if (
          item?.hidePromotions ||
          showPromotions((dropdownValue as string[]) ?? [], storeID)
        )
          setPromotionsItemsData([]);
        else {
          setPromotionsItemsData(data);
        }
      } else {
        setPromotionsItemsData([]);
      }

      return data;
    } catch (error) {
      // console.error(error, "Error fetching promotions data");
    }
  };

  useEffect(() => {
    fetchData();
  }, [item]);

  const addToListHandler = (quantity: number, item: Product) => {
    // setAnimationLoading(true)
    setQuantity(quantity);
    // algolia add to list event
    // if (!userLoggedIn && managementListData?.itemsList?.length == 0) {
    //   setShowPopUp(true);
    // } else 
    if (
      globalSearch?.queryValue?.length &&
      globalSearch.queryID?.products?.length
    ) {
      analyticsAddToCartEventAfterSearch({
        objectIDs: [String(item.objectID)],
        userToken: Uid ?? undefined,
        queryID: globalSearch.queryID.products,
        quantity,
      });
    } else {
      analyticsAddToCartEventBeforeSearch({
        objectIDs: [String(item.objectID)],
        userToken: Uid ?? undefined,
        quantity,
      });
    }
  };

  const removeFromCartAnalytics = async (item: Product | any) => {
    const data = await promotionMapping([item]);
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
      product_name: item.name,
      item_list_name: SHOPPING_LIST_NAME_DATALAYER,
      page_title: document.title,
      offer_tag: offerTag ?? "",
    });
    sendSalesforceInteraction({
      name: "cartItem",
      banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
      cartItemStatus: "Remove Item from List",
      currency: "$",
      price: item.price ?? 0,
      quantity: 0,
      catalogObjectId: `${item?.articleNumber}`,
      catalogObjectType: item?.name ?? "",
      isAnonymous: Uid ? 0 : 1,
      gigyaUid: Uid,
      cartEventId: "",
      screenName: document.title,
      screenClass: window.location.href,
      utmSource: getUTMParameter("utm_source"),
      utmMedium: getUTMParameter("utm_medium"),
      utmCampaign: getUTMParameter("utm_campaign"),
    });
  };
  const addToCartAnalytics = async (item: Product | any, quantity: number) => {
    const data = await promotionMapping([item]);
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
      event: item?.allergens?.alcohol
        ? "add_liquor_product_to_list"
        : "add_products_to_list",
      product_name: item.name,
      list_name:
        pathname == "/products"
          ? "All Products"
          : datalayerTitle
            ? datalayerTitle
            : headingParam ? headingParam : (item?.hierarchicalCategories?.lvl0?.[0] ?? ""),
      item_list_name:SHOPPING_LIST_NAME_DATALAYER,
      page_title: document.title,
      offer_tag: offerTag,
    });
    sendSalesforceInteraction({
      name: "cartItem",
      banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
      cartItemStatus: "Add Item to List",
      currency: "$",
      price: item?.price ?? 0,
      quantity: quantity,
      catalogObjectId: `${item?.articleNumber}`,
      catalogObjectType: item?.name ?? "",
      isAnonymous: Uid ? 0 : 1,
      gigyaUid: Uid,
      cartEventId: "",
      screenName: document.title,
      screenClass: window.location.href,
      utmSource: getUTMParameter("utm_source"),
      utmMedium: getUTMParameter("utm_medium"),
      utmCampaign: getUTMParameter("utm_campaign"),
    });
  };
  const checkLimitForToast = (isToast: boolean) => {
    setProductLimitToast(isToast);
  };
  
  const debouncedAddToCart = useCallback(
    debounce(async (product_quantity: number, item: any, dispatch: any) => {
      try {
        checkLimitForToast(false);
  
        const prefilledQuantity =
          shoppingList?.shoppingListProducts?.products?.find(
            (product: ShoppingListItem) => product?.item_id == item?.objectID
          );
  
        const updatedQuantity = product_quantity === -1 ? 0 : product_quantity;
  
        if (
          updatedQuantity === 0 ||
          prefilledQuantity?.quantity > updatedQuantity
        ) {
          removeFromCartAnalytics(item);
        } else {
          addToCartAnalytics(item, updatedQuantity);
        }
  
        const recipeNameObj = {
          recipeName: [recipeName],
          recipeIngredient: [recipeIngredient]
        };
  
        const itemPayload = {
          item_id: `${userLoggedIn ? item?.articleNumber+"_"+item?.uom : item?.objectID}`,
          product_type: "Product",
          quantity: updatedQuantity,
          meta:
            recipeName && recipeName !== ""
              ? JSON.stringify(recipeNameObj)
              : prefilledQuantity?.meta,
        };
  
        if (userLoggedIn) {
          const userResponse = await gigyaToken();
  
          if (userResponse?.idToken) {
            const payload = {
              userToken: userResponse.idToken,
              items: [itemPayload],
              storeId: storeID,
            };
  
            const result = await dispatch(addOrUpdateListItemsToCart(payload));
  
            if (result?.type === "add_or_update_list_to_cart/fulfilled") {
              // refresh shopping list state from API response if needed
              // dispatch(updateCartShoppingListFromServer(result.payload));
            } else {
              setQuantity(product_quantity === -1 ? 0 : -1);
            }
          } else {
            setQuantity(product_quantity === -1 ? 0 : -1);
          }
        } else {
          if (
            (shoppingList?.shoppingListProducts?.products?.length + shoppingList?.shoppingListProducts?.custom?.length) >= 200 &&
            !prefilledQuantity
          ) {
            checkLimitForToast(true);
            setQuantity(product_quantity === -1 ? 0 : -1);
          } else {
            checkLimitForToast(false);
            // Offline handling
            // dispatch(
            //   setCartItemListData({
            //     items: [itemPayload],
            //   });
              dispatch(setItemListData({items: [itemPayload]}));
              // dispatch(setCartItemListData(data));
            
          }
        }
  
        addOrUpdateProductAndRefreshExisting(item);
      } catch (err) {
        console.error("error", err);
      } finally {
        setdecrementDisable(false);
        setincrementDisable(false);
        setArticleId("");
        setTimeout(() => {
          dispatch(setShoppingMessage());
        }, 1000);
        setShowQuantitySkeleton(false);
      }
    }, 800),
    [
      item,
      userLoggedIn,
      shoppingList?.shoppingListProducts?.products,
      setQuantity,
      storeID,
      
    ]
  );
  

  const addToCart = useCallback(
    (product_quantity: number) => {
      if (product_quantity == -1 && isShopingView) {
        setShowQuantitySkeleton(true);
      }
      debouncedAddToCart(product_quantity, item, dispatch);
    },
    [debouncedAddToCart, item, dispatch]
  );

  const [loginModalOpen, setloginModalOpen] = useState(false);
  const [showQuantityText, setShowQuantityText] = useState(false);

  const lastFocusedElement = useRef<HTMLElement | null>(null);
  const handleLoginModal = () => {
    if (!loginModalOpen) {
      lastFocusedElement.current = document.activeElement as HTMLElement;
    }
    setloginModalOpen((prev) => !prev);
    setShowQuantityText(false);
  };

  useEffect(() => {
    if (!loginModalOpen && lastFocusedElement.current) {
      lastFocusedElement.current.focus();
    }
  }, [loginModalOpen]);

  const handleFavouriteList = async (
    favouiteStatus: boolean,
    itemInfo: Product
  ) => {
    try {
      const favrourite = favouiteStatus ? 1 : 0;
      if(favouiteStatus && favouriteList?.favouriteProducts?.products.length && favouriteList?.favouriteProducts?.products.length > 199){
        dispatch(setFavouriteMessage({ errorMessage: "maximum favourite products reached" }));
        setIsFavourite(!favrourite);
        return
      }
      if (favrourite == 1) {
        addToFavouriteAnalytics(itemInfo);
      }

      if (userLoggedIn && Uid && Uid != "") {
        const data = {
          item_ids: [`${itemInfo?.articleNumber+"_"+itemInfo?.uom}`],
          userToken: "",
          storeId: storeID,
        };
        const userResponse = await gigyaToken();
        if (userResponse.idToken) {
          saveToLocalStorage("lastFavourite", {
            ...data ,
            articleNumber:item?.articleNumber ,
            uom:item?.uom,  
            is_favourite:favouiteStatus, 
            "objectID": itemInfo?.objectID
          });
          data.userToken = userResponse.idToken;
          let result
          console.log(favouiteStatus , "checking the favourite ")
          if(favouiteStatus){
             result = await dispatch(addItemToFavouriteList(data));
             if(result.type == "add_item_to_favourite/fulfilled"){
              setIsFavourite(true);
              setToastMessage('Product added to favourites');
             }
             else{
              setIsFavourite(!favrourite);
             }
          }
          else{
            result = await dispatch(removeItemFromFavourite(data));
            if(result.type == "remove_item_from_favourite/fulfilled"){
              setIsFavourite(false);
              setToastMessage('Product removed from favourites');
            }
            else{
              setIsFavourite(false);
             } 
          }
        }
      } else {
        setShowPopUp(false);
      }
    } catch (err: any) {
      console.log("error", err);
    } finally {
      setTimeout(() => {
        dispatch(setFavouriteMessage());
        dispatch(setShoppingMessage());
      }, 5000)
    }
  };

  const handleUndoFavourite = async () => {
    try {
      const storedItem = await getFromLocalStorage("lastFavourite");
      const newFavouriteState = !storedItem.is_favourite;
      await handleFavouriteList(newFavouriteState, storedItem);
      saveToLocalStorage("lastFavourite", {
        ...storedItem,
        is_favourite: newFavouriteState,
      });
      setToastMessage('');
    } catch (error) {
      console.error("Error in handleUndoFavourite:", error);
    }
  };

  useEffect(() => {
    if (favouriteList?.favouriteProducts?.products.length > 0) {
      const prefilledFavourite = favouriteList?.favouriteProducts?.products.find(
        (favouriteItem: ShoppingListItem) => favouriteItem?.item_id == item?.objectID
      );
      if (prefilledFavourite) {
        setIsFavourite(true);
      } else {
        setIsFavourite(false);
      }
    } else {
      setIsFavourite(false);
    }
  }, [
    favouriteList?.favouriteProducts?.products.length,
    item?.objectID,
    storeID,
  ]);

  const addToFavouriteAnalytics = (item: Product) => {
    addDataLayerProductToFavourite({
      event: "add_to_favorite",
      product_name: item.name,
      list_name: item?.hierarchicalCategories?.lvl0?.[0],
      item_list_name: "Favourites",
      page_title: document.title,
      item: "Product",
    });
  };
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

  const itemClickAnalytics = () => {
    const itemInfo = {
      item_id: item?.articleNumber ?? "",
      item_name: item?.name ?? "",
      affiliation: viewItemListId ? "Product" : "Mass Offers",
      coupon: "",
      discount: item?.promotions?.[0]?.promotionDescription,
      index: item.__position! ?? itemPosition,
      item_category: item?.hierarchicalCategories?.lvl0?.[0] ?? "",
      location_id: item?.storeId,
      item_list_id: viewItemListId ?? "4",
      item_list_name: viewItemList ?? "Mass Offers",
      price: item?.price,
      page_id: `${pageId}`,
    };
    dataLayerResetEcomm();
    dataLayerProductSelectList({
      event: "select_item",
      ecommerce: {
        item_list_id: viewItemListId ?? "4",
        item_list_name: viewItemList ?? "Mass Offers",
        items: [itemInfo],
      },
    });
  };

  const itemRef = useRef<HTMLDivElement | null>(null); // Ref for the item element

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Notify the parent component about the visibility change
        const categoryName = item?.hierarchicalCategories?.lvl0?.[0] ?? "";
        const itemdiscount = item?.promotions?.[0]?.promotionDescription;
        const filteredProduct = (({ articleNumber, name, price, storeId }) => ({
          item_id: articleNumber,
          item_name: name,
          item_category: categoryName,
          affiliation: observerAffilation ?? "Product",
          coupon: "",
          discount: itemdiscount ?? "",
          index: item.__position! ?? `${itemPosition}`,
          location_id: storeId,
          price,
          item_list_id: viewItemListId ?? "",
          item_list_name: viewItemList ?? "",
          page_id: `${pageId}`,
        }))(item);

        if (onVisibilityChange) {
          onVisibilityChange(filteredProduct, entry.isIntersecting);
        }
      },
      {
        root: null,
        rootMargin: "0px",
        threshold: 0.5,
      }
    );
    if (itemRef.current) {
      observer.observe(itemRef.current);
    }
    return () => {
      if (itemRef.current) {
        observer.unobserve(itemRef.current);
      }
    };
  }, []);

  function handleClose(): void {
    console.log("Close message.");
    if(isGlobalSearch && setDropDown){
      setDropDown(true)
    }
    setToastMessage('');
  }

  const { substituteListData } = useAppSelector(
    (state) => state?.shoppingListSlice
  );
  const matchedSubstitute = substituteListData?.find(
    (entry: any) =>
      entry.substituteProductID === item?.objectID &&
      entry.currentProductID === currentProductID
  );

  const similarItem = substituteListData?.find(
    (entry: any) =>
      entry.substituteProductID === item?.objectID &&
      entry.currentProductID !== currentProductID
  );
  const handleSubtituteProduct = () => {
    const data = {
      currentProductID: currentProductID,
      substituteProductID: item?.objectID,
    };

    dispatch(setSubstituteListData(data));
  };

 
 

  const hasPromoData = promotionsItemsData &&
  promotionsItemsData.length > 0 &&
  promotionsItemsData[0]?.promotionEndDate &&
    !isNaN(Number(promotionsItemsData[0].promotionEndDate)) &&
    (promotionsItemsData[0]?.memberType?.includes("Y") ||
      (!promotionsItemsData[0]?.memberType?.includes("Y") &&
        promotionsItemsData[0]?.newMemberType == "N"));

  const hasPromoDate = promotionsItemsData?.[0]?.promotionEndDate;
  return (
    <>
     
      {
        // listId == 0 &&
        // !favouriteList?.isLoading &&
        // !favouriteList?.isError &&
        // favouriteList?.message != "" &&
        toastMessage &&
        (
          <CustomToast
          isGlobalSearch={isGlobalSearch}
          setDropDown={setDropDown}
          message={
            <>
            <Box as="div" className={`block ${!pathname.includes("/favourites") ? ' md:flex' : 'xs:flex'} items-center justify-between`}>
              <Box as="div" className={`text-sm 2xs:text-[14px] mr-6 w-full mb-2 md:mb-0 ${toastMessage == "Product removed from favourites" ? '!min-w-[232px]' : '!min-w-[200px]'}`}>
                {toastMessage}
              </Box>

              <Box as="div" className="flex items-center justify-end">
                {!pathname.includes("/favourites") &&
                  <Button
                    asChild
                    variant="primary"
                    className="font-normal !text-xs 2xs:!text-body !text-brandWhite py-[5.5px] px-6 w-auto"
                  >
                    <Link
                      href={"/favourites"}
                      target={"_self"}
                      aria-label={"View Favourites"}
                      className="!py-1 !px-3 2xs:!py-[5.5px] 2xs:!px-6 !text-xs 2xs:!text-body min-w-[108px] 2xs:min-w-[160px]"
                      onClick={()=> dispatch(setFavouriteMessage())}
                    >
                      View Favourites
                    </Link>
                  </Button>
                }
                <Button
                  variant="icon"
                  className="font-bold !text-xs 2xs:!text-body w-auto ml-3 mr-3 p-0 underline rounded-none"
                  onClick={()=>handleUndoFavourite()}
                >
                    Undo
                </Button>
              </Box>
            </Box>
            </>
          }
          bgColor={`success`}
          position="top"
          onClose={handleClose}
          autoCloseDuration={5000}
          closeButton={
            <Text
              as="span"
              className="demo-icon icon-close text-[11px] 2xs:text-[14px] relative top-[-5px] 2x:top-[-9px] md:top-0"
            ></Text>
          }
          className="font-normal flex z-[9999] !w-auto px-2 2xs:px-4 py-2 items-end md:items-center gap-2 2xs:gap-4 max-sm:max-w-[calc(100%-48px)]"
        />
        )
      }

      {(shoppingList?.isError && shoppingList?.errorMessage?.[0]?.message) ||
        productLimitToast ? (
        <CustomToast
        isGlobalSearch={isGlobalSearch}
          setDropDown={setDropDown}
          message={
            <Box as="div" className="text-body">
              {productLimitToast &&
                !shoppingList?.isError &&
                `Maximum limit is 200 for shopping list.`}
              {shoppingList?.errorMessage?.[0]?.message}
            </Box>
          }
          bgColor={"error"}
          position="top"
          onClose={handleClose}
          autoCloseDuration={3000}
          closeButton={
            <Text as="span" className="demo-icon icon-close text-body"></Text>
          }
          className="font-normal flex z-[9999999] w-[90%] md:w-[600px] lg:w-auto"
        />
      ) : null}

      {favouriteList?.isError && favouriteList?.errorMessage ? (
        <CustomToast
        isGlobalSearch={isGlobalSearch}
          setDropDown={setDropDown}
          message={
            <Box as="div" className="text-body">
              {favouriteList?.errorMessage}
            </Box>
          }
          bgColor={"error"}
          position="top"
          onClose={handleClose}
          autoCloseDuration={1000}
          closeButton={
            <Text as="span" className="demo-icon icon-close text-body"></Text>
          }
          className="font-normal flex z-[9999999] w-[90%] md:w-[600px] lg:w-auto"
        />
      ) : null}

      {favouriteList?.isError && favouriteList?.errorMessage ? (
        <CustomToast
        isGlobalSearch={isGlobalSearch}
        setDropDown={setDropDown}
          message={
            <Box as="div" className="text-body">
              {favouriteList?.errorMessage}
            </Box>
          }
          bgColor={"error"}
          position="top"
          onClose={handleClose}
          autoCloseDuration={1000}
          closeButton={
            <Text as="span" className="demo-icon icon-close text-body"></Text>
          }
          className="font-normal flex z-[9999999] w-[90%] md:w-[600px] lg:w-auto"
        />
      ) : null}

      <Box
        as="div"
        onClick={cardClickHandler}
        className={`${className} ${isShopingView ? "min-h-[133px]" : ""} mt-0 flex flex-col w-full h-full max-h-[370px] relative [&>div.inline-block]:absolute [&>div.inline-block]:inset-0 [&>div.inline-block]:z-[9]
            ${(pathname.includes("/offers") && !isShopingView  && !isGlobalSearch && promotionsItemsData?.length === 0) || (isOpen && promotionsItemsData?.length === 0) ? "hidden" : ""}`}
        // className={`${className} mt-0 flex flex-col w-full h-full max-h-[370px] relative [&>div.inline-block]:absolute [&>div.inline-block]:inset-0 [&>div.inline-block]:z-[9]`}
        data-id={item?.articleNumber}
        ref={itemRef}
        id={"ObjectID-" + promotionsItemsData?.[0]?.objectID + " OfferType-" + promotionsItemsData?.[0]?.offerType}
      >
        <Link
          href={`/products/${formatDotProductSlug(item?.pageSlug)}`}
          onClick={()=>{if(isGlobalSearch && setDropDown){
            setDropDown(false)
          }
          if (setIsMobilePanelOpen) {
            setIsMobilePanelOpen((prev: boolean) => !prev);
          }}}
          className="absolute inset-0 z-[1] tab rounded-xl"
          tabIndex={0}
          title={item?.name?.length > 45 && item?.name}
          aria-label={`Click here to go to ${item?.name} product detail page`}
        ></Link>
         <Box className={`${isShopingView ? `flex` : ""} rounded-xl relative overflow-hidden shadow-[0_0_4px_0_rgba(0,0,0,0.25)] h-full`}>
            <PromotionsHeader
              productData={promotionsItemsData}
              CardArticalId={item?.articleNumber}
              cardClassName={`${isShopingView ? "z-[1]" : ""} w-full rounded-t-xl rounded-b-none absolute top-0 left-0 mr-0`}
              expClassName={`absolute !pl-0 z-[1] ${isShopingView ? `${hasPromoData ? `${promotionsItemsData.length > 0 ? "max-2xs:top-10 sm:top-10 top-11" : ""}` : "top-3"} max-2xs:left-[108px] max-2xs:right-auto right-3` : `left-2 top-9`}`}                           
            />
          <Box as="div" className={`${isShopingView ? `static min-h-[121px] sm:w-[132px] w-24 max-2xs:py-5 max-3xs:py-6 max-4xs:py-7 ${hasPromoData ? "mt-8" : ""} ` : "relative h-[192px]"} pointer-events-none`}>
            <Box as="div" className={`${isShopingView ? "static h-full" : "relative h-[160px] px-4 py-[22px]  top-8"}`}>
              <Box as="div"
                className={`absolute top-0 bottom-0 right-0 left-0  items-end flex gap-2 h-full z-[1] 
                 ${isShopingView ? `p-3 flex-row justify-end max-sm: ${hasPromoData ? "pt-12" : ""}` : `pt-3 px-2 flex-col justify-between`}`}>
                {isShopped && (
                  <Box as ="div" className={`${isShopingView ? "hidden" : ""}`}>
                    <Checkbox
                      type="checkbox"
                      id={`checkbox-${item.objectID}`}
                      checked={isChecked}
                      onClick={checkboxHandler}
                      className={`absolute top-[25px] left-4 pointer-events-auto ${checkBoxClass} ${checkBoxClass === "checkTrue" ? "before:bg-neutral-900 after:border-l-2 after:border-b-2  after:w-[10px]" : ""}`}
                    />
                    <label
                      htmlFor={`checkbox-${item.objectID}`}
                      className="sr-only"
                    >
                      Select item {item.objectID}
                    </label>
                  </Box>
                )}

                {showFavoriteButton && (
                  <FavoriteButton
                    disabled={ isGigyaLoad  ? true : false }
                    className={`pointer-events-auto ${userLoggedIn ? 'border-brandSecondary' : 'border-grey350'}`}
                    isUserLoggedOut={!userLoggedIn}
                    onFavoriteToggle={async () => {
                      if (!userLoggedIn) {
                        handleLoginModal();
                        return;
                      }
                      await handleFavouriteList(
                       !isFavourite,
                        item
                      );
                    }}
                    itemDetail={item}
                    favouriteStatus={isFavourite}
                  />
                )}
                {clickedFrom == "productpage" ? (
                  <Button
                    onClick={handleSubtituteProduct}
                    className="pointer-events-auto"
                    disabled={similarItem ? true : false}
                  >
                    <Text
                      as="span"
                      className={`icon icon-check text-[12px] mr-[10px] ${matchedSubstitute ? "" : "hidden"} `}
                    ></Text>
                    Substitute
                  </Button>
                ) : (
                  showAddToCartButton && !showQuantitySkeleton ? (
                    <AnimatedQuantityButton
                    isGlobalSearch={isGlobalSearch}
                    setDropDown={setDropDown}
                      // disabledDelete={shoppingListName == "Favourites"}
                      disabled={ (isGigyaLoad ? true : false) || !item?.inStock }
                      isBtnOutline={isShopingView}
                      className={`pointer-events-auto ${item?.inStock ? "" : "!opacity-100 [&>button]:!text-grey550 [&>button>div]:!text-grey550 [&>button]:!bg-neutral100 [&>button]:!border-neutral100 [&>button]:!pointer-events-none !cursor-not-allowed !pointer-events-auto"}`}
                      // shopPopUp={
                      //   managementListData?.itemsList?.length == 0 ||
                      //   (managementListData?.itemsList?.length == 1 &&
                      //     favouriteList?.listName == "Favourites" &&
                      //     listId == 0)
                      // }
                      productQuantity={quantity ?? 0}
                      clickCallbackHandler={(newquantity: number) => {
                        checkLimitForToast(false);
                        if (newquantity > quantity) {
                          setdecrementDisable(true);
                        } else {
                          setincrementDisable(true);
                        }
                          addToCart(newquantity == 0 ? -1 : newquantity);
                          setArticleId(item?.articleNumber);
                          addToListHandler(newquantity, item);
                      }}
                      isIncrementDisabled={incrementDisable}
                      isDecrementDisabled={decrementDisable}
                      isUserLoggedOut={true}
                      // animationLoading={animationLoading}
                      defaultFullView={false}
                      isFullView={isShopingView}
                    />
                  )
                  : (isShopingView && 
                        <div className="flex items-center border border-brandSecondary rounded-full overflow-hidden min-w-[130px] h-10">
                          <div className='flex gap-3 justify-center w-full items-center bg-white'>
                            <span className='sr-only'>Loading...</span>
                            <div className='h-[10px] w-[10px] bg-brandSecondary rounded-full animate-bounce [animation-delay:-0.3s]'></div>
                            <div className='h-[10px] w-[10px] bg-brandSecondary rounded-full animate-bounce [animation-delay:-0.15s]'></div>
                            <div className='h-[10px] w-[10px] bg-brandSecondary rounded-full animate-bounce'></div>
                          </div>
                        </div>
                  )
                )}
              </Box>
              <Box
                as="div"
                className={`m-auto w-full relative ${isShopingView ? "z-1 max-w-[132px] min-h-[121px]" : "max-w-[182px] h-[148px]"}`}
              >
              {imageURL ? (
                  <Box
                    as="div"
                    className={`${isShopingView ? "relative px-4 py-4" : "absolute bottom-[5px] left-0 right-0"}`}
                  >
                    <ImageWrapper
                      src={productImageSrc}
                      className={`object-contain w-full  mx-auto ${isShopingView ? "h-[89px]" : "h-[130px]"} ${item?.productImgClass}`}
                      alt={item?.name ?? "product image"}
                      width={182}
                      height={182}
                      onError={() => {
                        setProductImageSrc("/grocerry.svg");
                      }}
                    />
                  </Box>
                ) : (
                  <Box
                    as="div"
                    className={`flex flex-col items-center justify-center  ${isShopingView ? "min-h-[121px]" : "relative top-[-14px] h-full"}`}
                  >
                    <ImageWrapper
                      src={`/grocerry.svg`}
                      className={`object-contain w-full mx-auto ${isShopingView ? "h-[89px]" : "h-[130px] object-bottom"}`}
                      alt={"Dummy image"}
                      width={182}
                      height={148}
                    />
                  </Box>
                )}
              </Box>
              <OfferCardBadge promotions={promotionsItemsData}  className={`${isShopingView ? "w-12 h-12 bottom-3" : ""}`}/>
            </Box>
          </Box>

          <Box as="div" className={`${isShopingView ? `flex-1 flex flex-col max-sm:pb-20 ${hasPromoDate && !hasPromoData ? "max-2xs:mt-4" : ""} ${hasPromoData ? `${promotionsItemsData?.length > 0 ? "max-2xs:mt-12" : ""} mt-8` : ""}` : "p-4"}`}>
            <Box as="div" className={`flex gap-2 ${isShopingView ? `p-3 max-sm:flex-col-reverse ${isCartSidebarView ? "sm:pb-[90px]" : ""}` : "flex-col"}`}>
            <Box as="div" className={`flex flex-col gap-1 ${isShopingView ? "absolute bottom-14 right-4 min-w-11" : ""}`}>
              <Text as="p" className={`${isShopingView ? "sm:ml-auto gap-1" : "flex-wrap gap-1"} flex items-center`}>
                  {promotionsItemsData && promotionsItemsData?.length > 0 ? (
                    <>
                      {(promotionsItemsData?.[0]?.offerIdentifier ===
                        "No Min Condition" ||
                        promotionsItemsData?.[0]?.offerIdentifier ===
                        "No Min Condition with Multi Promo" ||
                        promotionsItemsData?.[0]?.offerIdentifier ===
                        "Multi Reward" ||
                        promotionsItemsData?.[0]?.offerIdentifier ===
                        "multi promo type 1" ||
                        promotionsItemsData?.[0]?.offerIdentifier ===
                        "Multi promo only VKAO" ||
                        promotionsItemsData?.[0]?.offerIdentifier ===
                        "3 Promotions" ||
                        promotionsItemsData?.[0]?.offerIdentifier ===
                        "multi promo type 2") &&
                        promotionsItemsData?.[0]?.salePrice <
                        promotionsItemsData?.[0]?.price && (
                          <Text
                            as="span"
                            className="text-red200 font-bold text-body"
                          >
                            ${promotionsItemsData?.[0]?.salePrice?.toFixed(2)}
                            {item?.uom === "KG" ? "/kg" : ""}
                          </Text>
                        )}
                      <Text
                        as="span"
                        className={`font-bold text-body ${(promotionsItemsData?.[0]?.offerIdentifier ===
                          "No Min Condition" ||
                          promotionsItemsData?.[0]?.offerIdentifier ===
                          "No Min Condition with Multi Promo" ||
                          promotionsItemsData?.[0]?.offerIdentifier ===
                          "Multi Reward" ||
                          promotionsItemsData?.[0]?.offerIdentifier ===
                          "multi promo type 1" ||
                          promotionsItemsData?.[0]?.offerIdentifier ===
                          "Multi promo only VKAO" ||
                          promotionsItemsData?.[0]?.offerIdentifier ===
                          "3 Promotions" ||
                          promotionsItemsData?.[0]?.offerIdentifier ===
                          "multi promo type 2") &&
                          promotionsItemsData?.[0]?.salePrice <
                          promotionsItemsData?.[0]?.price
                          ? "line-through"
                          : ""
                          }`}
                      >
                        ${promotionsItemsData?.[0]?.price?.toFixed(2)}
                        {item?.uom === "KG" ? "/kg" : ""}
                      </Text>
                      {(promotionsItemsData?.[0]?.offerIdentifier ===
                        "No Min Condition" ||
                        promotionsItemsData?.[0]?.offerIdentifier ===
                        "No Min Condition with Multi Promo" ||
                        promotionsItemsData?.[0]?.offerIdentifier ===
                        "Multi Reward" ||
                        promotionsItemsData?.[0]?.offerIdentifier ===
                        "multi promo type 1" ||
                        promotionsItemsData?.[0]?.offerIdentifier ===
                        "Multi promo only VKAO" ||
                        promotionsItemsData?.[0]?.offerIdentifier ===
                        "3 Promotions" ||
                        promotionsItemsData?.[0]?.offerIdentifier ===
                        "multi promo type 2") && (
                          <>
                            {promotionsItemsData?.[0]?.rewardType == 1 &&
                              promotionsItemsData?.[0]?.salePrice <
                              promotionsItemsData?.[0]?.price && (
                                <>
                                  <Text
                                    as="span"
                                    className="bg-yellow150 text-brandBlack inline-flex text-sm px-[3px] rounded-tl-[5px] rounded-br-[5px] h-[20px] max-h-[18px] items-center font-bold"
                                  >
                                    SAVE
                                  </Text>
                                  <Text
                                    as="span"
                                    className="inline-flex font-bold text-body"
                                  >
                                    {promotionsItemsData?.[0]?.rewardValue && (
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
                                    className="bg-yellow150 text-brandBlack inline-flex text-sm px-[3px] rounded-tl-[5px] rounded-br-[5px] h-[20px] max-h-[18px] items-center font-bold"
                                  >
                                    SAVE
                                  </Text>
                                  <Text
                                    as="span"
                                    className="inline-flex font-bold text-body"
                                  >
                                    {promotionsItemsData?.[0]?.rewardValue && (
                                      <Text
                                        as="span"
                                        className="pt-[0px] mb-[0px] inline-flex font-bold text-body"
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
                                <>
                                  <Text
                                    as="span"
                                    className="bg-yellow150 text-brandBlack inline-flex text-sm px-[3px] rounded-tl-[5px] rounded-br-[5px] h-[20px] max-h-[18px] items-center font-bold"
                                  >
                                    SAVE
                                  </Text>
                                  <Text
                                    as="span"
                                    className="inline-flex font-bold text-body"
                                  >
                                    {promotionsItemsData?.[0]?.rewardValue && (
                                      <Text
                                        as="span"
                                        className="pt-[0px] mb-[0px] inline-flex font-bold text-body"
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
                                    className="bg-yellow150 text-brandBlack inline-flex text-sm px-[3px] rounded-tl-[5px] rounded-br-[5px] h-[20px] max-h-[18px] items-center font-bold"
                                  >
                                    SAVE
                                  </Text>
                                  <Text
                                    as="span"
                                    className="inline-flex font-bold text-body"
                                  >
                                    $
                                    {(
                                      promotionsItemsData?.[0]?.price -
                                      promotionsItemsData?.[0]?.salePrice
                                    ).toFixed(2)}
                                  </Text>
                                </>
                              )} */}
                          </>
                        )}
                    </>
                  ) : (
                    !(brand === true && item?.inStock === false) && (
                      <Text as="span" className="font-bold text-body">
                        ${item.price.toFixed(2)}
                        {item?.uom === "KG" ? "/kg" : ""}
                      </Text>
                    )
                  )}
                </Text>

                {searchDropdown?.dropdown?.showWeight && item?.weight && (
                  <Text as="p" className="text-sm">
                    {item?.weight}
                  </Text>
                )}
              </Box>
              {(item?.brand || item?.name) && (
                <Box as="div" className={`flex flex-col gap-1 ${isShopingView  ? `${isCartSidebarView ? "max-w-full" : `sm:w-[calc(100%-180px)]  md:w-[calc(100%-150px)] max-3xs:max-w-full max-md:max-w-[223px] max-sm:max-w-full`}` : ""}`}>
                {item?.brand ? (
                  <Text
                  as="p"
                  className={`text-sm font-bold capitalize line-clamp-1 ${isShopingView && hasPromoDate ? `2xs:w-32 2xs:pr-1 xs:pr-0 xs:w-40 ` : ""} ${!hasPromoData ? "max-2xs:mt-1 " : ""}`}
                >
                  {item?.brand?.length > 20 ? item?.brand?.substring(0, 20) + '...' : item?.brand}
                </Text>
                  ): (
                    <Text as="p" className={`text-sm font-bold capitalize pointer-events-none opacity-0 max-md:mb-1 min-h-[14px] ${!isShopingView && item?.brand?.length <= 0 ? "!flex" : ""}    ${isShopingView && hasPromoDate ? `max-2xs:hidden` : "hidden"}`}>
                      {"&nbsp;"}
                    </Text>
                  )}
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
                    promotionsItemsData?.[0]?.promotionDescription ? (
                    <Box className="flex justify-start items-start">
                      {promotionsItemsData?.[0]?.memberType?.includes("Y") ||
                        (promotionsItemsData?.[0]?.offerIdentifier ==
                          "multi promo type 2" &&
                          promotionsItemsData?.[0]?.memberType?.includes("N")) ? (
                        <ImageWrapper
                          src="/home/scene-plus.svg"
                          width={16}
                          height={16}
                          className="mr-2 mt-[4px] min-w-[16px]"
                          alt="scene plus image"
                        />
                      ) : (
                        promotionsItemsData?.[0]?.promotionDescription && (
                          <span className="w-2 h-2 rounded-full bg-red-500 min-w-2 min-h-2 mr-2 mt-[8px]"></span>
                        )
                      )}
                      <Text
                        as="p"
                        className={`card-title text-[14px] z-[9] pt-0.5 ${isShopingView ? "max-2lg:max-w-60 max-lgs:max-w-full max-w-full" : ""} ${isOpen ? " text-brandBlack [&>strong]:font-bold" : ""}`}
                      >
                         {promotionsItemsData?.[0]?.isGroupOfferReward && !fromCartSide && 
                          !isOpen ? (
                          <>
                            <button
                              onClick={async () => {
                                if (
                                  promotionsItemsData?.[0]?.isGroupOfferReward                                  
                                ) {
                                  const data = await fetchPromotions(
                                    promotionsItemsData?.[0]?.promotionNumber
                                  );
                                  setProductPromotions(data);
                                  setIsPanelOpen(true);
                                }
                              }}
                              className="!pb-0 !px-0  !pt-0 text-left gap-[2px] font-normal text-body !rounded-none underline text-brandBlack"
                            >
                              {promotionsItemsData?.[0]?.promotionDescription}
                            </button>
                          </>
                        )
                          :
                          promotionsItemsData?.[0]?.promotionDescription
                        }
                      </Text>
                    </Box>
                  ) : promotionsItemsData?.[0]?.offerIdentifier ===
                    "No Min Condition" &&
                    [1, 2, 3, 4, 5]?.includes(
                      promotionsItemsData?.[0]?.rewardType
                    ) ? (
                    <Text as="p" className={`card-title text-[14px] ${!item.brand ? "max-2xs:mt-1" : ""}`}>
                      <HighlightText
                        text={
                          truncateString(
                            promotionsItemsData?.[0]?.name,
                            38
                          ) ?? ""
                        }
                        highlightResult={item?._highlightResult}
                        attribute="name"
                        query={truncateString(query, 38) ?? ""}
                      />
                    </Text>
                  ) : (
                    <>
                      {item?.name && (
                        // <Text as="p" className="card-title text-[14px]">
                        <Text
                          as="p"
                          className={`${(lastRecipeName) ? "line-clamp-1" : ""} card-title text-[14px]`}
                        >
                          <HighlightText
                            text={truncateString(item?.name, 34) ?? ""}
                            highlightResult={item?._highlightResult}
                            attribute="name"
                            query={truncateString(query, 34) ?? ""}
                          />
                        </Text>
                      )}
                    </>
                  )}
                </Box>
              )}
            </Box>
            {brand === true && item?.inStock === false && (
              <Box as="div" className="flex items-center mt-3">
                <ImageWrapper
                  src="/info-icon.svg"
                  width={16}
                  height={16}
                  alt="An icon of info"
                ></ImageWrapper>
                <Text as="span" className="icon-info text-[11px]">
                  {stockoutlabel ?? "Not available in selected store"}
                </Text>
              </Box>
            )}
            {lastRecipeName && displayedFrom == "shoppingListPage" && (
              <Box as="div" className={`flex items-center ${isShopingView ? `${isCartSidebarView ? "sm:-mt-[90px] sm:pb-16 -mt-2" : "-mt-2"} px-3` : "mt-1"}`}>
                <ImageWrapper
                  src={"/assets/manageList/recipename.svg"}
                  alt="Recipe Image"
                  height={18}
                  width={18}
                  className="mr-2"
                />
                <Text
                  as="p"
                  className="card-meta text-[14px] line-clamp-1 mb-0"
                >
                  {lastRecipeName}
                </Text>
              </Box>
            )}

            {/* {pathname?.includes("/manage-list") &&
                recipeName &&
                recipeName?.length > 0 && (
                  <Box as="div" className="flex flex-col gap-2">
                    <Text as="p" className="text-body">
                      <ImageWrapper
                        src="/assets/manageList/recipe-icon.svg"
                        alt={"Recipe Icon"}
                        width={18}
                        height={18}
                      />{" "}
                      {recipeName}
                    </Text>
                  </Box>
                )} */}
          </Box>
        </Box>
      </Box>
      {isPanelOpen && (
        <GroupOffers
          isGlobalSearch={isGlobalSearch}
          setDropDown={setDropDown}
          productPromotions={productPromotions}
          isPanelOpen={isPanelOpen}
          setIsPanelOpen={setIsPanelOpen}
          promotionsItemsData={promotionsItemsData}
        />
      )}
      {loginModalOpen && (
        <ProductLoginModal
          loginModalOpen={loginModalOpen}
          loginModalClose={handleLoginModal}
          showQuantityText={showQuantityText}
          productToBeAdded={productToBeAdded}
          onQuantityUpdate={() => setQuantity(1)}
          item={item}
          recipeName={recipeName}
          storeId={storeID}
          isGlobalSearch={isGlobalSearch}
          setDropDown={setDropDown}
        />
      )}
    </>
  );
};

function areEqual(prevProps: any, nextProps: any) {
  return prevProps.item?.articleNumber === nextProps.item?.articleNumber;
}
export default React.memo(OfferCard, areEqual);