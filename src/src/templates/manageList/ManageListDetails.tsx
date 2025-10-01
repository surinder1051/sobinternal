"use client";
import React from "react";
import debounce from "lodash/debounce";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  Box,
  BreadcrumbProvider,
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  Container,
  Text,
  Row,
  Columns,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Button,
  Checkbox,
  Input,
  Toast,
  Card,
} from "@dxp-feed/ui";
import {
  useAppDispatch,
  useAppSelector,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import Link from "@/components/Link";
import OfferCard from "@/components/OfferCard";
import AnimatedQuantityButton from "@/components/QuantityButton";
import {
  addOrUpdateListItemsToCart,
  // getListItemsAction,
  // updateShoppedItem,
} from "@/utils/redux/shoppingList/actions";
// import { RootState } from "@/utils/redux/store";
import {
  renameCustomMangementList,
  setCustomManageList,
} from "@/utils/redux/shoppingList";
import { InputData, ShoppingListItem } from "@/utils/types/manageList";
import Loader from "@/components/Loader";
import ManageListModals from "./ManageListModals";
import OfferAdded from "../offers/OfferAdded";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import ManageListScenePlusMain from "./ScenePlus/ManageListScenePlusMain";
import { setMessages } from "@/utils/redux/recipes/recipeSlice";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import { Product } from "@/utils/types/product";
import { fetchDataWithFallback } from "@/lib/indexedDb/product";
import { setShoppingListPageData } from "@/utils/redux/ManagelListingSlice";
import { dataLayerProductViewList } from "@/helpers/dataLayer";
import ClientSidePagination from "@/components/Pagination/ClientSidePagination";
import { useLogin } from "@/helpers/useCommonFunctions";
// import page from "@/app/[locale]/(root)/local-supplier/page";

export default function ManageListDetails({
  shoppingAemData,
  disclaimerData,
}: {
  shoppingAemData: Record<string, any>;
  disclaimerData: any;
}) {
  const {
    loggedIn: userLoggedIn,
    uid: Uid,
    scene,
    isLoading,
  } = useAppSelector((state) => state.gigyaslice);

  const { loadLogin } = useLogin();
  const shoppingListAemData =
    disclaimerData?.payload?.data?.shoppingListModelList;
  const listActionDropdown =
    shoppingListAemData?.items?.[0]?.listActionDropdown;
  // const [sortedListing, setSortedListing] = useState<SortedListing>({});

  const [loader, setLoader] = useState(!!userLoggedIn);
  const [isInfoVisible, setIsInfoVisible] = useState(true);
  const shoppingList: any = useAppSelector((state) => state?.shoppingListSlice);

  const [isOpen, setIsOpen] = useState(false);

  const openDialog = () => {
    setIsOpen(true);
  };
  const closeDialog = () => setIsOpen(false);
  // const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [inputData, setInputData] = useState<InputData>({});
  const [productList, setProductList] = useState<Product[]>([]);

  const [itemName, setItemName] = useState<string>("");
  const [isButtonClicked, setIsButtonClicked] = useState(false);

  const [checkedProductIds, setCheckProductIds] = useState<InputData[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [recordsPerPage, setRecordsPerPage] = useState(20);
  console.log("checkedProductIds", checkedProductIds);
  const totalRecords = productList.length; // Example: 200
  const startIndex = (currentPage - 1) * recordsPerPage;
  const endIndex = startIndex + recordsPerPage;

  const paginatedData = productList.slice(startIndex, endIndex);
  const dispatch = useAppDispatch();
  const metaName = inputData?.meta
    ? typeof inputData.meta === "string"
      ? JSON.parse(inputData.meta).name
      : inputData.meta.name
    : "";
  const [isSortVisible, setIsSortVisible] = useState(false);
  const [openModalType, setOpenModalType] = useState({
    status: false,
    type: "",
    listId: "",
  });
  const { storeID } = useStoreDetails();
  const [isProductForPrint, setisProductForPrint] = useState({
    status: false,
    message: "",
  });

  const [error, setError] = useState(false);
  const [message, setmessage] = useState("");
  const [customListLength, setCustomListLength] = useState(false);
  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const [pendingItems, setPendingItems] = useState<Set<string>>(new Set());
  const [isAllProductCapture, setIsAllProductCapture] = useState(false);
  const [lastSentItems, setLastSentItems] = useState<Set<string>>(new Set());
  const [shopingListView, setShopingListView] = useState(true);
  const [removeProductItem, setRemoveProductItem] = useState(false);
  const [isAddButtonClicked, setAddIsButtonClicked] = useState(false);
  const [isCustomItemDelete, setIsCustomItemDelete] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  const gigyaToken = useGigyaAccountInfo();

  useEffect(() => {
    if (disclaimerData) {
      dispatch(setShoppingListPageData(disclaimerData));
    }
  }, []);

  useEffect(() => {
    if (storeID) fetchProductData();
  }, [
    shoppingList?.shoppingListProducts?.products?.length,
    storeID,
    // JSON.stringify(
    //   shoppingList?.shoppingListProducts?.products?.map(
    //     (item: any) => item.item_id
    //   ) ?? []
    // ),
  ]);

  useEffect(() => {
    const shoppingArray = filteredArray(
      checkedProductIds,
      shoppingList?.shoppingListProducts
    );
    if (shoppingArray?.length == 0) {
      setRemoveProductItem(false);
    }
    setCheckProductIds(shoppingArray);
  }, [shoppingList?.shoppingListProducts]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isOpen) {
      timer = setTimeout(() => {
        setIsOpen(false);
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [isOpen]);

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

  useEffect(() => {
    if (shoppingList?.shoppingListProducts?.products?.length > 0) {
      setVisibleItems(new Set());
      setPendingItems(new Set());
      setIsAllProductCapture(false);
      setLastSentItems(new Set());
    }
  }, [shoppingList?.shoppingListProducts?.products?.length]);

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
          item_list_id: "9",
          item_list_name: "Shopping List - Products",
          items: products,
        },
      });
      setLastSentItems((prev) => new Set([...prev, ...newItems]));
    }
    if (
      visibleItems.size === shoppingList?.shoppingListProducts?.products.length
    ) {
      setIsAllProductCapture(true);
    }
  }, [
    visibleItems,
    isAllProductCapture,
    shoppingList?.shoppingListProducts?.products.length,
    lastSentItems,
  ]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const fetchProductData = async () => {
    try {
      setLoader(true);
      const articleIds = shoppingList?.shoppingListProducts.products
        .filter(
          (item: ShoppingListItem) =>
            (item?.quantity ?? 0) > 0 && item?.item_id !== ""
        )
        .map((item: ShoppingListItem) => item);

      if (!articleIds || articleIds.length === 0) {
        setProductList([]); // Clear product list if no items
        // setSortedListing({}); // Clear sorted list too
        setLoader(false);
        return;
      }

      const itemIds = articleIds.map((item: { item_id: any }) =>
        String(item.item_id?.split("_").slice(0, 2).join("_"))
      );
      const finalProducts = await fetchDataWithFallback(itemIds);

      if (finalProducts) {
        setProductList(finalProducts); // Only set the product list here
        // NO sortList(finalProducts); here
      } else {
        setProductList([]);
      }
    } catch (error) {
      console.error("Error in fetchProductData:", error);
      setProductList([]); // Handle errors by clearing the list
    } finally {
      setTimeout(() => {
        setLoader(false);
      }, 1000);
    }
  };

  const filteredArray = (
    firstArray: any[],
    secondArray: { products: any[]; custom: any[] }
  ) => {
    return firstArray.filter((item) => {
      if (item.product_type === "Product") {
        return secondArray.products.some(
          (product) =>
            product.item_id?.split("_").slice(0, 2).join("_") == item.item_id
        );
      } else if (item.product_type === "Custom") {
        return secondArray.custom.some(
          (customItem) => customItem.id == item.id
        );
      }
      return false;
    });
  };

  const handleClose = () => {
    // setIsAddModalOpen(false);
    setItemName("");
    setMessages("");
    // setMoveObject({ message: "", type: "" });
    setError(false);
    // setIsMoveToast(false);
    setOpenModalType({ status: false, type: "", listId: "" });
  };
  const [isQuantityClicked, setIsQuantityClicked] = useState(false);

  const handleEditOpen = (item: any) => {
    setInputData(item);
    setItemName("");
    setError(false);
    setIsEditModalOpen(true);
  };
  const handleEditClose = () => {
    setIsEditModalOpen(false);
    setItemName("");
    setError(false);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    handleCustomLimit(false);

    const value = event.target.value;
    const listNameExists = shoppingList?.shoppingListProducts?.custom?.find(
      (item: any) => {
        const itemName = item.meta ? JSON.parse(item.meta) : "";

        return itemName.name == value?.trim();
      }
    );
    const wordCount = value.trim().length;

    const regex = /^[\p{L}\p{N}\s]*$/u;

    if (listNameExists) {
      setError(true);
      setmessage("List with same name exists! Try another name.");
    } else if (wordCount > 0 && !regex.test(value.trim())) {
      setError(true);
      setmessage("Enter a valid input.");
    } else if (wordCount >= 100) {
      setError(true);
      setmessage("Character count should be less than 100 characters!");
    } else {
      setError(false);
    }
    setItemName(event.target.value);
  };
  const handleCustomLimit = (isLimit: boolean) => {
    setCustomListLength(isLimit);
  };
  const addItemToList = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setAddIsButtonClicked(true);
      const data = {
        product_type: "Custom",
        quantity: 1,
        meta: JSON.stringify({ name: itemName }),
        item_id: !userLoggedIn ? Date.now().toString() : "0",
        id: !userLoggedIn ? Number(Date.now().toString()) : 0,
        updated_at: new Date(),
        created_at: new Date(),
      };

      const customListlength =
        shoppingList?.shoppingListProducts?.custom.length +
        shoppingList?.shoppingListProducts?.products.length;
      if (customListlength >= 200) {
        handleCustomLimit(true);
        handleClose();
        return;
      } else {
        handleCustomLimit(false);
      }
      if (!userLoggedIn) {
        dispatch(
          setCustomManageList({
            userToken: "",
            items: [data],
          })
        );
      } else {
        const userResponse = await gigyaToken();
        if (userResponse.idToken) {
          const payload = {
            userToken: userResponse.idToken,
            items: [data],
            storeId: storeID,
          };
          dispatch(addOrUpdateListItemsToCart(payload));
        }
      }
      handleClose();
      setItemName("");
    } catch (error) {
    } finally {
      setAddIsButtonClicked(false);
    }
  };

  useEffect(() => {
    const totalPages = Math.max(1, Math.ceil(totalRecords / recordsPerPage));
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [totalRecords, recordsPerPage, currentPage]);

  const handleCustomDeletion = (isdelete: boolean) => {
    setIsCustomItemDelete(isdelete);
  };
  const debouncedAddToCart = useCallback(
    debounce(async (data, delType) => {
      try {
        setIsButtonClicked(true);
        if (!userLoggedIn) {
          dispatch(
            renameCustomMangementList({
              items: data,
              storeId: storeID,
            })
          );
          if (delType == "removeAll") {
            handleCustomDeletion(true);
          }
          setIsQuantityClicked(false);
        } else {
          const userResponse = await gigyaToken();
          if (data.length > 0 && userResponse.idToken) {
            const payload = {
              userToken: userResponse.idToken,
              items: data,
              storeId: storeID,
            };
            const response = await dispatch(
              addOrUpdateListItemsToCart(payload)
            );
            if (
              response?.type == "add_or_update_list_to_cart/fulfilled" &&
              response?.payload?.deleteItemIds?.length > 0 &&
              delType == "removeAll"
            ) {
              handleCustomDeletion(true);
            }
          }
        }
        handleEditClose();
      } catch (error) {
        console.log("Error: ", error);
      } finally {
        setCheckProductIds([]);
        setRemoveProductItem(false);
        setIsButtonClicked(false);
        setTimeout(() => {
          handleCustomDeletion(false);
        }, 800);
      }
    }, 800),
    [shoppingList?.shoppingListProducts?.custom, isButtonClicked, storeID]
  );

  const updateListItem = useCallback(
    (data, type) => {
      console.log("data", data);
      debouncedAddToCart(data, type);
    },
    [debouncedAddToCart, inputData]
  );

  const handlePrintToast = async (val: boolean, message: string) => {
    setisProductForPrint({
      status: val,
      message: message,
    });
  };
  const handleListAction = async (actionType: string, id: string) => {
    try {
      if (
        actionType == "print" &&
        shoppingList?.shoppingListProducts.custom.length == 0 &&
        productList.length == 0
      ) {
        await handlePrintToast(true, "No products found.");
      } else {
        setisProductForPrint({
          status: false,
          message: "",
        });
        setOpenModalType({
          status: true,
          type: actionType,
          listId: id,
        });
      }
    } catch (error) {
      console.log("Error", error);
    } finally {
      setTimeout(async () => {
        if (actionType == "print") {
          setOpenModalType({ status: false, type: "", listId: "" });
          await handlePrintToast(false, "");
        }
      }, 1000);
    }
  };

  const handleCloseError = () => {};

  let customTotalQuantity = shoppingList?.shoppingListProducts?.custom?.reduce(
    (sum: number, item: { quantity: number }) => sum + item?.quantity,
    0
  );

  // const shouldShowMoveButton =
  //   userLoggedIn &&
  //   managementListData?.itemsList?.length !== 1 &&
  //   listName !== "Favourites" &&
  //   (managementListData?.itemsList?.length !== 2 ||
  //     favouriteList?.listName !== "Favourites");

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

  // Button configuration array
  const ShoppingListButtonConfigs = [
    // {
    //   id: 'add',
    //   icon: 'icon-plus',
    //   text: listActionDropdown?.[0] || 'Add Custom List',
    //   ariaLabel: 'Click here to Add Custom List',
    //   onClick: () => {
    //     // Add your custom logic here
    //     handleOpen()
    //   }
    // },
    {
      id: "download",
      icon: "icon-save-file",
      mobCount: "",
      text: listActionDropdown?.[3] || "Download List",
      ariaLabel: "Download List",
      onClick: () => {
        handleListAction("print", shoppingList?.listId);
      },
      className: "md:min-w-[165px]",
    },
    {
      id: "remove",
      icon: "icon-trash",
      mobCount:
        listActionDropdown?.[2] ||
        (removeProductItem ? `${checkedProductIds.length}` : ""),
      text: listActionDropdown?.[2] || "Remove Items",
      ariaLabel: "Remove Items",
      disabled:
        shoppingList?.shoppingListProducts?.products.length === 0 &&
        shoppingList?.shoppingListProducts?.custom.length === 0,
      className: `md:min-w-[168px] ${
        removeProductItem && checkedProductIds.length > 0
          ? 'delete-item-btn bg-brandSecondary hover:bg-brandSecondary focus:bg-brandSecondary border-brandSecondary hover:border-grey350 focus:border-grey350 text-brandWhite before:bg-brandWhite hover:text-brandBlack focus:text-brandBlack [&>[class*="icon"]]:text-brandWhite [&>[class*="icon"]]:hover:text-brandSecondary [&>[class*="icon"]]:focus:text-brandSecondary md:min-w-[168px]'
          : 'remove-item-btn'}`, // TODO - Need to add class for disabled function to prevent the hover effect
    onClick: () => {
      if (removeProductItem && checkedProductIds.length > 0) {
        updateListItem(checkedProductIds, "removeAll")
      }
      setRemoveProductItem((prev)=> !prev);
      
    }
  }
];

  const handleCloseInfo = () => {
    setIsInfoVisible(false);
  };

  const handleChange = (ele: any, type: string) => {
    // Build the new item object
    const newItem = {
      ...ele,
      item_id:
        type === "Product"
          ? `${ele?.articleNumber}_${ele?.uom}`
          : !userLoggedIn
            ? ele.item_id
            : ele.id,
      quantity: 0,
      id: type != "Product" ? Number(ele?.id) : 0,
      product_type: type == "Product" ? "Product" : "Custom",
    };
    console.log("newItem", newItem, type);
    setCheckProductIds((prev: any[]) => {
      // Check if this item_id already exists in prev
      const exists = prev.some((item) => item.item_id === newItem.item_id);

      if (exists) {
        // Remove it
        return prev.filter((item) => item.item_id !== newItem.item_id);
      } else {
        // Add it
        return [...prev, newItem];
      }
    });
  };

  const handleSelectAll = (
    { products, custom }: { products: any[]; custom: any[] },
    isChecked: boolean
  ) => {
    if (isChecked) {
      // Merge products + custom into one array
      const allItems = [...products, ...custom].map((item) => ({
        ...item,
        item_id:
          item?.product_type == "Product"
            ? item?.item_id?.split("_").slice(0, 2).join("_")
            : !userLoggedIn
              ? item?.item_id
              : item?.id,
        id:
          item?.product_type != "Product"
            ? !userLoggedIn
              ? item?.item_id
              : Number(item?.id)
            : 0,
        quantity: 0,
      }));
      setCheckProductIds(allItems);
      setRemoveProductItem(true);
    } else {
      // Unselect all
      setCheckProductIds([]);
      setRemoveProductItem(false);
    }
  };
  useEffect(() => {
    const intervalId = setInterval(() => {
      const alertBarElement = document.getElementById("alert-bar");
      if (alertBarElement) {
        setIsSticky(true);
        clearInterval(intervalId);
      }
    }, 1000);

    const timeoutId = setTimeout(() => {
      clearInterval(intervalId);
    }, 5000);

    return () => {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
    };
  }, []);
  return (
    <>
      {!isLoading ? (
      <>
        <Container className="lg:pb-8 pb-[26px] px-6 2md:px-12 !max-w-[1536px] shoppingListPg">
          {shoppingList?.isError ? (
            <Toast
              message={
                <Box as="div" className="text-[14px]">
                  {shoppingList?.errorMessage?.[0]?.message
                    ? shoppingList?.errorMessage?.[0]?.message
                    : shoppingList?.errorMessage}
                </Box>
              }
              bgColor={"error"}
              position="top"
              onClose={handleCloseError}
              autoCloseDuration={1000}
              closeButton={
                <Text
                  as="span"
                  className="demo-icon icon-close text-[14px]"
                ></Text>
              }
              className="font-normal flex z-[9999] w-[90%] md:w-[600px] lg:w-auto"
            />
          ) : null}

          {customListLength ? (
            <Toast
              message={
                <Box as="div" className="text-[14px]">
                  {"Maximum limit is 200 for shopping list. "}
                </Box>
              }
              bgColor={"error"}
              position="top"
              onClose={handleCloseError}
              autoCloseDuration={1000}
              closeButton={
                <Text
                  as="span"
                  className="demo-icon icon-close text-[14px]"
                ></Text>
              }
              className="font-normal flex z-[9999] w-[90%] md:w-[600px] lg:w-auto"
            />
          ) : null}

          {isProductForPrint.status ? (
            <Toast
              message={
                <Box as="div" className="text-[14px]">
                  {isProductForPrint?.message}
                </Box>
              }
              bgColor={"error"}
              position="top"
              onClose={handleCloseError}
              autoCloseDuration={1000}
              closeButton={
                <Text
                  as="span"
                  className="demo-icon icon-close text-[14px]"
                ></Text>
              }
              className="font-normal flex z-[9999] w-[90%] md:w-[600px] lg:w-auto"
            />
          ) : null}

          {isCustomItemDelete ? (
            <Toast
              message={
                <Box as="div" className="text-[14px]">
                  {"Selected items deleted successfully. "}
                </Box>
              }
              bgColor={"success"}
              position="top"
              onClose={handleCloseError}
              autoCloseDuration={2000}
              closeButton={
                <Text
                  as="span"
                  className="demo-icon icon-close text-[14px]"
                ></Text>
              }
              className="font-normal flex z-[9999] w-[90%] md:w-[600px] lg:w-auto"
            />
          ) : null}

          <Row>
            <Columns className="col-12">
              <BreadcrumbProvider separator="/">
                <Breadcrumb className="py-4 w-full">
                  <BreadcrumbList className="[&_li:>span]:underline [&_li:last-child>a]:font-bold [&_li:last-child>a]:no-underline flex-wrap">
                    <BreadcrumbItem>
                      <BreadcrumbLink href={"/"}>Home</BreadcrumbLink>
                      <BreadcrumbSeparator />
                    </BreadcrumbItem>
                    <BreadcrumbItem>
                      <Text as="span" className="font-bold break-all">
                        Shopping List
                      </Text>
                    </BreadcrumbItem>
                  </BreadcrumbList>
                </Breadcrumb>
              </BreadcrumbProvider>
            </Columns>

            <Columns className="lgs:w-[calc(100%-320px-1.5rem)] 2lg:w-[calc(100%-398px-1.5rem)] col-12 px-3 relative">
              {!userLoggedIn && isInfoVisible && (
                <>
                  <Card
                    className={`!shadow-cardShadow 4xs:p-4 md:mt-6 p-2 bg-[#FFD8D8] w-full ${isSticky ? "lg:top-[188px] md:top-[238px] top-[268px]" : "lg:top-[140px] md:top-[190px] top-[195px]"} mb-6 sticky z-[11]`}
                  >
                    <Box as="div" className="flex items-start  4xs:gap-3 gap-1">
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
                            Looks like you’re logged out
                          </Text>
                          <Button
                            variant="icon"
                            onClick={handleCloseInfo}
                            className="text-gray-600 hover:text-gray-800 transition-colors p-0 ml-auto absolute right-2 top-2"
                            aria-label="Close notification"
                          >
                            <Text
                              as="span"
                              className="demo-icon icon-close text-body w-6 h-6 flex items-center justify-center"
                            ></Text>
                          </Button>
                        </Box>
                        <Text
                          as="p"
                          className="mt-[9.5px] w-full text-body text-left"
                        >
                          <Button
                            className="text-body text-brandBlack font-bold underline rounded-none"
                            onKeyDown={(e: any) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                loadLogin("login");
                              }
                            }}
                            onClick={() => loadLogin("login")}
                            variant="icon"
                            size="none"
                            aria-label="Sign In"
                          >
                            Sign In
                          </Button>
                          <Text as="span" className="ml-1">
                            to keep your shopping list saved and come back to it
                            anytime.
                          </Text>
                        </Text>
                      </Box>
                    </Box>
                  </Card>
                </>
              )}
              <Box as="div" className="bg-brandWhite mb-1" role="contentinfo">
                <Box
                  as="div"
                  className="pb-4 flex items-center justify-between relative  max-2lg:pb-5 max-2lg:mb-6"
                >
                  <Text
                    as="h1"
                    className="text-3xl max-3xs:text-xl text-brandBlack font-bold font-raleway mb-2 break-all pr-3 capitalize"
                  >
                    Shopping List
                  </Text>
                  <Box as="div" className="flex gap-2">
                  {((shoppingList?.shoppingListProducts?.products?.length || 0) + (shoppingList?.shoppingListProducts?.custom?.length || 0)) > 0 &&
                    <Box
                      as="div"
                      className="flex items-center min-w-[48px] h-auto justify-center max-2lg:absolute max-2lg:left-3 max-2lg:bottom-0"
                    >
                      <Checkbox
                        id="checkbox-select-all"
                        onChange={(e) => {
                          handleSelectAll(
                            {
                              products:
                                shoppingList?.shoppingListProducts?.products ||
                                [],
                              custom:
                                shoppingList?.shoppingListProducts?.custom ||
                                [],
                            },
                            e.target.checked
                          );
                        }}
                        disabled={
                          shoppingList?.shoppingListProducts?.products.length +
                            shoppingList?.shoppingListProducts?.custom.length ==
                          0
                        }
                        checked={(() => {
                          const allItems = [
                            ...(shoppingList?.shoppingListProducts?.products ||
                              []),
                            ...(shoppingList?.shoppingListProducts?.custom ||
                              []),
                          ];
                          if (allItems.length == 0) return false;
                          if (checkedProductIds?.length < allItems.length)
                            return false;
                          if (checkedProductIds?.length == allItems.length)
                            return true;
                        })()}
                      />
                      <label
                        htmlFor={"checkbox-select-all"}
                        className="text-body text-brandBlack cursor-pointer mx-2"
                      >
                        Select All Items
                      </label>
                    </Box>
                  }
                    {ShoppingListButtonConfigs.map((config) => (
                      <Box as="div" className="relative z-[1]" key={config.id}>
                        <>
                          <Button
                            key={config.id}
                            className={`group ${config?.disabled ? "" : '[&>[class*="icon"]]:text-brandSecondary [&>[class*="icon"]]:focus:text-white [&>[class*="icon"]]:hover:text-white'} ${config?.disabled ? "hover:text-brandBlack focus:text-brandBlack" : ""} text-body text-brandBlack font-normal w-[40px] md:w-auto h-[40px] border-grey350 border-solid border-[1px] py-[10px] px-4 rounded-[48px] ${config?.className}`}
                            onClick={config.onClick}
                            aria-label={config.ariaLabel}
                            variant="outline"
                            size="none"
                            disabled={config?.disabled}
                          >
                            <Text
                              as="span"
                              className={`${config.icon} text-[18px]`}
                            />
                            <Text
                              as="span"
                              className="ml-3 hidden md:block text-body"
                            >
                              {config.text}
                            </Text>
                          </Button>
                          {config.mobCount && (
                            <Text
                              as="span"
                              className={`${config.mobCount > 99 ? "w-[33px] right-[-12px]" : "w-[22px] right-[-6px]"} z-[2] absolute bg-brandSecondary text-brandWhite border-[2px] border-brandWhite rounded-full inline-flex items-center justify-center top-[-8px] block text-[11px] font-bold h-[22px]`}
                            >
                              {config.mobCount > 99 ? "99+" : config.mobCount}
                            </Text>
                          )}
                        </>
                      </Box>
                    ))}

                    {/* {removeProductItem && (
                    <Checkbox
                    id="checkbox-select-all"
                    onChange={(e) => {
                      const isChecked = e.target.checked;
                      handleSelectAll(
                        {
                          products: shoppingList?.shoppingListProducts?.products || [],
                          custom: shoppingList?.shoppingListProducts?.custom || [],
                        },
                        isChecked
                      );
                    }}
                    checked={
                      (shoppingList?.shoppingListProducts?.products?.length > 0 ||
                        shoppingList?.shoppingListProducts?.custom?.length > 0) &&
                      [...(shoppingList?.shoppingListProducts?.products || []),
                       ...(shoppingList?.shoppingListProducts?.custom || [])].every((item: any) =>
                        checkedProductIds.some(
                          (i) => i.item_id === String(item?.id || `${item?.articleNumber}_${item?.uom}`)
                        )
                      )
                    }
                  />
                  
                )}              */}
                  </Box>
                  <ManageListModals
                    openModalType={openModalType}
                    shoppingList={shoppingList}
                    userLoggedIn={userLoggedIn}
                    Uid={Uid}
                    sortedListing={[productList]}
                  />
                </Box>
                <Accordion defaultActiveKey="1" multiplePanelOpen={true}>
                  <AccordionItem
                    id="1"
                    className='mt-1 border-b-2 border-grey350 [&[data-open="false"]>div]:opacity-0 [&[data-open="false"]>div]:invisible'
                  >
                    <AccordionHeader
                      id="1"
                      className='sm:!px-0 [&>span:first-child]:w-full [&>span:first-child]:flex  border-grey250  [&[aria-expanded="false"]]:border-b-2 sm:mx-0 -mx-6 !px-6 w-screen sm:w-full py-[15px]'
                    >
                      <Text
                        as="div"
                        className="text-base text-brandBlack font-bold"
                      >
                        {shoppingListAemData?.items?.[0]?.customListHeading ||
                          "Custom List Items"}
                      </Text>
                      <Text
                        as="span"
                        className="text-body text-brandBlack font-normal ml-auto flex items-center"
                      >
                        {customTotalQuantity}{" "}
                        {shoppingListAemData?.items?.[0]?.itemLabel || "item"}
                        {customTotalQuantity > 1 ? "s" : ""}
                      </Text>
                    </AccordionHeader>
                    <AccordionPanel
                      id="1"
                      className="[&>div]:p-0 overflow-visible pt-4 border-t-2 border-grey250 "
                    >
                      <form
                        onSubmit={(e) => addItemToList(e)}
                        className="mb-5 flex flex-wrap items-center max-2xs:gap-3"
                      >
                        <Input
                          type="text"
                          placeholder="e.g. Honeycrisp"
                          value={!isEditModalOpen ? itemName : ""}
                          className="flex-1 rounded-md focus:ring-2 focus:ring-blue-500 2xs:mr-4 max-2xs:min-w-full px-4 py-1 min-h-14 border-grey350"
                          onChange={handleInputChange}
                        />
                        <Button
                          variant="primary"
                          type="submit"
                          disabled={
                            isEditModalOpen ||
                            isAddButtonClicked ||
                            removeProductItem ||
                            error ||
                            itemName.trim().length == 0
                          }
                          className={`[&:disabled]:text-brandBlack  [&:disabled]:hover:text-brandBlack text-brandSecondary font-normal text-body min-w-[70px] text-right text-white hover:text-brandSecondary`}
                          aria-label="Add new item"
                          id="add_new_Cutom_list_item"
                        >
                          <Box
                            as="span"
                            className="icon-plus text-[12px] mr-[11px] inline-flex justify-center text-inherit"
                          ></Box>
                          {shoppingListAemData?.items?.[0]
                            ?.customListAddButton || "Add Item"}
                        </Button>
                        {error && !isEditModalOpen && (
                          <p className="text-red-500 text-sm w-full pt-1">
                            {message}
                          </p>
                        )}
                      </form>

                    <Box as="div"
                      className={`w-full border-t-2 border-grey250 bottom-0 max-h-[380px] overflow-y-scroll custom-scroll ${shoppingList?.shoppingListProducts?.custom?.length <= 5 ? "!pr-0" : ""}`}
                    >
                        {shoppingList?.shoppingListProducts.custom
                          ?.slice() // clone to avoid mutating original array
                          ?.sort(
                            (a: any, b: any) =>
                              new Date(b.created_at).getTime() -
                              new Date(a.created_at).getTime()
                          )
                          .map((item: any, index: any) => {
                            const isCustomItemExist = checkedProductIds?.some(
                              (checkedItem) =>
                                userLoggedIn
                                  ? checkedItem.item_id == item?.id
                                  : checkedItem.item_id == item?.item_id
                            );
                            return (
                              <Box
                                as="div"
                                key={`${item?.id}`}
                                className="border-b-2 border-grey250 flex flex-wrap items-center"
                              >
                                <Box className="w-[calc(100%-180px)] py-3">
                                  <Text as="div" className="flex items-center">
                                    {/* {removeProductItem && ( */}
                                      <Box
                                        as="div"
                                        className={`${removeProductItem ? "min-w-[48px] w-auto  opacity-1" : "w-[0px] opacity-0"} flex items-center h-auto justify-center transition-[width] duration-800 ease-in-out`}
                                      >
                                        <Checkbox
                                          onChange={() =>
                                            handleChange(item, "Custom")
                                          }
                                          checked={isCustomItemExist}
                                          id={`checkbox-${item?.item_id}`}
                                          className=""
                                        />
                                      </Box>
                                    {/* )} */}
                                    <label
                                      htmlFor={`checkbox-${item?.item_id}`}
                                      className="text-body text-brandBlack peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer break-all md:pr-2 pr-1"
                                    >
                                      {item.meta && JSON.parse(item.meta).name}
                                    </label>
                                  </Text>
                                </Box>
                                <Box className="w-[180px] py-3">
                                  <Box
                                    as="div"
                                    className="flex justify-end items-center gap-2"
                                  >
                                    <Box
                                      as="div"
                                      className="text-brandSecondary min-w-[48px] h-[48px] flex justify-center items-center max-2xs:gap-2"
                                    >
                                      <Button
                                        className="rounded-none min-w-[20px]"
                                        onClick={() => handleEditOpen(item)}
                                        aria-label="Edit Icon"
                                        variant="icon"
                                        size="none"
                                      >
                                        <Box
                                          as="span"
                                          className="icon-edit text-brandBlack text-[20px] cursor-pointer"
                                        ></Box>
                                      </Button>
                                      <AnimatedQuantityButton
                                        // onDeleteBtnClick={() =>
                                        //   handleDeleteClick(
                                        //     userLoggedIn
                                        //       ? Number(item?.id)
                                        //       : item?.itemId
                                        //   )
                                        // }
                                        isFullView={true}
                                        productQuantity={
                                          item.quantity
                                            ? item.quantity
                                            : inputData?.quantity
                                        }
                                        isBtnOutline={true}
                                        className="max-2xs:ml-1 ml-4"
                                        clickCallbackHandler={(quantity) => {
                                          setInputData({ ...item, quantity });
                                          updateListItem(
                                            [
                                              {
                                                id: Number(item?.id),
                                                item_id: userLoggedIn
                                                  ? "0"
                                                  : item?.item_id,
                                                quantity: quantity,
                                                meta: item?.meta,
                                                product_type: "Custom",
                                              },
                                            ],
                                            "singleRemove"
                                          );

                                          setIsQuantityClicked(true);
                                        }}
                                      />
                                    </Box>
                                  </Box>
                                </Box>
                              </Box>
                            );
                          })}
                      </Box>
                    </AccordionPanel>
                  </AccordionItem>
                </Accordion>

                <Box as="div">
                  {shoppingList?.shoppingListProducts?.products.length == 0 &&
                    productList?.length == 0 &&
                    shoppingList?.shoppingListProducts?.custom.length == 0 && (
                      <Box
                        as="div"
                        className="!pt-6 md:!pt-12 lg:!pt-[40px] pb-6 md:pb-12 lg:pb-8 text-center"
                      >
                        <Box as="div" className="flex justify-center">
                          <Text
                            as="span"
                            className="icon-folder text-[46.67px] text-brandSecondary"
                          />
                        </Box>
                        <Box as="div" className="mt-4">
                          <Text
                            as="p"
                            className="font-primaryFont text-base text-black font-bold"
                          >
                            You currently don’t have any items in your shopping
                            list.
                          </Text>
                          <Text as="p" className="text-body text-black mt-2">
                            To build your shopping list, start browsing products
                            by clicking on the button below.
                          </Text>
                        </Box>
                        <Box as="div" className="mt-6">
                          <Button
                            asChild
                            variant="primary"
                            className="font-normal !text-body w-full 2xs:w-auto  max-w-[164px] max-h-10"
                          >
                            <Link
                              className="py-[9.5px] px-6 !text-body text-brandWhite"
                              href={"/products"}
                              aria-label={"Browse Products"}
                            >
                              Browse Products
                            </Link>
                          </Button>
                        </Box>
                      </Box>
                    )}
                </Box>

                <Row className="mt-6 mb-4 gap-4">
                  {!loader &&
                  shoppingList?.shoppingListProducts?.products.length > 0 &&
                  productList?.length > 0
                    ? paginatedData.map((ele, itemIndex) => {
                        const isItemexists = checkedProductIds?.some(
                          (item) =>
                            item.item_id == ele?.articleNumber + "_" + ele?.uom
                        );
                        return (
                          <Columns
                            className={`${shopingListView ? "w-full px-3 flex items-center gap-4" : "!px-0 !max-w-[220px] xs:!min-w-[204px] 3xs:w-[calc(50%-12px)] w-full [&>a]:py-0"}`}
                            key={ele.objectID}
                          >
                            {removeProductItem && (
                              <Checkbox
                                className="min-w-[18px]"
                                checked={isItemexists}
                                onChange={() => handleChange(ele, "Product")}
                              />
                            )}

                            <OfferCard
                              isShopingView={true}
                              item={
                                userLoggedIn
                                  ? {
                                      ...ele,
                                      objectID: ele.objectID.toString(),
                                    }
                                  : ele
                              }
                              isShopped={true}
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
                              listId={Number(shoppingList?.listId)}
                              recipeName=""
                              displayedFrom={"shoppingListPage"}
                              onVisibilityChange={handleVisibilityChange}
                              viewItemList={"Shopping List - Products"}
                              viewItemListId={"9"}
                              itemPosition={itemIndex + 1}
                            />
                          </Columns>
                        );
                      })
                    : loader && (
                        <Box
                          as="div"
                          className="flex flex-col gap-4 w-full px-3"
                        >
                          {Array.from(
                            { length: paginatedData?.length || 5 },
                            (_, index) => (
                              <ShopingCardSkeleton key={index} />
                            )
                          )}
                        </Box>
                      )}
                </Row>
                {!loader &&
                  shoppingList?.shoppingListProducts?.products.length > 5 &&
                  productList?.length > 5 &&
                  paginatedData.length !== 0 && (
                    <ClientSidePagination
                      totalRecords={totalRecords}
                      recordsPerPage={recordsPerPage}
                      currentPage={currentPage}
                      onPageChange={(page) => {
                        setCurrentPage(page);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      onRecordsPerPageChange={(size) => {
                        setRecordsPerPage(size);
                        setCurrentPage(1); // Reset to first page when size changes
                      }}
                    />
                  )}
              </Box>
              <OfferAdded Uid={Uid} scene={scene} openDialog={openDialog}/>
              {/* {!userLoggedIn && (
              <Box as="div" className="w-full">
                <PopularSliderSection
                  {...NO_FILTERED_RESULTS_PROP_FOR_POPULAR_PRODUCTS_SLIDER}
                />
              </Box>
            )} */}
            </Columns>

            {/* Right side Bar */}
            <ManageListScenePlusMain shoppingAemData={shoppingAemData} />

            {/* Here Close */}
          </Row>
        </Container>

        {/* Edit Item Modal */}
        <Dialog
          isOpen={isEditModalOpen}
          onClose={handleEditClose}
          className="px-0 max-w-[432px] md:max-w-[464px] mx-5 py-4"
        >
          <DialogHeader className="items-start px-6">
            <Text
              as="h2"
              className="text-base font-bold text-grey750 max-w-[240px]"
            >
              <label htmlFor="addItemInput">
                {shoppingListAemData?.items?.[0]?.editListItemLabel ||
                  "Edit Custom Item"}
              </label>
            </Text>
            <Button
              className="text-grey950 font-bold text-lg rounded-none min-w-6 justify-center items-start relative -right-1 -top-1 h-6 w-6"
              onClick={handleEditClose}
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
          <DialogBody className="px-6 py-4">
            <Box
              as="label"
              htmlFor="editItemInput"
              className="text-body text-brandBlack font-normal"
            >
              {shoppingListAemData?.items?.[0]?.itemNameLabel || "Item Name"}
            </Box>
            <Input
              id="editItemInput"
              name="editItemInput"
              type="text"
              placeholder="Item name"
              defaultValue={metaName}
              onChange={(e) => {
                // setInputData({ ...inputData, name: e.target.value } as InputData)
                setInputData((prevItem) => ({
                  ...prevItem,
                  meta: JSON.stringify({ name: e.target.value }), // Convert back to string
                }));
                handleInputChange(e);
              }}
              className="w-full h-14 border-grey350 rounded py-1"
              autoComplete="off"
              maxLength={100}
            />
            {error && <p className="text-red-500 text-sm">{message}</p>}

            {/* <AnimatedQuantityButton
            isFullView={true}
            productQuantity={Number(inputData?.quantity)}
            disabledDelete={true}
            className="mt-4"
            clickCallbackHandler={(quantity) => {
              setInputData({ ...inputData, quantity });
            }}
          /> */}
          </DialogBody>
          <DialogFooter className="pt-0 border-0 px-6 text-left flex items-center justify-end">
            <Link
              onClick={async () => {
                handleEditClose();
              }}
              href="#"
              className="text-body text-brandSecondary font-bold underline mr-5"
              aria-label="Click here to cancel the item"
            >
              Cancel
              {/* {shoppingListAemData?.items?.[0]?.deleteItemLabel || "Delete Item"} */}
            </Link>
            <Button
              className="w-auto h-[40px] !text-body text-brandWhite font-normal !px-[25.5px] !rounded-[100px]"
              aria-label="Click here to save"
              onClick={async () => {
                updateListItem(
                  [
                    {
                      item_id: userLoggedIn ? "0" : inputData?.item_id,
                      quantity: Number(inputData?.quantity),
                      meta: inputData?.meta,
                      product_type: "Custom",
                      id: Number(inputData?.id),
                    },
                  ],
                  "singleRemove"
                );
              }}
              disabled={
                metaName?.trim()?.length == 0 ||
                itemName?.trim()?.length == 0 ||
                itemName?.trim() == inputData?.meta ||
                error ||
                isButtonClicked
              }
            >
              {shoppingListAemData?.items?.[0]?.saveLabel || "Save"}
            </Button>
          </DialogFooter>
        </Dialog>
        <OfferDeletePopup isOpen={isOpen} closeDialog={closeDialog}/>
      </>
      ) : (
      <Box as="div">
        <Loader className="w-full min-h-[300px] h-full inset-0 bg-[#fff] bg-opacity-70 z-[9999] flex items-center justify-center" />
      </Box>
      )}
    </>
  );
}

const OfferDeletePopup = ({isOpen, closeDialog}:any) => {
  return isOpen && (
      <Toast
        message={
          <Box
            as="div"
            className="flex flex-col md:justify-between md:flex-row items-start p-0 gap-[10px]"
          >
            <Text
              as="p"
              className="text-body text-brandBlack !font-light pb-[0px]"
            >
              <Text as="span" className="!font-normal">
                Your offer was successfully removed from your Shopping List.
              </Text>
            </Text>
          </Box>
        }
        onClose={() => {}}
        position="top"
        autoCloseDuration={3000}
        closeButton={
          <span
            onClick={closeDialog}
            className={`icon-close text-brandBlack font-bold ml-3 cursor-pointer`}
          />
        }
        className={`max-w-[90%] md:max-w-[575px] w-[100%] outline-none bg-primary100 top-[150px] z-[9999999999]`}
      />
    );
};
const ShopingCardSkeleton = () => {
  return (
    <div className="flex w-full items-center justify-between p-4 bg-white border-b border-gray-200 animate-pulse !shadow-cardShadow rounded-xl relative min-h-[133px]">
      {/* Left side - Product Image and Details */}
      <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
        {/* Product Image Skeleton */}
        <div className="w-12 h-12 sm:w-16 md:w-20 sm:h-16 md:h-20 bg-gray-300 rounded-lg flex-shrink-0"></div>

        {/* Product Details */}
        <div className="flex flex-col gap-1 sm:gap-2 flex-1 min-w-0">
          {/* Brand Name */}
          <div className="w-16 sm:w-20 md:w-24 h-3 sm:h-4 bg-gray-300 rounded"></div>

          {/* Product Title */}
          <div className="w-full h-3 sm:h-4 bg-gray-300 rounded"></div>
          {/* Second line for product title on larger screens */}
          <div className="hidden sm:block w-3/4 h-4 bg-gray-300 rounded"></div>
        </div>
      </div>

      {/* Right side - Price and Actions */}
      <div className="flex items-end gap-2 sm:gap-4 flex-col flex-shrink-0">
        {/* Price Section */}
        <div className="flex flex-col items-end gap-1">
          <div className="w-10 sm:w-12 md:w-16 h-4 sm:h-5 bg-gray-300 rounded"></div>
          <div className="w-8 sm:w-10 md:w-12 h-3 sm:h-4 bg-gray-300 rounded"></div>
          <div className="w-9 sm:w-11 md:w-14 h-3 sm:h-4 bg-gray-300 rounded"></div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1 sm:gap-2 md:gap-3">
          {/* Heart/Favorite Button */}
          <div className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 bg-gray-300 rounded-full flex-shrink-0"></div>

          {/* Quantity Controls */}
          <div className="flex items-center border border-gray-300 rounded-full overflow-hidden">
            <div className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-gray-300 rounded-full"></div>
            <div className="w-4 sm:w-6 md:w-8 h-4 sm:h-5 md:h-6 bg-gray-300 mx-1 sm:mx-2"></div>
            <div className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
