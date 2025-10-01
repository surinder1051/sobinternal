import EmblaSlider from "@/components/EmblaSlider";
import ImageWrapper from "@/components/ImageWrapper";
import { minToHourConverter } from "@/helpers/useCommonFunctions";
import { searchBySingleIndex } from "@/services/algolia";
import RecipeCardMealPlanLoginPopup from "@/templates/recipes/_components/RecipeCardMealPlanLoginPopup";
import RecipeCardMealPlanPopup from "@/templates/recipes/_components/RecipeCardMealPlanPopup";
import {
  buildMetricString,
  convertToGm,
  decodeHtml,
} from "@/templates/recipes/common/commonRecipeFunctions";
import { DEFAULT_RECIPE_FILTER, RecipeImage } from "@/utils/constant";
import Loader from "@/components/Loader";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useRef,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { Box, Card, CardFooter, CardHeader, Text } from "@dxp-feed/ui";
import Link from "@/components/Link";
import React, { useCallback } from "react";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import useFavorites from "@/templates/recipes/common/commonRecipeFunctions/useFavourites";
import { addDataLayerOfRecipeToList } from "@/helpers/dataLayer";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import LoginModal from "@/templates/recipes/UI/Modals/LoginModal";
import FavouriteRecipe from "@/templates/recipes/_components/FavouriteRecipe";
import {
  mealPlanDefautMessage,
  mealPlanPageData,
  recipeDetailData,
} from "@/utils/aemDefaultData";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import RecipeCarouselCard from "@/templates/recipes/UI/Cards/RecipeCarouselCard";

const YouMayAlsoLikeMealPlan = () => {
  const [relatedRecipes, setRelatedRecipes] = useState<any>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<any>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const [openFavModal, setOpenFavModal] = useState<any>(false);
  const [favItem, setFavItem] = useState<any>([]);

  const [openMealPlanModal, setOpenMealPlanModal] = useState<any>(false);
  const [mealPlanItem, setMealPlanItem] = useState<any>([]);

  const [favouriteMap, setFavouriteMap] = useState<Record<string, boolean>>({});
  const [isLoading, setIsLoading] = useState(false);
  const indexName = ALGOLIA_INDEXES?.RECIPES?.PRIMARY_INDEX;
  const mealPlanData: any = useAppSelector((state) => state.MealPlan);
  const MealPlanRecipes = mealPlanData?.mealplanRecipeList;
  const visibleDateRange = mealPlanData?.visibleDateRange;
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
  const userId = Uid ?? undefined;
  const { messages: MESSAGE } = useAppSelector((state) => state.messageSlice);
  const { favourite } = useAppSelector((state) => state.RecipeToList);
  const { aemRecipeModelData: aemModalData } = useAppSelector(
    (state) => state.AemModalSlice
  );
  const { aemMealPlanData: aemMealPlanData } = useAppSelector(
    (state) => state.AemModalSlice
  );
  const isOnline: any = useNetwork();
  const dispatch = useAppDispatch();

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

  type MaxIngredientResult = {
    addedRecipes: string[];
    maxIngredients: any[]; // or define a better type if available
  };

  const [isRecipeCardLoginModalOpen, setIsRecipeCardLoginModalOpen] =
    useState(false);

  const [isRecipeCardMealPlanModalOpen, setIsRecipeCardMealPlanModalOpen] =
    useState(false);

  /**
   * Computes the ingredients with the highest metric quantity (converted to grams)
   * for each day within the currently visible date range.
   */
  const getMaxIngredients = useCallback<() => MaxIngredientResult>(() => {
    if (
      !MealPlanRecipes?.length ||
      !visibleDateRange?.startDate ||
      !visibleDateRange?.endDate
    ) {
      return {
        addedRecipes: [],
        maxIngredients: [],
      };
    }

    const { startDate, endDate } = visibleDateRange;

    // Filter recipes within the date range
    const filteredRecipes = MealPlanRecipes?.filter((recipe: any) => {
      const date = new Date(recipe?.schedule_date);
      return date >= new Date(startDate) && date <= new Date(endDate);
    });

    // Group ingredients by schedule_date
    const groupedByDate: Record<string, any[]> = {};
    const addedRecipes: string[] = [];
    const exist = new Set(); // Add unique Recipes only
    filteredRecipes?.forEach((recipe: any) => {
      if (!exist.has(recipe?.recipe_id)) {
        exist.add(recipe?.recipe_id);
        if (recipe?.recipe_id) addedRecipes?.push(recipe?.recipe_id);
        const date = recipe?.schedule_date;
        if (!groupedByDate[date]) groupedByDate[date] = [];
        groupedByDate[date].push(...recipe.ingredients);
      }
    });

    // Get max ingredient per date
    const maxIngredientsPerDate = Object.entries(groupedByDate)
      .map(([_, ingredients]) => {
        if (!ingredients?.length) return null;

        const enriched = ingredients?.map((item: any) => {
          const metricStr = buildMetricString(item);
          return {
            ...item,
            quantity: {
              ...item.quantity,
              MetInGm: convertToGm(metricStr),
            },
          };
        });
        return enriched?.reduce(
          (max: any, item: any) =>
            item?.quantity?.MetInGm > max?.quantity?.MetInGm ? item : max,
          enriched[0]
        );
      })
      .filter(Boolean); // remove nulls

    const result = {
      addedRecipes: addedRecipes, //Unique Recipe Ids
      maxIngredients: maxIngredientsPerDate,
    };
    return result;
  }, [MealPlanRecipes, visibleDateRange]);

  useEffect(() => {
    const fetchRelatedRecipes = async () => {
      setIsLoading(true); // Start loading
      try {
        const { maxIngredients, addedRecipes } = getMaxIngredients();
        if (!maxIngredients?.length) {
          setRelatedRecipes([]);
          setIsLoading(false);
          return;
        }

        const query1 = maxIngredients?.length
          ? maxIngredients
              .map(
                (ingredient) =>
                  `ingredients.ingredient:"${ingredient?.ingredient}"`
              )
              .join(" OR ")
          : "";

        const query2 = addedRecipes?.length
          ? addedRecipes
              .map((recipeId: any) => `NOT objectID:"${recipeId}"`)
              .join(" AND ")
          : "";

        const filterParts = [DEFAULT_RECIPE_FILTER];
        if (query1) filterParts.push(`(${query1})`);
        if (query2) filterParts.push(`(${query2})`);

        const filters = filterParts.join(" AND ");

        const searchParams: Record<string, any> = {};
        if (filters) {
          searchParams.filters = filters;
        }
        // Only pass filters if it's not empty
        const relatedRecipesResponse = await searchBySingleIndex({
          indexName,
          searchParams,
        });
        setRelatedRecipes(relatedRecipesResponse?.hits?.slice(0, 12));
      } catch (error) {
        console.error("Error fetching related recipes:", error);
      } finally {
        setIsLoading(false); // End loading
      }
    };

    void fetchRelatedRecipes();
  }, [MealPlanRecipes, visibleDateRange, indexName, getMaxIngredients]);

  useEffect(() => {
    if (favourite?.recipes?.length) {
      const map: Record<string, boolean> = {};
      relatedRecipes?.forEach((recipe: any) => {
        map[recipe.objectID] = favourite?.recipes?.some(
          (fav: any) => fav.recipe_id === recipe.objectID
        );
      });
      setFavouriteMap(map);
    } else {
      // No favourites, mark all as false
      const map: Record<string, boolean> = {};
      relatedRecipes?.forEach((recipe: any) => {
        map[recipe?.objectID] = false;
      });
      setFavouriteMap(map);
    }
  }, [favourite?.recipes, relatedRecipes]);

  const handleFavorites = (event: any, recipe: any) => {
    event.preventDefault();
    openFavourite();
    setSelectedRecipe(recipe);
    addDataLayerOfRecipeToList({
      event: "add_to_favorite",
      recipe_name: recipe?.title,
      list_name: "",
      recipe_list_name: "Favorite",
      page_title: document.title,
      item: "Recipe",
    });
    addToFavorite(recipe);
    setIsLoginModalOpen(true);
  };
  const handleAddToMealPlan = (event: any, recipe: any) => {
    event.preventDefault();
    event.stopPropagation();
    if (!isOnline) {
      dispatch(
        setToastMessage({
          message: `${MESSAGE?.ERROR_MESSAGE?.OFFLINE_ERROR ?? mealPlanDefautMessage[0]?.offlineError}`,
          status: "error",
          messageOf: "meal",
          color: "error",
        })
      );
    } else {
      setSelectedRecipe(recipe);
      if (!Uid) {
        setIsRecipeCardLoginModalOpen(true);
      } else {
        setIsRecipeCardMealPlanModalOpen(true);
      }
    }
  };

  const hasRun = useRef(false);
  useEffect(() => {
    if (!hasRun.current) {
      void afterLoginAddToFav({
        hasRunRef: hasRun,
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

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        relatedRecipes?.length > 0 && (
          <>
            <Text as="h2" className="title-secondary pb-6">
              {aemMealPlanData?.youMayAlsoLikeTitle ??
                mealPlanPageData[0]?.youMayAlsoLikeTitle}
            </Text>

            <EmblaSlider
              align="start"
              containScrollSnap={"true"}
              thumbnails={false}
              options={{ loop: false, dragFree: true }}
              slidesPerView={{
                base: 1.2,
                sm: 2.07,
                ssm: 2.8,
                md: 3.32,
                lg: 4,
                xl: 4,
                xxl: 4,
              }}
              slidesToScroll={{
                base: 4,
                sm: 2,
                ssm: 2,
                md: 3,
                lg: 4,
                xl: 4,
                xxl: 4,
              }}
              className="productlistSlider mb-[48px]"
              slideClassName="!min-w-[293px] lg:!min-w-[unset] !pb-0"
              rowClassName="2md:!mr-[-48px] lg:!mr-auto "
            >
              {relatedRecipes?.map((recipe: any, index: any) => {
                return (
                  <RecipeCarouselCard
                    key={`related_${index}_${recipe?.objectID}`}
                    item={{
                      ...recipe,
                      image: recipe.featuredImage,
                      preparationTime: recipe?.cooking?.totalTime,
                      id: recipe?.objectID,
                    }}
                    favouritesRecipes={favourite?.recipes}
                    grid={true}
                  />
                );
              })}
            </EmblaSlider>
          </>
        )
      )}

      {!userId ? (
        <>
          <LoginModal
            isModalOpen={isLoginModalOpen}
            closeModal={closeLoginModal}
            label={
              MESSAGE?.LOGIN_MESSAGE ?? mealPlanDefautMessage[0]?.loginMessage
            }
            recipeId={selectedRecipe?.objectID}
          />
          <RecipeCardMealPlanLoginPopup
            isRecipeCardLoginModalOpen={isRecipeCardLoginModalOpen}
            closeLoginModal={() => setIsRecipeCardLoginModalOpen(false)}
            recipeId={selectedRecipe?.objectID}
          />
        </>
      ) : (
        <>
          {(isFavourite || openFavModal) && (
            <FavouriteRecipe
              recipeData={openFavModal ? favItem : selectedRecipe}
              isModalOpen={isModalOpen}
              setIsModalOpen={setIsModalOpen}
              list_name={""}
              FavouritesData={favourite?.recipes}
              favLoading={favLoading}
            />
          )}

          {(isRecipeCardMealPlanModalOpen || openMealPlanModal) && (
            <RecipeCardMealPlanPopup
              isRecipeCardMealPlanModalOpen={
                isRecipeCardMealPlanModalOpen || openMealPlanModal
              }
              closeRecipeCardMealPlanModal={() => {
                setIsRecipeCardMealPlanModalOpen(false);
                setOpenMealPlanModal(false);
                setSelectedRecipe(null);
              }}
              recipeData={
                openMealPlanModal ? mealPlanItem : (selectedRecipe ?? [])
              }
            />
          )}
        </>
      )}
    </>
  );
};

export default YouMayAlsoLikeMealPlan;
