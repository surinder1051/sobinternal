"use client";

import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { useEffect, useState } from "react";

import { Button, Select } from "@dxp-feed/ui";
import { SiteContainer } from "@/components/Container";
import useMediaQuery from "@/utils/hooks/useMediaQuery";
import {
  PageButton,
  PaginationCustom,
} from "@/templates/readyForYou/_component/PaginationCustom";
import { useAppDispatch } from "@/utils/hooks/reactUseCustomHooks";
import { ALGOLIA_INDEXES } from "@/services/algolia/config";
import { searchBySingleIndex } from "@/services/algolia";
import { RecipeCard } from "@/templates/recipes/_components/RecipeCard";
import getMessage from "@/templates/recipes/common/commonRecipeFunctions/getAemMessage";
import { setMessages } from "@/utils/redux/recipes/recipeSlice";
import {
  setAemData,
  setAemMealPlanData,
  setAemMealPlanPopupData,
} from "@/utils/redux/recipes/aemContentSlice";
import { setMessages as setMealPlanMessages } from "@/utils/redux/mealPlan/mealPlanSlice";
import { DEFAULT_RECIPE_FILTER } from "@/utils/constant";
import CollectionHeading from "./heading";
import Loader from "@/components/Loader";
import useRecipes from "@/templates/recipes/common/commonRecipeFunctions/getRecipes";
import ToastMessage from "@/templates/common/ToastMessage";
import AEMBreadcrumb from "@/components/AEMBreadcrumb";

interface ArticleListingProps {
  text?: string;
  searchQuery: string;
  isSearchPage?: boolean;
  description?: string;
  collectionData?: any;
  layoutData?: any;
  breadcrumbData?: any;
}

const paginationOptions = [
  { optionname: "10 / Page", optionval: "10" },
  { optionname: "12 / Page", optionval: "12" },
  { optionname: "15 / Page", optionval: "15" },
  { optionname: "20 / Page", optionval: "20" },
  { optionname: "50 / Page", optionval: "50" },
  { optionname: "100 / Page", optionval: "100" },
];

const CollectionDetail = ({
  searchQuery,
  collectionData,
  layoutData,
  breadcrumbData,
}: ArticleListingProps) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [recipesList, setRecipesList] = useState([]);
  const [loading, setLoading] = useState(true);

  const collection = collectionData.find((item: any) =>
    item.canonicalUrl.includes(searchQuery)
  );
  const relatedObjectIds = collection?.relatedRecipes ?? [];

  const indexName = ALGOLIA_INDEXES.RECIPES.PRIMARY_INDEX ?? "";

  const getRecipesByObjectIDs = async (objectIDs: string[]) => {
    try {
      setLoading(true);
      const filterString = objectIDs.map((id) => `objectID:${id}`).join(" OR ");
      const { hits } = await searchBySingleIndex({
        indexName,
        searchParams: {
          filters: filterString + ` AND ${DEFAULT_RECIPE_FILTER}`,
        },
      });
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      setLoading(false);
      return hits;
    } catch (error) {
      setLoading(false);
      console.error("Error fetching recipes:", error);
      return [];
    }
  };

  useEffect(() => {
    const getdata = async () => {
      const data = await getRecipesByObjectIDs([...relatedObjectIds]);
      setRecipesList(data ?? []);
    };
    getdata();
  }, [searchQuery]);

  const paginatedItems = recipesList.slice(
    currentPage * itemsPerPage,
    currentPage * itemsPerPage + itemsPerPage
  );

  const totalPages = Math.ceil(recipesList.length / itemsPerPage);

  const changePage = (newPage: number) => {
    if (newPage >= 0 && newPage < totalPages) {
      setCurrentPage(newPage);
    }
  };

  const changeItemsPerPage = (value: string) => {
    setItemsPerPage(Number(value));
    setCurrentPage(0);
  };

  const dispatch = useAppDispatch();

  useEffect(() => {
    const getAllData = async () => {
      const data = await getMessage();
      dispatch(setMessages(data.successAndErrorMessages));
      dispatch(setAemData(data.aemData));
      //MealPlan Data
      dispatch(setMealPlanMessages(data?.successAndErrorMessages));
      dispatch(setAemMealPlanData(data?.aemMealPlanData));
      dispatch(setAemMealPlanPopupData(data?.aemMealPlanPopupData));
    };
    void getAllData();
  }, []);

  useRecipes();

  const mainContainer = layoutData?.[":items"]?.["column-2"]?.[":items"];
  const breadcrumb = [
    { text: "Home", href: "/" },
    { text: "Recipe Collections", href: "/collections" },
    { text: collection?.title, href: null, required: true },
  ];
  if (loading) {
    return <Loader />;
  }
  return (
    <SiteContainer className="w-full mt-0 mb-6 lg:mb-12 lg:mt-6">
      <ToastMessage />
      <AEMBreadcrumb breadcrumb={breadcrumb} data={breadcrumbData} />
      <Box as="div" className="lg:flex-row flex flex-col lg:gap-[24px]">
        <Box as="div" className="flex lg:gap-[24px]">
          <Box as="div" className="articleMain">
            <CollectionHeading
              slug={searchQuery}
              data={mainContainer}
              description={collection?.description}
            />
            <Box className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {paginatedItems.map((recipe: any) => (
                <RecipeCard
                  key={recipe?.objectID ?? recipe?.id}
                  item={recipe}
                />
              ))}
            </Box>

            {recipesList.length > 0 && (
              <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 justify-center items-center w-full mt-6">
                <div className="flex items-center gap-[24px]">
                  <PageButton
                    aria-label="Previous"
                    disabled={currentPage === 0}
                    onClick={() => changePage(currentPage - 1)}
                    label={
                      "icon-prev-arrow text-[12px] text-brandSecondary group-hover:text-brandWhite"
                    }
                  />
                  <PaginationCustom
                    pageNum={totalPages}
                    onPageChange={changePage}
                    currentPage={currentPage + 1}
                  />
                  <PageButton
                    aria-label="Next"
                    disabled={currentPage + 1 === totalPages}
                    onClick={() => changePage(currentPage + 1)}
                    label="icon-next-arrow text-[12px] text-brandSecondary group-hover:text-brandWhite"
                  />
                </div>
                <Select
                  aria-label={`Selected ${itemsPerPage} items per page`}
                  options={paginationOptions}
                  defaultValue={`${itemsPerPage}`}
                  onChange={changeItemsPerPage}
                  className="tab relative [&_button]:rounded-[4px] [&_button]:text-brandBlack [&_span:last-child]:right-[14px] [&_button]:py-[4.5px] [&_button]:pl-[8px] [&_button]:pr-[36px] [&_li]:py-[4.5px] [&_li]:text-[14px]"
                />
              </div>
            )}
          </Box>
        </Box>
      </Box>
    </SiteContainer>
  );
};

export default CollectionDetail;
