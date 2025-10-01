"use client";
import { Box } from "@dxp-feed/ui/Box";
import {
  useAppDispatch,
  useAppSelector,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { RecipeGrid } from "./_components/RecipeGrid";
import { Text } from "@dxp-feed/ui/Text";
import { Button } from "@dxp-feed/ui/Button";
import SideBarTemplate from "../algolia/SideBarTemplate";
import usePageHandler from "./common";
import { DEFAULT_RECIPE_FILTER, SHORTING_RECIPES } from "@/utils/constant";
import { useSortBy } from "@dxp-feed/algolia";
import useScrollBlocker from "./common/commonRecipeFunctions/useScrollBlocker";
import { setMessages } from "@/utils/redux/recipes/recipeSlice";
import { setMessages as setMealPlanMessages } from "@/utils/redux/mealPlan/mealPlanSlice";
import { setAemData } from "@/utils/redux/recipes/aemContentSlice";
import { setClearFilters } from "@/utils/redux/recipes/algoliaSlice";
import { BreadcrumbData, RecipeType } from "@/utils/types/recipes";
import FeaturedRecipe from "../home/_components/Content/RecipeCarousal";
import SectionTitle from "../home/_components/Content/SectionTitle";
import { aemSortOrder } from "./common/commonRecipeFunctions";
import useRecipes from "./common/commonRecipeFunctions/getRecipes";
import ToastMessage from "../common/ToastMessage";
import CategorieList from "./_components/CategorieList";
import ListHead from "./UI/RecipeListComponents/ListHead";
interface RecipeListingProps {
  text?: string;
  isSearchPage?: boolean;
  searchQuery?: string;
  aemServerData?: any;
  aemRecipeData?: any;
  preferredResults?: RecipeType[];
}

const Recipes: React.FC<RecipeListingProps> = ({
  text,
  isSearchPage = false,
  searchQuery = "",
  aemServerData,
  aemRecipeData,
  preferredResults,
}) => {
  const [isUlVisible, setIsUlVisible] = useState(false);
  const [isSortVisible, setIsSortVisible] = useState(false);
  const { pageFilters } = useAppSelector((state) => state.algoliaDataSlice);
  const dispatch = useAppDispatch();
  const { aemFilterData }: any = useAppSelector(
    (state) => state.getAemDataSlice
  );
  const { bodyRef, disableBackgroundScroll, enableBackgroundScroll } =
    useScrollBlocker();
  const toggleFilter = useCallback(() => setIsUlVisible((prev) => !prev), []);
  const toggleSort = useCallback(() => {
    setIsSortVisible((prev) => !prev);
    disableBackgroundScroll();
  }, []);

  useRecipes();
  useEffect(() => {
    (window as any).SalesforceInteractions?.init({
      consents: [
        {
          provider: "OneTrust",
          purpose: "Tracking",
          status: (window as any).SalesforceInteractions.ConsentStatus.OptIn,
        },
      ],
    });

    const getAllData = async () => {
      dispatch(setMessages(aemServerData?.successAndErrorMessages));
      dispatch(setMealPlanMessages(aemServerData?.successAndErrorMessages));
      dispatch(setAemData(aemServerData?.aemData));
    };
    if (aemServerData) {
      void getAllData();
    }
    dispatch(setClearFilters());
  }, []);

  const closeSortHandler = useCallback(() => {
    setIsSortVisible(false);
    enableBackgroundScroll();
  }, []);
  const sortUlHandler = useCallback(() => setIsUlVisible(false), []);

  const breadcrumb: BreadcrumbData[] = useMemo(
    () => [
      { text: "Home", href: "/" },
      { text: "Recipes", href: "" },
    ],
    []
  );

  usePageHandler();
  return (
    <>
      {DEFAULT_RECIPE_FILTER && (
        <SideBarTemplate
          breadcrumbList={breadcrumb}
          isUlVisible={isUlVisible}
          closeUl={sortUlHandler}
          filterData={aemSortOrder(aemFilterData)}
          isSortVisible={isSortVisible}
          closeSort={closeSortHandler}
          isSearchPage={isSearchPage}
          type="recipes"
          clearFilterAttributes={[]}
          searchQuery={searchQuery}
          className={!searchQuery && isSearchPage ? `[&_.sideBar]:hidden` : ""}
          filters={DEFAULT_RECIPE_FILTER}
          pagePath="recipes"
          preferredResults={preferredResults}
        >
          {!isSearchPage && (
            <Text as="h2" className="text-[28px] font-bold pb-6 font-sans">
              {aemRecipeData?.title || "Recipes"}
            </Text>
          )}
          {!isSearchPage && (
            <>
              <CategorieList
                aemCategorieData={aemRecipeData?.recipeCategories}
              />
              <Box className="[&>div]:px-0 mt-[-32px] lg:mt-[-40px]">
                <SectionTitle
                  as="h3"
                  title={
                    aemRecipeData?.aemFeaturedRecipe?.recipeHeading?.heading ||
                    "Featured Recipes"
                  }
                  titleClassname="!text-[28px] lg:!text-[24px]"
                />
              </Box>
              <Box className="pb-6 [&_.recipeSecton>:first-child]:pr-0 [&_.recipeSecton>:last-child]:mr-[-24px] 2md:[&_.recipeSecton>:last-child]:mr-[-48px] lg:[&_.recipeSecton>:last-child]:mr-0">
                <FeaturedRecipe
                  homepageBanner={{
                    banner:
                      aemRecipeData?.aemFeaturedRecipe
                        ?.homePageRecipeBannerData,
                    recipeheading:
                      aemRecipeData?.aemFeaturedRecipe?.recipeHeading,
                  }}
                  homePageRecipeData={aemRecipeData?.aemFeaturedRecipe?.featuredRecipe?.map(
                    (recipe: any) => ({
                      ...recipe,
                      objectID: recipe.id,
                      featuredImage: recipe.image,
                    })
                  )}
                />
              </Box>
            </>
          )}
          <ToastMessage />
          <Box as="div">
            {!!searchQuery === isSearchPage && (
              <ListHead
                text={text}
                aemRecipeData={aemRecipeData}
                aemFilterData={aemFilterData}
                toggleFilter={toggleFilter}
                ref={bodyRef}
                toggleSort={toggleSort}
              />
            )}
            <Box as="div" className="recipeMain">
              <RecipeGrid
                list_name="Recipes"
                searchQuery={searchQuery}
                isSearchPage={isSearchPage}
              />
            </Box>
          </Box>
        </SideBarTemplate>
      )}
    </>
  );
};

export default Recipes;