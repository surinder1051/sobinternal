// javascript-obfuscator:disable
"use client";
import { Box } from "@dxp-feed/ui/Box";
import { Columns } from "@dxp-feed/ui/Columns";
import { Row } from "@dxp-feed/ui/Row";
import { Text } from "@dxp-feed/ui/Text";
import { Separator } from "@dxp-feed/ui/Separator";
import {
  useEffect,
  useState,
  useRef,
  useAppSelector,
  useAppDispatch,
  useCallback,
} from "@/utils/hooks/reactUseCustomHooks";
import YouMayLike from "./_components/YouMayLike";
import RecipeCooking from "./_components/RecipeCooking";
import BreadcrumbWrapper from "@/components/Breadcrumb";
import { InnerBannerFull } from "@dxp-feed/ui/InnerBannerFull";
import { usePathname, useRouter } from "next/navigation";
import { sendSalesforceInteraction } from "@/helpers/cdnSdk";
import { minToHourConverter } from "@/helpers/useCommonFunctions";
import { getUTMParameter } from "@/helpers/getUTMParameters";
import Loader from "@/components/Loader";
import { SiteContainer } from "@/components/Container";
import { addDataLayerOfRecipeToList } from "@/helpers/dataLayer";
import useFavorites from "./common/commonRecipeFunctions/useFavourites";
import ImageWrapper from "@/components/ImageWrapper";
import { analyticsViewEvent } from "@/services/algolia/analytics";
import { algoliaConfig } from "@/services/algolia/config";
import AdSlot from "@/helpers/gpt";
import { setCurrentPage } from "@/utils/redux/ads";
import { adsScript } from "@/utils/adsTempConstant";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import { setMessages } from "@/utils/redux/recipes/recipeSlice";
import { setMessages as setMealPlanMessages } from "@/utils/redux/mealPlan/mealPlanSlice";
import {
  setAemData,
  setAemDetail,
} from "@/utils/redux/recipes/aemContentSlice";
import {
  breadcrumbListRecipeDetails,
  decodeHtml,
  getPreferenceTags,
} from "./common/commonRecipeFunctions";
import { DEFAULT_RECIPE_FILTER, ORIGIN, RecipeImage } from "@/utils/constant";
import { useGigyaToken } from "./common/commonRecipeFunctions/getGigyaToken";
import dynamic from "next/dynamic";
import useInteractionEventAnalytics from "@/utils/hooks/useInteractionEventAnalytics";
import PersonalNote from "./_components/PersonalNote";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import { getRecipePersonalNoteAction } from "@/utils/redux/recipes/personalNoteSlice/actions";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import useRecipes from "./common/commonRecipeFunctions/getRecipes";
import ToastMessage from "../common/ToastMessage";
import AddToShoppingList from "./UI/Modals/AddToShoppingList";
import RecipeCookingMode from "./_components/RecipeCookingMode";
import RecipeDescription from "./UI/RecipeDetailComponents/RecipeDescription";
import { getSimilarRecipes } from "./common/commonRecipeFunctions/getSimilarRecipes";
import RecipeTag from "./UI/RecipeDetailComponents/RecipeTag";
import RecipeTabs from "./UI/RecipeDetailComponents/RecipeTabs";
import MealPlanBtn from "./UI/RecipeDetailComponents/MealPlanBtn";
import FavoriteBtn from "./UI/RecipeDetailComponents/FavoriteBtn";
import SocialShareBtn from "./UI/RecipeDetailComponents/SocialShare";
import PrintBtn from "./UI/RecipeDetailComponents/PrintBtn";
import { mealPlanDefautMessage } from "@/utils/aemDefaultData";

const RecipePrint = dynamic(() => import("./_components/RecipePrint"), {
  ssr: false,
});
const RecipeSteps = dynamic(() => import("./_components/RecipeSteps"));
const RecipeIngredients = dynamic(
  () => import("./_components/RecipeIngredients")
);
const FavouriteRecipe = dynamic(() => import("./_components/FavouriteRecipe"), {
  ssr: false,
});
const LoginModal = dynamic(() => import("./UI/Modals/LoginModal"), {
  ssr: false,
});
const RecipeCardMealPlanPopup = dynamic(
  () => import("./_components/RecipeCardMealPlanPopup"),
  { ssr: false }
);
const RecipeCardMealPlanLoginPopup = dynamic(
  () => import("./_components/RecipeCardMealPlanLoginPopup"),
  { ssr: false }
);

const RecipeDetail = ({
  slug,
  aemServerData,
  item,
  similarRecipeFilter,
}: {
  slug: string;
  aemServerData: any;
  item: any;
  similarRecipeFilter: any;
}) => {
  const gigyaToken = useGigyaAccountInfo();
  const isOnline = useNetwork();
  const { resetLoginParams } = useGigyaToken();
  const path = useAppSelector((state) => state?.adsSclice?.page ?? "");
  const [currentUrl, setCurrentUrl] = useState<string>("");
  const [loader, setLoader] = useState<boolean>(true);
  const [ingredientSelected, setIngredientSelected] = useState<string>("");
  const pathname = usePathname();
  const router = useRouter();

  const [checkFavourite, setCheckFavourite] = useState<boolean>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [openFavModal, setOpenFavModal] = useState<any>(false);

  const [openMealPlanModal, setOpenMealPlanModal] = useState<any>(false);
  const [isRecipeCardMealPlanModalOpen, setIsRecipeCardMealPlanModalOpen] =
    useState(false);
  const [isRecipeCardLoginModalOpen, setIsRecipeCardLoginModalOpen] =
    useState(false);
  const [noteLoading, setNoteLoading] = useState(false);
  const [personalNoteData, setPersonalNoteData] = useState<any>({});
  const [preferencRecipes, setPreferenceRecipes] = useState([]);
  const [showPreference, setShowPreference] = useState(false);
  const { aemDetail: aemData, aemRecipeModelData: aemModalData } =
    useAppSelector((state) => state.AemModalSlice);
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
  const { messages: MESSAGE } = useAppSelector((state) => state.messageSlice);
  const dataLayerListName: any = useAppSelector(
    (state) => state.dataLayerSlices
  );
  const {
    uid: Uid,
    isLoading,
    lifestyles,
  } = useAppSelector((state) => state.gigyaslice);
  const dispatch = useAppDispatch();

  const { favourite } = useRecipes();

  const [measuringUnit, setMeasuringUnit] = useState<string>("imperial");

  const handleUnitChangeFromChild = (value: string) => {
    setMeasuringUnit(value);
  };

  if (!item || Object.keys(item).length === 0) {
    router.replace("/not-found");
  }

  useEffect(() => {
    if (item) {
      setLoader(false);
      requestAnimationFrame(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }, [item]);
  const contentRef = useRef<HTMLDivElement>(null);

  const hasFetchedSimilarRecipes = useRef(false);
  useEffect(() => {
    if (isLoading || hasFetchedSimilarRecipes.current) return;
    let tags;
    if (lifestyles) {
      const data = Object.entries(lifestyles).filter((val) => val[1] == true);
      if (data.length > 0) {
        tags = getPreferenceTags(lifestyles);
        setShowPreference(true);
      } else {
        tags = similarRecipeFilter;
        setShowPreference(false);
      }
    } else {
      tags = similarRecipeFilter;
      setShowPreference(false);
    }
    const getFetchPreference = async () => {
      if (tags != null) {
        const filter = `${DEFAULT_RECIPE_FILTER} AND ${tags}`;
        const similarRecipes = await getSimilarRecipes(filter);
        setPreferenceRecipes(similarRecipes);
        hasFetchedSimilarRecipes.current = true;
      }
    };
    void getFetchPreference();
  }, [isLoading, lifestyles]);
  /** Checking if the recipe is favourite or not */
  useEffect(() => {
    if (
      favourite?.recipes?.some((val: any) => val.recipe_id === item?.objectID)
    ) {
      setCheckFavourite(true);
    } else {
      setCheckFavourite(false);
    }
  }, [favourite?.recipes, item]);

  const loginStates = useCallback(
    async (item: any) => {
      setOpenMealPlanModal(true);
    },
    [setOpenMealPlanModal]
  );

  useEffect(() => {
    const fetchPersonalNote = async () => {
      if (!isOnline) {
        dispatch(
          setToastMessage({
            message: `${MESSAGE?.ERROR_MESSAGE?.OFFLINE_ERROR ?? mealPlanDefautMessage[0]?.offlineError}`,
            status: "other",
            color: "error",
          })
        );
        return;
      }
      if (!Uid) return;
      try {
        setNoteLoading(true);
        const { idToken: token } = await gigyaToken();
        const result = await dispatch(
          getRecipePersonalNoteAction({ token, recipe_id: item?.objectID })
        );
        if (result?.payload?.status == 401) {
          resetLoginParams();
          return;
        }
        const savedNote = result?.payload?.data?.personal_note;
        if (savedNote) {
          setPersonalNoteData({
            id: result?.payload?.data?.id,
            personalNote: savedNote,
          });
        }
      } catch (err) {
        console.error("Error fetching personal note", err);
      } finally {
        setNoteLoading(false);
      }
    };

    if (Uid) {
      void fetchPersonalNote();
      // void handleFavourites();
      void afterLoginAddToMealPlan({
        loginStates,
      });
    }
  }, [Uid]);

  /** Fetching Messages, Popup Data and Recipe Details data from AEM */
  const getAllData = async () => {
    dispatch(setMessages(aemServerData?.successAndErrorMessages));
    dispatch(setAemData(aemServerData?.aemData));
    dispatch(setAemDetail(aemServerData?.aemDetail));
    dispatch(setMealPlanMessages(aemServerData?.successAndErrorMessages));
  };

  useEffect(() => {
    const GetData = async () => {
      try {
        // Trigger analytics view event
        if (item?.objectID)
          analyticsViewEvent({
            kind: "recipes",
            index: algoliaConfig.indexNames.recipes,
            objectIDs: [item?.objectID],
            userToken: Uid ?? undefined,
          });
        // Construct the current page URL
        const pageUrl = ORIGIN + pathname;
        setCurrentUrl(pageUrl);

        // Salesforce interaction payload
        const brand = process.env.NEXT_PUBLIC_MERCHANT_IDENTIFIER ?? "Sobeys";
        const isAnonymous = Uid ? 0 : 1;
        sendSalesforceInteraction({
          name: "recipeViewed",
          screenClass: pageUrl,
          screenName: item.pageSlug,
          gigyaUid: Uid ?? "",
          banner: brand,
          isAnonymous,
          utmSource: getUTMParameter("utm_source"),
          utmMedium: getUTMParameter("utm_medium"),
          utmCampaign: getUTMParameter("utm_campaign"),
        });
      } catch (error) {
        console.log("Error fetching recipe data:", error);
      } finally {
        // window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    void getAllData();
    void GetData();
    dispatch(setCurrentPage("/recipes/[slug]"));
  }, []);

  const handleEvent = useInteractionEventAnalytics();

  const handleAddToFavouriteAlgoliaEvent = () => {
    handleEvent({
      id: String(item.objectID),
      type: "recipes",
      eventType: "addToFavourite",
    });
  };

  /** Set Dynamic Ingredient data for Print   */
  const handlePrintIngredient = (value: string) => {
    setIngredientSelected(value);
  };

  /** Close Login Modal */
  const closeLoginModal = () => setIsLoginModalOpen(false);

  const hasRun = useRef(false);
  useEffect(() => {
    if (!hasRun.current) {
      void afterLoginAddToFav({
        hasRunRef: hasRun,
        setOpenFavModal,
      });
    }
  }, [favourite?.id]);

  console.log({ item });

  return (
    <>
      {isLoading || loader || noteLoading ? (
        <Loader className="fixed inset-0 bg-[#fff] bg-opacity-70 z-[9999] flex items-center justify-center" />
      ) : (
        <>
          <ToastMessage />
          <SiteContainer>
            <BreadcrumbWrapper
              breadcrumbList={breadcrumbListRecipeDetails(slug, item?.title)}
            />
          </SiteContainer>
          <InnerBannerFull
            imageSrc={`${item?.featuredImage ? RecipeImage + item?.featuredImage : item?.featuredImage}`}
            loading="lazy"
            color="green"
            className="[&>div:nth-child(2)>div]:mx-0"
            contentClass="gap-4 xl:gap-6 px-0 pt-4 md:py-8 xl:px-2 lg:py-10 xl:pl-0"
            imageClass=""
            imageAlt={
              item?.featuredImageAltText
                ? `${item?.featuredImageAltText}`
                : `${item?.title}`
            }
          >
            <Box as="div" className="xl:max-w-[498px]">
              <Text as="h1" className="font-raleway title-2 text-brandWhite ">
                {decodeHtml(item?.title || "")}
              </Text>
            </Box>
            <Box as="div" className="xl:max-w-[498px]">
              <RecipeCooking
                totalTime={minToHourConverter(item?.cooking?.totalTime)}
                skillLevel={item?.cooking?.skillLevel}
                serving={item?.servings}
                aemData={aemData}
              />
            </Box>
          </InnerBannerFull>

          <SiteContainer className="pt-4 md:pt-6">
            <Row>
              <Columns className="col-12 col-sm-12 col-md-12 col-xl-4 ">
                {item?.recipeTags.length > 0 && (
                  <Box as="div" className="flex flex-col justify-between">
                    <Box
                      as="div"
                      className="lg:flex gap-3 flex-wrap hidden mb-6 xl:mb-0"
                    >
                      <RecipeTag
                        recipeTags={item?.recipeTags}
                        className={`rounded-[100px] text-[14px] items-center space-x-2 bg-[#DCDCDC] text-brandBlack flex gap-3 font-[14px] py-1 px-2 tab`}
                      />
                    </Box>
                  </Box>
                )}
              </Columns>
              <Columns className="col-12 col-sm-12 col-md-12 col-xl-8  ">
                <Box className="flex flex-col lg:flex-row pb-4 md:pb-6 gap-4 md:gap-6 xl:gap-0 lg:pb-0 justify-strat lg:justify-between xl:justify-end w-full">
                  <Box
                    as="div"
                    className="w-full md:w-auto flex gap-2 [&>div]:flex-1 md:[&>div]:flex-none"
                  >
                    <AddToShoppingList
                      item={item}
                      measuringUnit={measuringUnit}
                    />
                    <Box
                      onClick={() => {
                        if (!Uid) {
                          setIsRecipeCardLoginModalOpen(true);
                        } else {
                          setIsRecipeCardMealPlanModalOpen(true);
                        }
                      }}
                    >
                      <MealPlanBtn aemModalData={aemModalData} />
                    </Box>
                    <Box
                      as="div"
                      id="save_to_my_recipe_list"
                      className={`cursor-pointer`}
                      aria-haspopup="dialog"
                      onClick={() => {
                        openFavourite();
                        const isAddingToFavorites =
                          favourite && !checkFavourite;
                        if (isAddingToFavorites && Uid) {
                          addDataLayerOfRecipeToList({
                            event: "add_to_favorite",
                            recipe_name: item?.title,
                            list_name:
                              dataLayerListName.dataLayerList || "Recipes",
                            recipe_list_name: "Favourites",
                            page_title: document.title,
                            item: "Recipe",
                          });
                        }
                        if (!checkFavourite && Uid)
                          handleAddToFavouriteAlgoliaEvent();
                        if (favourite && Uid)
                          addToFavorite(item, checkFavourite);
                        setIsLoginModalOpen(true);
                      }}
                    >
                      <FavoriteBtn
                        checkFavourite={checkFavourite}
                        aemData={aemData}
                      />
                    </Box>

                    {!Uid ? (
                      <>
                        <LoginModal
                          isModalOpen={isLoginModalOpen}
                          closeModal={closeLoginModal}
                          label={
                            MESSAGE?.LOGIN_MESSAGE ??
                            mealPlanDefautMessage[0]?.loginMessage
                          }
                          recipeId={item?.objectID}
                        />
                        <RecipeCardMealPlanLoginPopup
                          isRecipeCardLoginModalOpen={
                            isRecipeCardLoginModalOpen
                          }
                          closeLoginModal={() => {
                            setIsRecipeCardLoginModalOpen(false);
                          }}
                          recipeId={item?.objectID}
                        />
                      </>
                    ) : (
                      <>
                        {(isFavourite || openFavModal) && (
                          <FavouriteRecipe
                            recipeData={item}
                            isModalOpen={isModalOpen}
                            setIsModalOpen={setIsModalOpen}
                            list_name={"You may also like"}
                            FavouritesData={favourite?.recipes}
                            favLoading={favLoading}
                          />
                        )}
                        {(isRecipeCardMealPlanModalOpen ||
                          openMealPlanModal) && (
                          <RecipeCardMealPlanPopup
                            isRecipeCardMealPlanModalOpen={
                              isRecipeCardMealPlanModalOpen || openMealPlanModal
                            }
                            closeRecipeCardMealPlanModal={() => {
                              setIsRecipeCardMealPlanModalOpen(false);
                              setOpenMealPlanModal(false);
                            }}
                            recipeData={item ?? []}
                            recipeSlug={slug}
                          />
                        )}
                      </>
                    )}
                  </Box>
                  <RecipeCookingMode title={item?.title || ""} />
                </Box>
              </Columns>
              <Columns className="col-12">
                <RecipeDescription description={item?.description} />
              </Columns>
              <Columns className="col-12 col-sm-12 col-md-12 col-lg-6 ">
                <Box as="div" className="hidden md:block">
                  <RecipeIngredients
                    ingredients={item?.ingredients}
                    handlePrintIngredient={handlePrintIngredient}
                    aemData={aemData}
                    recipeName={item?.title ?? decodeHtml(item?.title || "")}
                    onUnitChange={handleUnitChangeFromChild}
                  />
                </Box>
                <RecipeTabs
                  item={item}
                  aemData={aemData}
                  handlePrintIngredient={handlePrintIngredient}
                />
              </Columns>
              <Columns className="col-12 col-sm-12 col-md-12 col-lg-6 ">
                <Box
                  as="div"
                  className="flex flex-col justify-between h-auto lg:pl-6 md:pt-6 lg:pt-0"
                >
                  <Box className="hidden md:flex">
                    <RecipeSteps
                      steps={item?.steps?.filter(Boolean)}
                      aemData={aemData}
                      title={`${item?.title}`}
                    />
                  </Box>
                  <Box as="div" className="hidden lg:block">
                    <Separator
                      orientation="horizontal"
                      className="mb-4 hidden md:flex bg-grey350"
                    />

                    <PersonalNote
                      recipeId={item?.objectID}
                      personalNoteData={personalNoteData}
                    />
                  </Box>
                  <Box
                    as="div"
                    className="justify-center flex-col items-center mt-4 hidden lg:flex"
                  >
                    <Separator
                      orientation="horizontal"
                      color="gray"
                      className="mb-4 hidden md:flex bg-grey350"
                    />

                    <ImageWrapper
                      src={
                        aemData?.recipePromiseImage?.["_publishUrl"] ??
                        "/recipes/Sticker.png"
                      }
                      loading="lazy"
                      width={216}
                      height={216}
                      alt="Sticker"
                    />
                  </Box>
                  <Separator
                    orientation="horizontal"
                    color="gray"
                    className="mb-0 mt-6 lg:my-4 hidden lg:flex bg-grey350"
                  />
                </Box>

                <Box
                  as="div"
                  id="print_recipeList_desktop"
                  className=" flex-col justify-end md:flex-row gap-2 md:gap-6 items-start md:items-center hidden lg:flex lg:pl-6"
                >
                  <Text as="p" className="text-[14px]">
                    {aemData?.shareToFriends}
                    {/* Share to friends */}
                  </Text>
                  <Text
                    as="ul"
                    className="flex gap-2 [&>li]:border [&>li]:border-grey350 [&>li]:rounded-[100px] [&>li]:w-[40px] [&>li]:h-[40px] [&>li]:flex [&>li]:items-center [&>li]:justify-center [&>li>span]:text-brandSecondary [&>li>span]:flex [&>li>span]:items-center [&>li:last-of-type]:bg-brandSecondary [&>li:last-of-type>span]:text-brandWhite"
                  >
                    <SocialShareBtn item={item} currentUrl={currentUrl} />
                    <Separator
                      orientation="vertical"
                      color="gray"
                      className="mx-2 !h-10 bg-grey350"
                    />
                    <PrintBtn item={item} contentRef={contentRef} />
                  </Text>
                </Box>
              </Columns>

              <Columns className="col-12 col-sm-12 col-md-12 col-lg-6 ">
                <Box as="div" className="mt-6 block lg:hidden">
                  <Separator
                    orientation="horizontal"
                    className="mb-4 hidden md:flex bg-grey350"
                  />
                  <PersonalNote
                    recipeId={item?.objectID}
                    personalNoteData={personalNoteData}
                  />
                  <Separator
                    orientation="horizontal"
                    className="my-4 bg-grey350 md:hidden flex"
                  />
                </Box>
                <Box
                  as="div"
                  className="justify-center flex-col items-center mt-4 flex lg:hidden"
                >
                  <Separator
                    orientation="horizontal"
                    color="gray"
                    className="mb-4 hidden md:flex bg-grey350"
                  />

                  <ImageWrapper
                    src={
                      aemData?.recipePromiseImage?.["_publishUrl"] ??
                      "/recipes/Sticker.png"
                    }
                    loading="lazy"
                    width={216}
                    height={216}
                    alt="Sticker"
                  />
                </Box>
              </Columns>
            </Row>
            <Box as="div" className="lg:hidden">
              <Separator
                orientation="horizontal"
                color="gray"
                className="mt-6 mb-4 lg:my-6 bg-grey350"
              />
              <Box
                as="div"
                className="flex flex-col xl:flex-row items-start gap-6"
              >
                <Box
                  as="div"
                  id="print_recipeList_mobile"
                  className="flex flex-col xl:flex-row gap-2 xl:gap-6 items-start xl:items-center"
                >
                  <Text as="p" className="text-[14px]">
                    {aemData?.shareToFriends}
                  </Text>
                  <Text
                    as="ul"
                    className="flex gap-2 
         [&>li]:border [&>li]:border-grey350 [&>li]:rounded-[100px] [&>li]:w-[40px] [&>li]:h-[40px] [&>li]:flex [&>li]:items-center [&>li]:justify-center [&>li>span]:text-brandSecondary [&>li>span]:flex [&>li>span]:items-center [&>li:last-of-type]:bg-brandSecondary [&>li:last-of-type>span]:text-brandWhite"
                  >
                    <SocialShareBtn item={item} currentUrl={currentUrl} />
                    <Separator
                      orientation="vertical"
                      color="gray"
                      className="mx-2 !h-10 bg-grey350"
                    />
                    <PrintBtn item={item} contentRef={contentRef} />
                  </Text>
                </Box>
                <Box
                  as="div"
                  className="mb-0 lg:mb-6 flex gap-3 flex-wrap lg:hidden"
                >
                  <RecipeTag
                    recipeTags={item?.recipeTags}
                    className={`rounded-[100px] text-[14px] items-center space-x-2 bg-[#DCDCDC] text-brandBlack flex gap-3 font-[14px] py-1 px-2 tab`}
                  />
                </Box>
              </Box>
            </Box>

            <Separator
              orientation="horizontal"
              color="gray"
              className="mt-6 bg-grey350"
            />
          </SiteContainer>
          <YouMayLike
            item={preferencRecipes}
            objectId={item.objectID}
            showPreference={showPreference}
          />
          <Box className="flex flex-col items-center justify-center pt-6 pb-12">
            <AdSlot id={adsScript?.[path]?.leaderboardBottom?.id} />
          </Box>
          <RecipePrint
            ref={contentRef}
            data={item}
            aemData={aemData}
            ingredientSelected={ingredientSelected}
          />
          {/* </main> */}
        </>
      )}
    </>
  );
};

export default RecipeDetail;
