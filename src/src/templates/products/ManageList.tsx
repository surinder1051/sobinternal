"use client";

import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Text,
  Row,
  Columns,
  Container,
  Breadcrumb,
  BreadcrumbProvider,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
  Input,
  Box,
  DropdownMenu,
  DropdownTrigger,
  DropdownContent,
  Button,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Tooltip,
  Toast,
} from "@dxp-feed/ui";
import Link from "@/components/Link";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import {
  addProductCategories,
  fetchProductCategories,
  getListItemsAction,
} from "@/utils/redux/manageList/actions";
import { setManageList, setUserData } from "@/utils/redux/manageList";
import {
  resetShoppingList,
  setShoppingListData,
} from "@/utils/redux/shoppingList";
import { addDataLayerProductsAddList } from "@/helpers/dataLayer";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import { getUTMParameter } from "@/helpers/getUTMParameters";
import Loader from "@/components/Loader";
import {
  CheckValidProductImage,
  GetUniqueOriginalProductImages,
  useLogin,
} from "@/helpers/useCommonFunctions";
import RenameManageList from "./_components/managelist/RenameList";
import DeleteManageList from "./_components/managelist/DeleteList";
import DuplicateManageList from "./_components/managelist/DuplicateList";
// import ShareManageList from "./_components/managelist/ShareList";
import ImageWrapper from "@/components/ImageWrapper";
import { ProductType } from "@/utils/types/manageList";
import {
  fetchAlgoliaProduct,
  filterShoppedProducts,
  sortList,
} from "@/helpers/shoppingListHelper";
import PrintList from "./_components/managelist/PrintList";
import ProductLoginModal from "@/components/ProductLoginModal";
import { Product } from "@/utils/types/product";
import { resetFavouriteProductList } from "@/utils/redux/favouriteProduct";
import { setActiveCartList } from "@/utils/redux/cartProduct";
import { useStoreDetails } from "@/utils/hooks/useStoreDetails";
import { resetEmailList } from "@/utils/redux/sendMail";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import { fetchDataWithFallback } from "@/lib/indexedDb/product";
import { setShoppingListPageData } from "@/utils/redux/ManagelListingSlice";
import { openMailToView } from "@/utils/mailTo";
import { setAlert } from "@/utils/redux/gigya/scene";

const ManageList = ({ disclaimerData }: { disclaimerData: any }) => {
  const [listName, setListName] = useState<string>("");
  const [isButtonClicked, setIsButtonClicked] = useState(false);
  const [error, setError] = useState(false);
  const [message, setmessage] = useState("");
  const [isProductForPrint, setisProductForPrint] = useState({
    status: false,
    message: "",
  });
  const { storeID, storeRegion } = useStoreDetails();
  // const { shoppingListAemData }: any = useAppSelector(
  //   (state) => state?.getShoppingListDataSlice
  // );
  const shoppingListAemData = disclaimerData?.data?.shoppingListModelList;
  const listActionDropdown =
    shoppingListAemData?.items?.[0]?.listActionDropdown;
  const managementListData: any = useAppSelector(
    (state) => state?.manageListSlice
  );
  const EmailSlice: any = useAppSelector((state) => state?.EmailSlice);

  const cartList: Record<string, any> = useAppSelector(
    (state) => state?.cartProductSlice
  );

  const [modalState, setModalState] = useState<{
    canAddList: boolean;
    isModalOpen: boolean;
  }>({
    canAddList: false,
    isModalOpen: false,
  });
  const searchDropdown = useAppSelector((state) => state.aemStaticSearchData);

  const [listLimit, setListLimit] = useState(false);


  const dispatch = useAppDispatch();
  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    const listNameExists = managementListData?.itemsList?.find(
      (item: any) => item.name.toLowerCase() == value.trim().toLowerCase()
    );
    const wordCount = value.trim().length;
    const regex = /^[\p{L}\p{N}\s]*$/u;

    if (listNameExists) {
      setError(true);
      setmessage("List With Same Name Exists! Try another Name");
    } else if (!regex.test(value.trim())) {
      setError(true);
      setmessage("Enter a valid input.");
    } else if (wordCount >= 50) {
      setError(true);
      setmessage("Character count should be less than 50 characters!");
    } else {
      setError(false);
    }

    setListName(value);
  };
  const { loadLogin } = useLogin();
  const {
    loggedIn: userLoggedIn,
    uid: Uid,
    isLoading: isLoading,
  } = useAppSelector((state) => state.gigyaslice);
  const [isModalLoginOpen, setIsModalLoginOpen] = useState(false);
  const [loader, setLoader] = useState(!!userLoggedIn);
  const [showQuantityText, setShowQuantityText] = useState(false);
  const [openEmailPopup, setOpenEmailPopup] = useState<boolean>(false)
  const handleLoginOpen = () => {
    setIsModalLoginOpen(true);
    setShowQuantityText(true);
  };
  const handleLoginClose = () => {
    setIsModalLoginOpen(false);
    setListName("");
    setmessage("")
    setError(false)
  };
  const gigyaToken = useGigyaAccountInfo();

  const fetchListData = async (response: { idToken: string }) => {
    try {
      setLoader(true);
      dispatch(setAlert())
      // if ( response.idToken != "" && userLoggedIn && storeID != "") {
      const listResponse = await dispatch(
        fetchProductCategories({
          isActive: false,
          isFavourite: false,
          userToken: response?.idToken,
          storeId: storeID,
        })
      );
      if (listResponse && listResponse.type == "get_manage_lists/fulfilled") {
        dispatch(setActiveCartList(listResponse?.payload?.cartListData));
      }
      // }
    } catch (err) {
      console.log("error:", err);
    } finally {
      setLoader(false);
    }
  };

  // useEffect(() => {
  //   if (disclaimerData) {
  //     dispatch(setShoppingListPageData(disclaimerData));
  //   }
  // }, []);

  useEffect(() => {
    (async () => {
      dispatch(resetFavouriteProductList());
      dispatch(resetEmailList());
      if (!userLoggedIn || !storeID) return;
      const response = await gigyaToken();
      if (response.idToken != "" && response.uid != "" && managementListData?.isAuthenticated === true) {
        await fetchListData(response);
      }
    })()
      .then()
      .catch();
  }, [managementListData?.isAuthenticated, userLoggedIn, storeID]);

  const dataLayerAddList = (name: string) => {
    addDataLayerProductsAddList({
      event: "button_click",
      click_text: "create a list",
      list_name: name,
      page_title: document.title,
    });
    sendSalesforceInteraction({
      name: "listCreated",
      banner: process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER,
      isAnonymous: Uid ? 0 : 1,
      gigyaUid: Uid,
      listName: name,
      screenName: document.title, //window.location.href,
      screenClass: window.location.href, //document.title,
      utmSource: getUTMParameter("utm_source"),
      utmMedium: getUTMParameter("utm_medium"),
      utmCampaign: getUTMParameter("utm_campaign"),
    });
  };

  const insertManagementList = async () => {
    try {
      const filteredData = managementListData?.itemsList.filter((item: { name: string; }) => item.name != "Favourites");

      setIsButtonClicked(true);
      if (!listName) {
        setModalState({ isModalOpen: false, canAddList: false });
        handleLoginClose();
        return;
      }
      if (filteredData.length >= 20
      ) {
        setListLimit(true);
        return
      }

      if (userLoggedIn) {
        const response = await gigyaToken();

        if (response.idToken) {
          const data = {
            user_id: Uid,
            name: listName.replace(/\s{2,}/g, " ").trim(),
            userToken: response.idToken,
          };
          const apiResponse = await dispatch(addProductCategories(data));
          if (
            apiResponse &&
            apiResponse?.type == "insert_list/fulfilled" &&
            apiResponse?.payload?.data?.is_active == 1
          ) {
            dispatch(setActiveCartList(apiResponse?.payload?.data));
          }
          if (
            typeof window !== "undefined" &&
            userLoggedIn &&
            apiResponse?.type == "insert_list/fulfilled"
          ) {
            // window.location.reload();
          }
          dataLayerAddList(listName);
        } else {
          console.log("No ID token found");
        }
      } else {
        dataLayerAddList(listName);
        dispatch(
          setManageList({
            id: Date.now().toString(),
            user_id: Uid,
            name: listName.replace(/\s{2,}/g, " ").trim(),
            updatedAt: new Date(),
            isAuthenticated: userLoggedIn,
          })
        );
        setModalState({ ...modalState, canAddList: false });
      }
      setModalState({ isModalOpen: false, canAddList: false });
      setListName("");
      handleLoginClose();
    } catch (err: any) {
      console.log(err);
      /* empty */
    } finally {
      setModalState({ isModalOpen: false, canAddList: false });
      setListName("");
      handleLoginClose();

      setIsButtonClicked(false);
      setTimeout(() => {
        setListLimit(false);
      }, 1000);

    }
  };

  const toggleModal = () => {
    setModalState({ ...modalState, canAddList: true });
    setListName("");
  };

  const setUserAsLoggedIn = () => {
    if (userLoggedIn && modalState?.canAddList === false) {
      loadLogin("login");
    }
  };

  const setCategoryId = async (categoryId: string, name: string) => {
    if (userLoggedIn) {
      dispatch(resetShoppingList());
    }
    dispatch(setUserData({ userId: Uid, categoryId: categoryId }));
    const userID = !userLoggedIn ? Date.now().toString() : Uid;
  };

  const listSlug = (name: string) => {
    if (typeof name !== "string") {
      return "";
    }
    return name.replaceAll(" ", "-").toLowerCase();
  };

  const shoppingList: any = useAppSelector((state) => state?.shoppingListSlice);
  const [products, setProducts] = useState<any>({});

  const resetProductsData = () => {
    setProducts("");
  };

  const filterProducts = async (
    product: Product[],
    shoppingProducts: any,
    sortingType: string
  ) => {
    const filteredproducts = filterShoppedProducts(
      product,
      shoppingProducts,
      0
    );
    const shoppedProducts = filterShoppedProducts(product, shoppingProducts, 1);
    const result = await sortList(
      filteredproducts,
      sortingType,
      shoppingProducts
    );
    setProducts({
      ...result,
      ...(shoppedProducts.length > 0 && { Shopped: shoppedProducts }),
    });
    return result;
  };

  const handlePrintToast = (val: boolean, message: string) => {
    setisProductForPrint({
      status: val,
      message: message,
    });
  };

  const handlePrintShare = async (type: string, listId: number) => {
    // for opening up the EmailTo popup
    if (type === "share") {
      setOpenEmailPopup(true);
    }
    const response = await getSelectedListData(listId);

    try {
      if (response) {
        if (
          response?.payload?.data?.items?.length == 0 ||
          (response?.payload?.products?.length == 0 &&
            response?.payload?.custom?.length == 0)
        ) {
          handlePrintToast(true, "No products found.");
        } else {
          setisProductForPrint({
            status: false,
            message: "",
          });
          const result = await fetchAlgoliaProduct(
            Uid ? response?.payload?.data?.items : response?.payload?.products,
            storeID,
            storeRegion
          );
          if (result) {
            const finalResult = await filterProducts(
              result,
              Uid
                ? response?.payload?.data?.items
                : response?.payload?.products,
              Uid
                ? response?.payload?.data?.sorting
                : managementListData?.itemsList[0]?.sorting
            );

            if (finalResult) {
              handleListAction(type, listId);
            }
          } else {
            handleListAction(type, listId);
          }
        }
      }
    } catch (err) {
      console.log("Error", err);
    } finally {
      setTimeout(() => {
        if (type == "print") {
          setOpenModalType({
            status: false,
            type: "",
            listId: 0
          })
        }
      }, 1000);
    }
  };

  const getSelectedListData = async (listId: number) => {
    if (Uid) {
      const response = await gigyaToken();
      if (response.idToken) {
        return dispatch(
          getListItemsAction({
            categoryId: listId,
            userToken: response.idToken,
            storeId: storeID,
          })
        );
      }
    } else {
      return dispatch(
        setShoppingListData({
          listName: managementListData.itemsList[0].name,
          products: shoppingList?.shoppingListProducts.products,
          custom: shoppingList?.shoppingListProducts.custom,
          listId: managementListData.itemsList[0].id,
          isAuthenticated: userLoggedIn,
        })
      );
    }
  };

  const [openModalType, setOpenModalType] = useState({
    status: false,
    type: "",
    listId: 0,
  });
  const handleListAction = (actionType: string, id: number) => {
    setOpenModalType({
      status: true,
      type: actionType,
      listId: id,
    });
  };

  const [imageData, setImageData] = useState<ProductType[]>([]);

  // const algoliaProduct = async (itemIdsQuery: string) => {
  //   console.log("Test1", itemIdsQuery);
  //   const productData = await searchBySingleIndex({
  //     indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
  //     searchParams: {
  //       filters: itemIdsQuery,
  //     },
  //   });
  //   const products = productData?.hits || [];
  //   if (products.length > 0) {
  //     setImageData(products);
  //   }
  // };

  // const algoliaProduct = async (itemIdsQuery: string, filters: string = '') => {
  //   const itemIds = Array.from(itemIdsQuery.matchAll(/articleNumber:(\d+)/g), m => m[1]);
  //   console.log(itemIds , "checking =====")
  //   const { found: cachedProducts, missing: missingItemIds } = await getBulkProductsFromDB(itemIds);

  //   console.log(cachedProducts , missingItemIds , "checking ")
  //   // Case 1: All products already cached in PouchDB
  //   if (missingItemIds.length === 0) {
  //     setImageData(cachedProducts);
  //     return;
  //   }

  //   // Case 2: Some or all items missing, fetch from Algolia
  //   const algoliaFilters = [missingItemIds.map((id) => `articleNumber:${id}`).join(' OR '), filters]
  //     .filter(Boolean)
  //     .join(' AND ');
  //   const productData = await searchBySingleIndex({
  //     indexName: ALGOLIA_INDEXES.PRODUCTS.PRIMARY_INDEX,
  //     searchParams: {
  //       filters: algoliaFilters,
  //     },
  //   });
  //   const fetchedFromAlgolia = productData?.hits|| [];

  //   // Cache newly fetched products in PouchDB
  //   if (fetchedFromAlgolia.length > 0) {
  //     await saveProductsToDB(fetchedFromAlgolia);
  //   }

  //   // Combine cached + fetched results
  //   const allProducts = [...cachedProducts, ...fetchedFromAlgolia];
  //   // Even if none were found (fallback), pass empty array or partial results
  //   console.log(allProducts , "allProducts")
  //   setImageData(allProducts);
  // };

  const algoliaProduct = async (itemIdsQuery: string, filters: string = "") => {
    const itemIds = Array.from(
      itemIdsQuery.matchAll(/objectID:([a-zA-Z0-9_]+)/g),
      (m) => m[1] // Extract the captured group (the ID part)
    );
    const itemWithStore = itemIds.map((item) => item.replace(/_\d+$/, ""));
    const finalProducts: any = await fetchDataWithFallback(itemWithStore);
    setImageData(finalProducts);
  };

  useEffect(() => {
    if (userLoggedIn) {
      console.log("qwew");
      const itemIdsQuery = [
        ...new Set(
          managementListData?.itemsList
            ?.flatMap((entry: any) => entry.items)
            .map((item: { item_id: string }) => item?.item_id)
            .filter((itemId: string) => itemId && itemId !== "")
        ),
      ]
        .map((itemId) => `objectID:${itemId}`)
        .join(" OR ");
      if (itemIdsQuery) {
        algoliaProduct(itemIdsQuery);
      } else {
        setImageData([]);
      }
    } else {
      const itemIdsQuery = shoppingList?.shoppingListProducts?.products
        .filter((item: { createdAt: string | Date }) => item?.createdAt)
        .sort(
          (
            a: { createdAt: string | number | Date },
            b: { createdAt: string | number | Date }
          ) =>
            new Date(b?.createdAt).getTime() - new Date(a?.createdAt).getTime()
        )
        // .slice(0, 2)
        .map((item: { item_id: string }) => item?.item_id)
        .filter((itemId: string) => itemId && itemId !== "")
        .map((itemId: string) => `objectID:${itemId}`)
        .join(" OR ");

      if (itemIdsQuery?.length) {
        algoliaProduct(itemIdsQuery);
      } else {
        setImageData([]);
      }
    }
    setOpenModalType({
      status: false,
      type: "",
      listId: 0
    })
  }, [userLoggedIn, managementListData?.itemsList, storeID]);

  const handleClose = () => { };

  useEffect(() => {
    if (history.scrollRestoration) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, [])

  return !loader && !managementListData?.isLoading && !isLoading ? (
    <>
      <Container className="px-6 2md:px-12 !max-w-[1536px]">
        {EmailSlice?.isError ? (
          <Toast
            message={
              <Box as="div" className="text-[14px]">
                {EmailSlice?.errorMessage?.[0]?.message
                  ? EmailSlice?.errorMessage?.[0]?.message
                  : EmailSlice?.errorMessage}
              </Box>
            }
            bgColor={"error"}
            position="top"
            onClose={handleClose}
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

        {!EmailSlice?.isError &&
          !EmailSlice?.isLoading &&
          EmailSlice.message != "" ? (
          <Toast
            message={
              <Box as="div" className="text-[14px]">
                {EmailSlice.message}
              </Box>
            }
            bgColor={"success"}
            position="top"
            onClose={handleClose}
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

        {managementListData?.isError ? (
          <Toast
            message={
              <Box as="div" className="text-[14px]">
                {managementListData?.errorMessage?.[0]?.message
                  ? managementListData?.errorMessage?.[0]?.message
                  : managementListData?.errorMessage}
              </Box>
            }
            bgColor={"error"}
            position="top"
            onClose={handleClose}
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

        {isProductForPrint.status ? (
          <Toast
            message={
              <Box as="div" className="text-[14px]">
                {isProductForPrint?.message}
              </Box>
            }
            bgColor={"error"}
            position="top"
            onClose={handleClose}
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

        {listLimit ? (
          <Toast
            message={
              <Box as="div" className="text-[14px]">
                {"Maximum limit is 20 for a list."}
              </Box>
            }
            bgColor={"error"}
            position="top"
            onClose={handleClose}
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
        <BreadcrumbProvider separator="/">
          <Breadcrumb className="py-4">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>
                  <Text as="span" className="font-bold">
                    Manage Lists
                  </Text>
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </BreadcrumbProvider>
        <Row className="my-6">
          <Columns className="col-12 col-xl-12">
            <Row className="mb-[24px]">
              <Columns className="col-12 col-xl-12">
                <Box as="div" className="flex items-center" role="main">
                  <Text
                    as="h1"
                    className="!text-brandBlack font-sans font-extraBold text-xl 2xs:text-3xl"
                  >
                    {shoppingListAemData?.items?.[0]?.manageListHeading ||
                      "Manage Lists"}
                  </Text>
                  <Button
                    className="flex items-center justify-center text-brandSecondary underline ml-[23px] rounded-none"
                    onClick={handleLoginOpen}
                    aria-label="Add new"
                    variant="icon"
                    size="none"
                    id="add_new_list"
                  >
                    <Box
                      as="span"
                      className="icon-plus text-brandSecondary mr-[4.5px] text-sm"
                    ></Box>
                    <Box
                      as="span"
                      className="font-bold text-brandSecondary text-sm 2xs:text-body leading-normal"
                    >
                      {shoppingListAemData?.items?.[0]?.newList || "Add new"}
                    </Box>
                  </Button>
                </Box>
              </Columns>
            </Row>
            <Box as="div" className="min-h-[510px]" role="contentinfo">
              <Row>
                {managementListData?.itemsList &&
                  managementListData?.itemsList?.length > 0 ? (
                  managementListData?.itemsList
                    .filter((list: {
                      name: string; updatedAt: any; createdAt: any;
                    }) => (userLoggedIn ? list.updatedAt : list.createdAt) && list?.name != "Favourites") // Filter based on auth state
                    .sort((a: { name: string; updatedAt: any; createdAt: any; }, b: { name: string; updatedAt: any; createdAt: any; }) => {
                      const aIsFav = a.name === 'Favourites';
                      const bIsFav = b.name === 'Favourites';

                      if (aIsFav && !bIsFav) return -1;
                      if (!aIsFav && bIsFav) return 1;

                      // Sort by updatedAt when logged in, createdAt when logged out
                      const aDate = userLoggedIn ? a.updatedAt : a.createdAt;
                      const bDate = userLoggedIn ? b.updatedAt : b.createdAt;

                      return new Date(bDate).getTime() - new Date(aDate).getTime();
                    })
                    ?.map((list: any) => {
                      const dateString = list.updatedAt ?? new Date();
                      const date = new Date(dateString);
                      const formattedDate = date.toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      });
                      let listName = list?.name;
                      if (listName && listName.length > 28) {
                        listName = listName.substring(0, 28) + "...";
                      }
                      const slug = listSlug(
                        `${encodeURIComponent(list?.name)}_${list?.id}`
                      );
                      let updatedItems = list?.items
                        ?.filter((item: { item_id: string }) =>
                          imageData.some(
                            (product) => product.objectID == item.item_id
                          )
                        )
                        ?.map((item: { item_id: string }) => {
                          const matchedProduct: ProductType | undefined =
                            imageData.find(
                              (product) => product.objectID == item?.item_id
                            );
                          const imageUrl =
                            matchedProduct?.images ??
                            "/grocerry.svg";
                          return {
                            ...item,
                            imageUrl: imageUrl,
                          };
                        });
                      if (!Uid) {
                        updatedItems = imageData;
                      }
                      let sliceLength = updatedItems?.length ?? 0;
                      return (
                        <Columns
                          className="col-12 col-xs-6 col-lg-3 mb-6"
                          key={list.id}
                          onClick={async () => {
                            await setCategoryId(list?.id, list?.name);
                          }}
                        >
                          <Card className="shadow-[0_0_4px_0_rgba(0,0,0,0.25)] !rounded-large overflow-visible h-full relative">
                            <Link
                              className="w-full h-full absolute inset-0 z-[1] [&>div]:w-full [&>div]:h-full [&>div>div:not(#tooltip)]:w-full [&>div>div:not(#tooltip)]:h-full"
                              href={`/manage-list/${slug}`}
                              target="_self"
                              aria-label={`Click here to go to ${listName} list detail page`}
                            >
                              {listName && listName.length > 25 && (
                                <Tooltip
                                  content={list?.name}
                                  direction="bottom"
                                  arrow
                                  className="!text-body min-w-fit w-max max-w-[200px]"
                                  children={undefined}
                                ></Tooltip>
                              )}
                            </Link>
                            <CardHeader className="flex items-center justify-center !pb-0 !border-[0px] !pt-2 !px-4 relative h-[141px] sm:h-[254px] lg:h-[238px]">
                              <Box
                                as="div"
                                className="flex items-center justify-center w-full gap-3 px-3 sm:px-0"
                              >
                                {updatedItems?.length > 0 ? (
                                  updatedItems
                                    .slice(0, 2)
                                    .map((item: any, index: any) => {
                                      // const imageLink =
                                      // CheckValidProductImage(
                                      //    (!Uid ? item?.images : item?.imageUrl)
                                      //   );
                                      //   console.log("imageLink--imageLink",imageLink, item.item_id)
                                      //   console.log("imageLink", imageLink)
                                      const imageLink = CheckValidProductImage((!Uid ? item?.images : item?.imageUrl)) ?? "/grocerry.svg";


                                      return (
                                        <ImageWrapper
                                          key={item?.item_id}
                                          src={
                                            imageLink ? imageLink : "/grocerry.svg"
                                          }
                                          alt={`Image of ${item?.item_id}`}
                                          width={155}
                                          height={128}
                                          className="w-[calc(50%-0.375rem)] max-h-[100px] object-contain"
                                        />
                                      );
                                    })
                                ) : (
                                  <ImageWrapper
                                    src={"/assets/products/grocery.png"}
                                    alt={list?.name}
                                    width={155}
                                    height={128}
                                    className="w-[calc(50%-0.375rem)] max-h-[100px] object-contain"
                                  />
                                )}
                              </Box>
                              <DropdownMenu className="!absolute !right-[16px] md:!right-[20px] !top-[16px] !text-center z-[2]">
                                <DropdownTrigger
                                  className="!p-0 bg-brandWhite w-10 h-10 flex items-center justify-center rounded-full border border-brandSecondary [&_span]:relative [&_span]:top-auto [&_span]:right-auto [&_span]:!-translate-y-0 [&_span]:w-10 [&_span]:h-10 [&_span]:text-center"
                                  ariaLabel="List Menu Icon"
                                >
                                  <Text
                                    as="span"
                                    className="icon-dots text-brandSecondary text-[26px]"
                                  />
                                  <Text as="span" className="hidden">
                                    List Menu Icon
                                  </Text>
                                </DropdownTrigger>
                                <DropdownContent className="w-[200px] min-w-[200px] absolute -right-[4px] left-auto bottom-auto !text-left py-2 px-0 shadow-[0_0_4px_0_rgba(0,0,0,0.25)] !rounded-large bg-brandWhite">
                                  <ul>
                                    {listName != "Favourites" ? (
                                      <>
                                        <li>
                                          <Button
                                            className="py-4 px-3 block text-brandBlack w-full hover:bg-grey300 text-left rounded-none font-normal"
                                            onClick={() => {
                                              handleListAction(
                                                "rename",
                                                list?.id
                                              );
                                            }}
                                            aria-label="Rename"
                                            variant="icon"
                                            size="none"
                                          >
                                            {listActionDropdown?.[0] || "Rename"}
                                          </Button>
                                        </li>
                                        <li>
                                          <Button
                                            className="py-4 px-3 block text-black w-full hover:bg-grey300 text-left rounded-none font-normal"
                                            onClick={() => {
                                              handleListAction(
                                                "delete",
                                                list?.id
                                              );
                                            }}
                                            aria-label="Delete"
                                            variant="icon"
                                            size="none"
                                          >
                                            {listActionDropdown?.[1] || "Delete"}
                                          </Button>
                                        </li>
                                      </>
                                    ) : null}
                                    {userLoggedIn ? (
                                      <li>
                                        <Button
                                          className="py-4 px-3 block text-brandBlack w-full hover:bg-grey300 text-left rounded-none font-normal"
                                          onClick={() => {
                                            handleListAction(
                                              "duplicate",
                                              list?.id
                                            );
                                          }}
                                          aria-label="Duplicate"
                                          variant="icon"
                                          size="none"
                                        >
                                          {listActionDropdown?.[2] || "Duplicate"}
                                        </Button>
                                      </li>
                                    ) : null}
                                    <li>
                                      <Button
                                        className="py-4 px-3 block text-brandBlack w-full hover:bg-grey300 text-left rounded-none font-normal"
                                        onClick={() => {
                                          handlePrintToast(false, "");
                                          handlePrintShare("print", list?.id);
                                        }}
                                        aria-label="Print"
                                        variant="icon"
                                        size="none"
                                      >
                                        {listActionDropdown?.[3] || "Download"}
                                      </Button>
                                    </li>
                                    {/* <li>
                                    <Button
                                      className="py-4 px-3 block text-brandBlack w-full hover:bg-grey300 text-left rounded-none font-normal"
                                      onClick={() => {
                                        handlePrintShare("share", list?.id);
                                      }}
                                      aria-label="Share"
                                      variant="icon"
                                      size="none"
                                    >
                                      Share via E-mail
                                    </Button>
                                  </li> */}
                                  </ul>
                                </DropdownContent>
                              </DropdownMenu>

                              {openModalType.status &&
                                openModalType.type === "delete" &&
                                openModalType.listId == list?.id && (
                                  <DeleteManageList
                                    onStatusChange={openModalType}
                                    name={list?.name}
                                    listID={list?.id}
                                    loggedInStatus={userLoggedIn}
                                    updatedDate={formattedDate}
                                    reloadList={true}
                                    disclaimerData={disclaimerData}

                                  />
                                )}

                              {openModalType.status &&
                                openModalType.type === "print" &&
                                openModalType.listId == list?.id && (
                                  <PrintList
                                    onStatusChange={openModalType}
                                    products={products}
                                    custom={
                                      shoppingList?.shoppingListProducts.custom
                                    }
                                    listName={list?.name}
                                    filterType={list?.sorting}
                                    resetProductsData={resetProductsData}
                                    shoppingList={shoppingList}
                                    disclaimerData={disclaimerData}
                                  />
                                )}

                              {openModalType.status &&
                                openModalType.type == "rename" &&
                                openModalType.listId == list?.id && (
                                  <RenameManageList
                                    onStatusChange={openModalType}
                                    name={list?.name}
                                    listID={list?.id}
                                    loggedInStatus={userLoggedIn}
                                    userID={Uid}
                                    reloadList={true}
                                    disclaimerData={disclaimerData}
                                  />
                                )}

                              {openModalType.status &&
                                openModalType.type == "duplicate" &&
                                openModalType.listId == list?.id && (
                                  <DuplicateManageList
                                    onStatusChange={openModalType}
                                    name={list?.name}
                                    listID={list?.id}
                                    loggedInStatus={userLoggedIn}
                                    updatedDate={formattedDate}
                                    userID={Uid}
                                    redirectList={false}
                                    storeId={storeID}
                                    disclaimerData={disclaimerData}
                                  />
                                )}

                              {/* {openModalType.status &&
                                openModalType.type === "share" &&
                                openModalType.listId === list?.id &&
                                openEmailPopup &&
                                  <ShareManageList
                                    showPopup={openEmailPopup}
                                    setShowPopup={setOpenEmailPopup}
                                    name={shoppingList?.listName}
                                    listID={shoppingList?.listId}
                                    loggedInStatus={userLoggedIn}
                                    products={products}
                                    custom={shoppingList?.shoppingListProducts.custom}
                                    filterType={list?.sorting}
                                    shoppingList={shoppingList?.shoppingListProducts}
                                    listName={shoppingList?.listName}
                                  />
                                } */}
                            </CardHeader>
                            <CardContent>
                              <CardTitle className="!text-brandBlack !text-base mb-1 font-bold break-all">
                                {listName && listName.length > 25 ? (
                                  <Tooltip
                                    content={list?.name}
                                    direction="top"
                                    arrow
                                    className="!text-body min-w-fit w-[90%]"
                                  >
                                    {listName}
                                  </Tooltip>
                                ) : (
                                  listName
                                )}
                              </CardTitle>
                              <CardDescription className="!text-[14px] leading-[21px] !text-brandBlack">
                                {shoppingListAemData?.items?.[0]
                                  ?.lastUpdatedLabel || "Last Updated"}{" "}
                                {formattedDate}
                              </CardDescription>
                            </CardContent>
                          </Card>
                        </Columns>
                      );
                    })
                ) : (
                  <Columns className="col-12 col-xl-12">
                    <Box as="div">
                      <Text as="p">
                        {shoppingListAemData?.items?.[0]?.noListMessage ||
                          "You currently don’t have any lists saved."}
                      </Text>
                    </Box>
                  </Columns>
                )}
              </Row>
            </Box>
          </Columns>
        </Row>
      </Container>

      {modalState?.canAddList || Uid ? (
        <Dialog
          isOpen={isModalLoginOpen}
          onClose={handleLoginClose}
          className="px-0 py-4 max-w-[432px] md:max-w-[464px]"
          positionClass="px-5"
        >
          <DialogHeader className="border-0 [&_button]:text-grey950 [&_button]:w-[24px] [&_button]:h-[24px] [&_button]:text-[14px] px-6">
            <Text as="h2" className="text-base font-bold">
              {shoppingListAemData?.items?.[0]?.addNewShoppingListLabel ||
                "Add New Shopping List"}
            </Text>
            <Button
              className="text-gray-500 font-bold text-lg"
              onClick={() => {
                handleLoginClose();
                setModalState({ ...modalState, canAddList: false });
              }}
              aria-label="Close modal"
              variant="icon"
              size="none"
            >
              <Text
                as="span"
                className="icon-close cursor-pointer text-grey950 text-[14px] w-[24px] h-[24px]"
              ></Text>
            </Button>
          </DialogHeader>
          <DialogBody className="mt-0 px-6">
            <Text as="p" className="font-normal text-body mb-1">
              <label htmlFor="createListInput">
                {shoppingListAemData?.items?.[0]?.nameYourShoppingListLabel ||
                  "Name your shopping list"}
              </label>
            </Text>
            <Input
              id="createListInput"
              name="createListInput"
              onChange={handleInputChange}
              value={listName}
              type="text"
              placeholder={
                shoppingListAemData?.items?.[0]?.addShoppingListPlaceholder ||
                "e.g Sunday BBQ"
              }
              className="w-full h-14 border-grey350 rounded py-1 placeholder:text-brandBlack focus-visible:outline-brandBlack"
              maxLength={60}
              autoComplete="off"
            />
            {error && <p className="text-red-500 text-sm">{message}</p>}
          </DialogBody>
          <DialogFooter className="w-full border-0 justify-self-end items-center mt-0 px-6">
            <Link
              href="#"
              onClick={() => {
                handleLoginClose();
                setModalState({ ...modalState, canAddList: false });
              }}
              className="text-body text-brandSecondary font-bold underline"
              aria-label="Click here to cancel"
            >
              {shoppingListAemData?.items?.[0]?.cancelLabel || "Cancel"}
            </Link>
            <Button
              onClick={insertManagementList}
              className={`w-auto h-[40px] !text-body font-normal !px-[25.5px] !rounded-[100px] flex-auto sm:flex-none ml-3.5 ${listName?.trim().length == 0 || error || isButtonClicked ? "text-grey550 hover:text-grey550" : ""}`}
              aria-label="Click here to save the list"
              disabled={
                listName?.trim().length == 0 || error || isButtonClicked
              }
            >
              {shoppingListAemData?.items?.[0]?.saveLabel || "Save"}
            </Button>
          </DialogFooter>
        </Dialog>
      ) : (
        <ProductLoginModal
          loginModalOpen={isModalLoginOpen}
          loginModalClose={handleLoginClose}
          showQuantityText={showQuantityText}
          createLinkClass={`${!userLoggedIn && managementListData?.itemsList?.length ? "pointer-events-none opacity-50" : ""}`}
        />
      )}
    </>
  ) : (
    <Box as="div">
      <Loader className="w-full min-h-[300px] h-full inset-0 bg-[#fff] bg-opacity-70 z-[9999] flex items-center justify-center" />
    </Box>
  );
};

export default ManageList;
