"use client";
import { Box } from "@dxp-feed/ui/Box";
import EmblaSlider from "@/components/EmblaSlider";
import RecipeCard from "@/templates/recipes/UI/Cards/RecipeCarouselCard";
import { useEffect } from "react";
import getMessage from "@/templates/recipes/common/commonRecipeFunctions/getAemMessage";
import { setMessages } from "@/utils/redux/recipes/recipeSlice";
import {
  setAemData,
  setAemMealPlanData,
  setAemMealPlanPopupData,
} from "@/utils/redux/recipes/aemContentSlice";
import { setMessages as setMealPlanMessages } from "@/utils/redux/mealPlan/mealPlanSlice";
import {
  useAppDispatch,
  useAppSelector,
} from "@/utils/hooks/reactUseCustomHooks";
import { SiteContainer } from "@/components/Container";
import ToastMessage from "./ToastMessage";
import useRecipes from "../recipes/common/commonRecipeFunctions/getRecipes";
import { usePathname } from "next/navigation";
import "@/styles/emblaShopSlider.css";
import "@/styles/emblaArticleSlider.css";

const ReceipeInspiration = ({ props }: any) => {
  const recipeLength = props?.recipeDetailsList?.length;
  const { favourite } = useAppSelector((state) => state.RecipeToList);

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
  const pathname = usePathname();
  return (
    <>
      <Box
        as="div"
        className={`pb-2 lgs:pb-12 ${pathname === "/summer/summer-inspiration" ? "bg-grey150" : ""}`}
      >
        <ToastMessage />
        <SiteContainer className="flex flex-col  w-full mx-auto !pl-6  2md:!pl-12 lgs:!px-[48px] max-w-[1546px]">
          <Box className="grid gap-6">
            <EmblaSlider
              align="center"
              options={{ loop: false, align: "start", dragFree: true }}
              slidesPerView={{ base: 1, sm: 1, md: 2, lg: 2, xl: 3, xxl: 4 }}
              slidesToScroll={{ base: 1, sm: 1, md: 2, lg: 2, xl: 3, xxl: 4 }}
              showControls={true}
              thumbnails={false}
              className={`${recipeLength <= 3 ? "xl:[&>div>div>div]:justify-center [&>div>div>div]:flex" : ""}   embla_ShopSlider embla_relatedArticle embla_recipeSlider [&>div>div>div>div>div]:h-full overflow-hidden `}
            >
              {props?.recipeDetailsList?.map((recipe: any, index: any) => (
                <RecipeCard
                  key={recipe.id}
                  item={{
                    ...recipe,
                    objectID: recipe?.id,
                    featuredImage: recipe?.image,
                  }}
                  favouritesRecipes={favourite?.recipes}
                  list_name={"Featured Recipes"}
                />
              ))}
            </EmblaSlider>
          </Box>
        </SiteContainer>
      </Box>
    </>
  );
};

export default ReceipeInspiration;
