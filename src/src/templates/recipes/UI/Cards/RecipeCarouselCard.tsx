import React from "react";
import useNetwork from "../../common/commonRecipeFunctions/useNetwork";
import {
  useAppDispatch,
  useAppSelector,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { RootState } from "@/utils/redux/store";
import useFavorites from "../../common/commonRecipeFunctions/useFavourites";
import { addDataLayerOfRecipeToList } from "@/helpers/dataLayer";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import { setDataLayerSlice } from "@/utils/redux/dataLayerSlice";
import { Box, Card, Text } from "@dxp-feed/ui";
import Link from "@/components/Link";
import { decodeHtml } from "../../common/commonRecipeFunctions";
import { minToHourConverter } from "@/helpers/useCommonFunctions";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost, RecipeImage } from "@/utils/constant";
import LoginModal from "../Modals/LoginModal";
import RecipeCardMealPlanLoginPopup from "../../_components/RecipeCardMealPlanLoginPopup";
import FavouriteRecipe from "../../_components/FavouriteRecipe";
import RecipeCardMealPlanPopup from "../../_components/RecipeCardMealPlanPopup";
import CroppedImage from "@/components/CropImage";
import {
  analyticsAddToFavouriteEventAfterSearch,
  analyticsAddToFavouriteEventBeforeSearch,
  analyticsClickEventAfterSearch,
  analyticsClickEventBeforeSearch,
} from "@/services/algolia/analytics";
import { algoliaConfig } from "@/services/algolia/config";
import CardHead from "./CardHead";
import CardFoot from "./CardFoot";
import {
  mealPlanDefautMessage,
  recipeDetailData,
  recipeModalData,
} from "@/utils/aemDefaultData";

const RecipeCard = React.memo(
  ({
    item,
    favouritesRecipes,
    hasAddToFavRun = false,
    list_name,
    index,
    isSearchPage = false,
    searchQuery = "",
    grid = false,
    setIsPanelOpen
  }: {
    item: any;
    favouritesRecipes: any;
    hasAddToFavRun?: any;
    list_name?: any;
    index?: any;
    isSearchPage?: boolean;
    searchQuery?: string;
    grid?: boolean;
    setIsPanelOpen?: any;
  }) => {
    const isOnline = useNetwork();
    const [isRecipeCardLoginModalOpen, setIsRecipeCardLoginModalOpen] =
      useState(false);
    const [isRecipeCardMealPlanModalOpen, setIsRecipeCardMealPlanModalOpen] =
      useState(false);
    const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
    const [recipeId, setRecipeId] = useState<any>(null);
    const [openFavModal, setOpenFavModal] = useState<any>(false);
    const [favItem, setFavItem] = useState<any>(item);
    const [openMealPlanModal, setOpenMealPlanModal] = useState<any>(false);
    const [mealPlanItem, setMealPlanItem] = useState<any>([]);

    const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
    const { messages: MESSAGE } = useAppSelector(
      (state: RootState) => state.messageSlice
    );
    const { aemRecipeModelData: aemModalData } = useAppSelector(
      (state) => state.AemModalSlice
    );
    const { favourite } = useAppSelector((state) => state.RecipeToList);

    const dispatch = useAppDispatch();

    const userId = Uid ?? undefined;

    const {
      addToFavorite,
      afterLoginAddToFav,
      afterLoginAddToMealPlan,
      isModalOpen,
      setIsModalOpen,
      isFavourite,
      openFavourite,
      favLoading,
    }: any = useFavorites();

    const checkFavourite: boolean = favouritesRecipes?.length
      ? favouritesRecipes?.some((fav: any) => fav.recipe_id === item.id)
      : false;

    const handleAddToFavouriteAlgoliaEvent = () => {
      if (searchQuery?.length) {
        analyticsAddToFavouriteEventAfterSearch({
          kind: "recipes",
          index: algoliaConfig.indexNames.recipes,
          objectIDs: [String(item.objectID)],
          userToken: userId,
          queryID: String(item.__queryID),
        });
      } else {
        analyticsAddToFavouriteEventBeforeSearch({
          kind: "recipes",
          index: algoliaConfig.indexNames.recipes,
          objectIDs: [String(item.objectID)],
          userToken: userId,
        });
      }
    };

    const handleFavorites = (event: any, recipe: any) => {
      event.preventDefault();
      openFavourite();
      addToFavorite(recipe);
      setIsLoginModalOpen(true);
      setRecipeId(recipe?.objectID);
      if (!Uid) return;
      addDataLayerOfRecipeToList({
        event: "add_to_favorite",
        recipe_name: recipe?.title,
        list_name: list_name,
        recipe_list_name: "Favourites",
        page_title: document.title,
        item: "Recipe",
      });
      handleAddToFavouriteAlgoliaEvent();
    };

    const handleAddToMealPlan = (event: any, item: any) => {
      event.preventDefault();
      event.stopPropagation();
      if (!isOnline) {
        dispatch(
          setToastMessage({
            message: `${MESSAGE?.ERROR_MESSAGE?.OFFLINE_ERROR ?? mealPlanDefautMessage[0]?.offlineError}`,
            status: "other",
            color: "error",
          })
        );
      } else {
        if (!userId) {
          setIsRecipeCardLoginModalOpen(true);
          setRecipeId(item?.objectID);
        } else {
          setIsRecipeCardMealPlanModalOpen(true);
        }
      }
    };

    useEffect(() => {
      if (!hasAddToFavRun.current) {
        void afterLoginAddToFav({
          hasRunRef: hasAddToFavRun,
          setOpenFavModal,
          setFavItem,
        });
      }
    }, [favourite?.id]);

    const loginStates = useCallback(
      async (item: any) => {
        setOpenMealPlanModal(true);
        setMealPlanItem(item);
      },
      [setOpenMealPlanModal, setMealPlanItem] // add other dependencies if needed
    );
    useEffect(() => {
      if (Uid) {
        void afterLoginAddToMealPlan({
          loginStates,
        });
      }
    }, [Uid, loginStates]);

    const closeLoginModal = () => setIsLoginModalOpen(false);
    const dataLayePageSection = () => {
      dispatch(setDataLayerSlice(list_name));

      if (searchQuery?.length) {
        analyticsClickEventAfterSearch({
          kind: "recipes",
          index: algoliaConfig.indexNames.recipes,
          objectIDs: [String(item.objectID)],
          userToken: userId,
          positions: [item.__position!],
          queryID: String(item.__queryID),
        });
      } else {
        analyticsClickEventBeforeSearch({
          kind: "recipes",
          index: algoliaConfig.indexNames.recipes,
          objectIDs: [String(item.objectID)],
          userToken: userId,
        });
      }
      if (setIsPanelOpen) {
        setIsPanelOpen((prev: boolean) => !prev);
      }
    };

    const mealPlanButtonRef = useRef<HTMLSpanElement | null>(null);

    return (
      <Box
        className={`relative pb-10 bg-brandWhite shadow-[0px_0px_2px_0px_rgba(0,0,0,0.25)] rounded-lg overflow-hidden block h-full cursor-pointer ${grid ? "" : " min-w-[260px] md:min-w-[285px] lg:min-w-[unset]"}`}
      >
        <Link
          key={item.id}
          onClick={dataLayePageSection}
          href={item?.pageSlug ? `/recipes/${item?.pageSlug}` : `/not-found`}
          passHref
          className="absolute h-full w-full z-[1] bg-transparent"
          aria-label={`${["true", true].includes(item.isFeatured) ? "sponsored" : ""} ${decodeHtml(item?.title || "")} ${
            item?.preparationTime
              ? minToHourConverter(item.preparationTime) + " "
              : ""
          }`}
        ></Link>
        <Card className="shadow-none">
          <Box
            as="div"
            className={`relative bg-grey300 min-h-[150px] overflow-hidden ${grid ? "  pt-[57%] md:pt-[58%] xl:pt-[52%] " : ""}`}
          >
            {grid ? (
              <Box className="imgTabBorder">
                <ImageWrapper
                  src={`${AemHost}${item?.image}`}
                  alt={item?.title ?? "Recipe Image"}
                  fill
                  className="absolute top-0 left-0 object-cover"
                  fetchPriority="high"
                  quality={70}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </Box>
            ) : (
              <Box
                as="div"
                className={`relative w-full h-[182px] mx-auto overflow-hidden`}
              >
                <CroppedImage
                  src={`${AemHost}${item?.image}`}
                  width={342}
                  height={182}
                  className="absolute top-0 left-0 w-full h-full object-cover"
                  alt="Transaction Gif"
                />
              </Box>
            )}
            {["true", true].includes(item.isFeatured) && (
              <Text
                as="p"
                className="absolute bottom-[12px] left-[19px] flex gap-1 bg-white !p-[2px] !pr-2 rounded-[50px] items-center"
              >
                <i className="demo-icon icon-sponsored text-[10px] w-4 h-4 flex items-center justify-center "></i>
                <Text as="span" className="text-[12px] text-neutral800">
                  Sponsored
                </Text>
              </Text>
            )}
            <Box
              as="div"
              className={`absolute bottom-[60px] right-[19px] flex gap-2 flex-col ${isSearchPage ? "z-[2]" : ""}`}
            >
              <Box className="flex justify-end"></Box>

              <Box className="flex justify-end" id={`recipe_favorite_${index}`}>
                <Box
                  as="span"
                  tabIndex={0}
                  ref={mealPlanButtonRef}
                  onClick={(event: any) => {
                    handleAddToMealPlan(event, item);
                  }}
                  onKeyDown={(event: any) => {
                    if (event.key === "Enter" || event.key === " ") {
                      handleAddToMealPlan(event, item);
                      event.currentTarget.click();
                    }
                  }}
                  className={`tab rounded-full cursor-pointer bg-brandWhite [&>span]:text-brandSecondary`}
                >
                  <Box as="div" className="relative overflow-hidden">
                    <Text
                      as="span"
                      className={`text-[18px] h-[40px] w-[40px] group flex justify-end items-center text-brandBlack rounded-full border border-brandSecondary relative transition-all duration-500 hover:border-brandSecondary z-[9] hover:w-[172px]`}
                    >
                      <Text
                        as="span"
                        className={`text-left absolute left-0 pr-[20px] w-auto max-w-[210px] whitespace-nowrap opacity-0 group-hover:opacity-100 transform translate-x-[100%] group-hover:translate-x-0 transition-all duration-500 ease-in-out delay-150 pl-3 text-[14px] z-10 text-brandSecondary`}
                      >
                        {aemModalData?.addToMealPlan ??
                          recipeDetailData[0]?.addToMealPlan}
                      </Text>
                      <Text
                        as="span"
                        className={`flex justify-end items-center rounded-full bg-brandWhite p-[10px] icon-add-calender text-brandSecondary transition-all duration-500 z-20`}
                      ></Text>
                    </Text>
                  </Box>
                </Box>
              </Box>
            </Box>

            <Box
              as="div"
              className="absolute bottom-[12px] right-[19px] flex gap-2 flex-col"
            >
              <Box
                tabIndex="0"
                as="div"
                role="button"
                id={`recipe_favorite_Icon_${index}`}
                className={`tab rounded-full cursor-pointer bg-brandWhite ${checkFavourite ? " [&>span]:text-brandSecondary" : ""}`}
                aria-label={`${checkFavourite ? (aemModalData?.removeFromFavourite ?? recipeModalData[0]?.removeFromFavourite) : (aemModalData?.addToFavourite ?? recipeModalData[0]?.addToFavourite)}`}
                onClick={(event: any) => {
                  handleFavorites(event, item);
                }}
                onKeyDown={(event: any) => {
                  if (event.key === "Enter" || event.key === " ") {
                    handleFavorites(event, item);
                    event.currentTarget.click();
                  }
                }}
              >
                <Box as="div" className="relative overflow-hidden">
                  <Text
                    as="span"
                    className={`text-[18px] h-[40px] w-[40px] group flex justify-end items-center text-brandBlack rounded-full border border-brandSecondary relative transition-all duration-500 hover:border-brandSecondary-500 z-[9]
                  ${checkFavourite ? "hover:w-[212px]" : "hover:w-[164px]"}`}
                  >
                    <Text
                      as="span"
                      className={`text-left absolute left-0 pr-[20px] w-auto max-w-[210px] whitespace-nowrap opacity-0 group-hover:opacity-100 transform translate-x-[100%] group-hover:translate-x-0 transition-all duration-500 ease-in-out delay-150 pl-3 text-[14px] z-10 text-brandSecondary`}
                    >
                      {checkFavourite
                        ? aemModalData?.removeFromFavourite ||
                          recipeDetailData[0]?.removeFromFavourite
                        : aemModalData?.addToFavourite ||
                          recipeModalData[0]?.addToFavourite}
                    </Text>
                    <Text
                      as="span"
                      className={`flex justify-end items-center rounded-full bg-brandWhite p-[10px] ${checkFavourite ? "icon-filled-heart text-brandSecondary" : "icon-heart text-brandSecondary"} transition-all duration-500 z-20`}
                    ></Text>
                  </Text>
                </Box>
              </Box>
            </Box>
          </Box>
          <CardHead title={decodeHtml(item?.title || "")} />
          <CardFoot item={item} />
        </Card>

        {!userId ? (
          <>
            <LoginModal
              isModalOpen={isLoginModalOpen}
              closeModal={closeLoginModal}
              label={
                MESSAGE?.LOGIN_MESSAGE ?? mealPlanDefautMessage[0]?.loginMessage
              }
              recipeId={recipeId}
            />
            <RecipeCardMealPlanLoginPopup
              isRecipeCardLoginModalOpen={isRecipeCardLoginModalOpen}
              closeLoginModal={() => setIsRecipeCardLoginModalOpen(false)}
              recipeId={recipeId}
            />
          </>
        ) : (
          <>
            {(isFavourite || openFavModal) && (
              <FavouriteRecipe
                recipeData={openFavModal ? favItem : item}
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
                list_name={list_name}
                FavouritesData={favouritesRecipes}
                favLoading={favLoading}
              />
            )}

            {(isRecipeCardMealPlanModalOpen ||
              (openMealPlanModal &&
                item?.objectID === mealPlanItem?.objectID)) && (
              <RecipeCardMealPlanPopup
                isRecipeCardMealPlanModalOpen={
                  isRecipeCardMealPlanModalOpen || openMealPlanModal
                }
                closeRecipeCardMealPlanModal={() => {
                  setIsRecipeCardMealPlanModalOpen(false);
                  setOpenMealPlanModal(false);
                  mealPlanButtonRef.current?.focus();
                }}
                recipeData={openMealPlanModal ? mealPlanItem : (item ?? [])}
              />
            )}
          </>
        )}
      </Box>
    );
  }
);
export default RecipeCard;
