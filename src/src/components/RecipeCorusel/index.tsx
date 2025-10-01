"use client";

import { Box } from "@dxp-feed/ui/Box";
import EmblaSlider from "@/components/EmblaSlider";
import { SiteContainer } from "@/components/Container";
import { useAppDispatch, useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { useEffect } from "react";
import getMessage from "@/templates/recipes/common/commonRecipeFunctions/getAemMessage";
import { setMessages } from "@/utils/redux/recipes/recipeSlice";
import { setAemData, setAemMealPlanData, setAemMealPlanPopupData } from "@/utils/redux/recipes/aemContentSlice";
import { setMessages as setMealPlanMessages } from "@/utils/redux/mealPlan/mealPlanSlice";
import RecipeCard from "@/templates/recipes/UI/Cards/RecipeCarouselCard";


const RecipesForYou: React.FC = ({props}:any) => {
  const { favouritesRecipes }: any = useAppSelector(
    (state) => state.favouritesRecipeSlice
  );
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
  return (
    <Box as="div" className="">
      <SiteContainer className="flex flex-col  w-full mx-auto !pl-6 !pr-0 2md:!pl-12 lgs:!px-[48px]">
        <Box className="grid gap-6">
          <EmblaSlider
            align="center"
            options={{ loop: false, align: "start", dragFree: true }}
            slidesPerView={{ base: 4, sm: 1, md: 2, lg: 2, xl: 3, xxl: 4 }}
            slidesToScroll={{ base: 1 }}
            showControls={false}
            thumbnails={false}
             className="embla_ShopSlider embla_relatedArticle embla_dragonBoatInspired"
          >
            {props?.recipeDetailsList?.map((recipe:any, index:any) => (
              <RecipeCard key={recipe.id}
                item={{ ...recipe, objectID: recipe?.id }}
              favouritesRecipes={favouritesRecipes}
            />
            ))}
          </EmblaSlider>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default RecipesForYou;
