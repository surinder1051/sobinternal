"use client";
import {
  useAlgoliaSearch,
  useFilter,
  useHits,
  useSortBy,
} from "@dxp-feed/algolia";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { Box } from "@dxp-feed/ui/Box";
import { RecipeGrid } from "./_components/RecipeGrid";
import { formatSlug } from "@/helpers/useCommonFunctions";
import { Text } from "@dxp-feed/ui/Text";
import {
  FAVOURITES,
  RECIPETAG,
  SHORTING_RECIPES,
  SORT_ORDER,
} from "@/utils/constant";
import { Button } from "@dxp-feed/ui/Button";
import SideBarTemplate from "../algolia/SideBarTemplate";
import usePageHandler from "./common";
import { RecipeType } from "@/utils/types/recipes";
import { setMessages, setSortDefault } from "@/utils/redux/recipes/recipeSlice";
import { setMessages as setMealPlanMessages } from "@/utils/redux/mealPlan/mealPlanSlice";
import { setAemData } from "@/utils/redux/recipes/aemContentSlice";
import { Toast } from "@dxp-feed/ui";
import Link from "@/components/Link";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import { createRecipeListAction } from "@/utils/redux/recipes/addtolistSlice/actions";
import { setClearFilters } from "@/utils/redux/recipes/algoliaSlice";
import { useRouter } from "next/navigation";
import { useGigyaToken } from "./common/commonRecipeFunctions/getGigyaToken";
import { aemSortOrder } from "./common/commonRecipeFunctions";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";
import useRecipes from "./common/commonRecipeFunctions/getRecipes";
import ToastMessage from "../common/ToastMessage";
const RecipeCategorieList = ({
  text,
  slug,
  aemServerData,
}: {
  text: string;
  slug: string;
  aemServerData?: any;
}) => {
  const decodedSlug = formatSlug(decodeURIComponent(slug));
  usePageHandler();
  const { status } = useAlgoliaSearch();
  const { items, refine } = useFilter({
    attribute: RECIPETAG,
  });
  const router = useRouter();

  const { aemFilterData, sortOptionLabel }: any = useAppSelector(
    (state) => state.getAemDataSlice
  );
  const [isUlVisible, setIsUlVisible] = useState(false);
  const [isSortVisible, setIsSortVisible] = useState(false);
  const dispatch = useAppDispatch();
  const { getAccountInfo } = useGigyaToken();
  const gigyaToken = useGigyaAccountInfo();
  const hasSearchedOnce = useRef(false);
  const toastMessage = useAppSelector((state) => state.toastMessageSlice);
  const { uid: Uid, id_token } = useAppSelector((state) => state.gigyaslice);
  const { filters } = useAppSelector((state) => state.algoliaDataSlice);
  const toggleFilter = () => setIsUlVisible((prev) => !prev);
  const toggleSort = () => setIsSortVisible((prev) => !prev);
  const breadcrumb = [
    { text: "Home", href: "/" },
    { text: "Recipes", href: "/recipes" },
    { text: decodedSlug, href: `` },
  ];
  const { items: recipes } = useHits() as { items: RecipeType[] };

  const { aemRecipeModelData: aemModalData } = useAppSelector(
    (state) => state.AemModalSlice
  );

  useEffect(() => {
    if (status === "loading") {
      hasSearchedOnce.current = true;
    }
  }, [status]);

  useEffect(() => {
    const getAllData = async () => {
      dispatch(setMessages(aemServerData?.successAndErrorMessages));
      dispatch(setMealPlanMessages(aemServerData?.successAndErrorMessages));
      dispatch(setAemData(aemServerData?.aemData));
    };
    void getAllData();
    dispatch(setClearFilters());
  }, []);

  useLayoutEffect(() => {
    if (items.length === 0) refine(decodedSlug);
  }, [refine, decodedSlug, items]);

  useRecipes();

  useEffect(() => {
    if (sortOptionLabel) {
      dispatch(setSortDefault(sortOptionLabel));
    }
  }, [dispatch, sortOptionLabel]);

  const { options, currentRefinement } = useSortBy({
    items: SHORTING_RECIPES,
  });
  const heading = options.find(
    (option) => option.value === currentRefinement
  )?.label;

  const handleClose = () => {
    dispatch(setToastMessage({ message: "", status: "" }));
  };

  if (hasSearchedOnce.current && status === "idle" && recipes.length === 0) {
    router.replace("/404");
  }
  return (
    <SideBarTemplate
      breadcrumbList={breadcrumb}
      heading={decodedSlug}
      filterData={aemSortOrder(aemFilterData)}
      imageUrl={""}
      isUlVisible={isUlVisible}
      closeUl={() => setIsUlVisible(false)}
      isSortVisible={isSortVisible}
      closeSort={() => setIsSortVisible(false)}
      type="recipes"
      pagePath="recipes"
      filters={`bannerCode: ${process.env.NEXT_PUBLIC_DEFAULT_BANNER}`}
    >
      {" "}
      <ToastMessage />
      <Text as="h1" className="text-[28px] font-bold pb-6 font-sans">{decodedSlug} </Text>
      <Box as="div">
        <Box className="flex justify-between items-center flex-col">
          {text && recipes.length > 0 && (
            <Text as="h2" className="title-tertiary pb-6 w-full">
              {text}
            </Text>
          )}
          <Box
            as="div"
            className="bg-grey100 filter-mobile lg:bg-transparent lg:hidden flex flex-col 2xs:flex-row w-full py-4 gap-2 mb-6 order-1 md:order-2 md:justify-start relative before:content-[''] before:absolute after:content-[''] after:absolute before:block after:block before:h-full after:h-full before:bg-grey100 after:bg-grey100 before:w-6 after:w-6 before:left-[-24px] after:right-[-24px]  before:top-0  after:top-0 lg:before:content-none lg:after:content-none 2md:before:w-12 2md:after:w-12 2md:before:left-[-48px] 2md:after:right-[-48px]"
          >
            <Button
              variant="outlneWhite"
              onClick={toggleFilter}
              aria-label={`${aemFilterData["filters"] ?? "Filters"}{" "}
              ${filters ? `(${filters})` : ""}`}
              className="w-full md:w-auto border bg-brandWhite border-grey350 font-light text-[14px] gap-2 h-10"
            >
              <Text
                as="span"
                className="demo-icon icon-filter w-[18px] h-[18px] text-[11px] flex items-center justify-center  text-[#1C1B1F]"
              ></Text>{" "}
              {aemFilterData["filters"] ?? "Filters"}{" "}
              {filters ? `(${filters})` : ""}
            </Button>
            <Button
              variant="outlneWhite"
              onClick={toggleSort}
              aria-label={heading}
              className="w-full md:w-auto border bg-brandWhite border-grey350 font-light text-[14px] gap-2 h-10"
            >
              <span className="demo-icon icon-swap w-[18px] h-[18px] text-[18px] flex items-center justify-center text-[#1C1B1F]"></span>
              {heading}
            </Button>
          </Box>
        </Box>

        <Box as="div">
          <RecipeGrid list_name={`Category-${decodedSlug}`} />
        </Box>
      </Box>
    </SideBarTemplate>
  );
};

export default RecipeCategorieList;
