import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useRef,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { getRecipeListAction } from "@/utils/redux/recipes/addtolistSlice/actions";
import { FAVOURITES, RECIPE_NOT_EXIST_DATA } from "@/utils/constant";
import {
  setFavourites,
  setModifiedFavourite,
  setModifiedRecipeList,
  setOriginalFavourite,
  setOriginalRecipeList,
  setRecipeList,
} from "@/utils/redux/recipes/addtolistSlice";
import {
  fetchDataFromAlgoliaById,
  getEnrichList,
  getPayloadForAlgolia,
} from "@/services/algolia";
import { usePathname } from "next/navigation";
import { setAllMealPlanDataFunc } from "@/templates/mealPlan/commonFunctions/mealPlanUtils";

const useRecipes = () => {
  const [loader, setLoder] = useState(false);
  const [isFavouriteUpdated, setIsFavouriteUpdated] = useState(false);
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
  const {
    recipeList: recipeListData,
    originalRecipeList,
    modifiedRecipeList: recipeList,
    favourite,
    originalFavourite,
    modifiedFavourite,
    searchRecipe,
    sort,
  } = useAppSelector((state) => state.RecipeToList);
  const gigyaToken = useGigyaAccountInfo();
  const dispatch = useAppDispatch();

  const hasFetched = useRef(false);
  const hasMealPlanFetched = useRef(false);

  const pathname = usePathname();

  useEffect(() => {
    if (!Uid) {
      dispatch(setFavourites({}));
      dispatch(setOriginalFavourite({}));
      dispatch(setModifiedFavourite({}));
      dispatch(setOriginalRecipeList([]));
      dispatch(setModifiedRecipeList([]));
      hasFetched.current = false;
      return;
    }

    if (hasFetched.current) return;

    const fetchData = async () => {
      try {
        setLoder(true);
        const { idToken: token } = await gigyaToken();
        const listPromise = dispatch(getRecipeListAction({ token }));

        const [listResult] = await Promise.all([listPromise]);
        const favouritesList =
          listResult.payload.data?.find(
            (list: { list_name: string }) => list.list_name === FAVOURITES
          ) || [];

        const recipeListIDs =
          listResult.payload.data?.filter(
            (list: { list_name: string }) => list.list_name !== FAVOURITES
          ) || [];

        dispatch(setFavourites(favouritesList));
        dispatch(setRecipeList(recipeListIDs));
        if (!hasMealPlanFetched.current && pathname != "/recipes/meal-plan" ) {
          hasMealPlanFetched.current = true;
          await setAllMealPlanDataFunc(Uid, dispatch, token);
        }

        // Execute only if the page is myrecipelist or originalRecipeList is empty or modified recipelist is empty.
        if (
          pathname == "/recipes/my-recipe-lists" ||
          !originalRecipeList.length ||
          !recipeList.length
        ) {
          const enrichedList = await fetchAndSet(listResult.payload.data);
          const recipeLists =
            enrichedList?.filter(
              (list: { list_name: string }) => list.list_name !== FAVOURITES
            ) || [];

          const favouriteRecipeLists =
            enrichedList?.filter(
              (list: { list_name: string }) => list.list_name === FAVOURITES
            ) || [];
          dispatch(setOriginalFavourite(favouriteRecipeLists[0]));
          dispatch(setModifiedFavourite(favouriteRecipeLists[0]));
          dispatch(setModifiedRecipeList(recipeLists));
          dispatch(setOriginalRecipeList(recipeLists));
          setIsFavouriteUpdated(true);
        }

        // Handle 401s
        [listResult].forEach((result) => {
          if (result?.payload?.status === 401) {
            console.log("Session TimeOut");
          }
        });
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoder(false);
        hasFetched.current = true;
      }
    };
    void fetchData();
  }, [Uid]);

  return {
    loader,
    recipeListData,
    originalRecipeList,
    recipeList,
    favourite,
    originalFavourite,
    modifiedFavourite,
    searchRecipe,
    sort,
    isFavouriteUpdated,
    setIsFavouriteUpdated,
  };
};

export default useRecipes;

const fetchAndSet = async (recipeListData: any) => {
  const payload = getPayloadForAlgolia(recipeListData);
  try {
    const data: any = await fetchDataFromAlgoliaById(payload);
    const enricedAlgoliaData = payload.map((item: any, index: number) => {
      const result = data.results[index];
      return (
        result ?? {
          title: `${RECIPE_NOT_EXIST_DATA}`,
          objectID: item?.objectID,
          featuredImage: "/content/dam/empire/sobeys/assets/logo/sobeys.svg",
        }
      );
    });
    const enrichedList = getEnrichList(recipeListData, enricedAlgoliaData);
    return enrichedList;
  } catch (error) {
    console.error("Error fetching Algolia data:", error);
    return null;
  }
};
