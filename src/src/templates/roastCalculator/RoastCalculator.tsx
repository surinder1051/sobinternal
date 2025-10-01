"use client";
import { SiteContainer } from "@/components/Container";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
} from "@/utils/hooks/reactUseCustomHooks";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import RoastSlider from "./_components/RoastSlider";
import Loader from "@/components/Loader";
import RoastMap from "./RoastMap";
import PageContainer from "@/components/Common/PageContainer";
import getMessage from "../recipes/common/commonRecipeFunctions/getAemMessage";
import { setMessages } from "@/utils/redux/recipes/recipeSlice";
import { setRostData } from "@/utils/redux/roast/rostCalculator";
import { setRostLayout } from "@/utils/redux/roast/roastAem/aemContentSlice";
import {
  setAemData,
  setAemMealPlanData,
  setAemMealPlanPopupData,
} from "@/utils/redux/recipes/aemContentSlice";
import { setMessages as setMealPlanMessages } from "@/utils/redux/mealPlan/mealPlanSlice";
import ToastMessage from "../common/ToastMessage";
import useRecipes from "../recipes/common/commonRecipeFunctions/getRecipes";
import { Text } from "@dxp-feed/ui";

const RoastCalculator = ({ roastData, roastLayout }: any) => {
  const dispatch = useAppDispatch();
  const {
    layout: data,
    itemOrder,
    isLoading,
  }: any = useAppSelector((state: any) => state.getRoastCalculatorLayoutSlice);

  const { isLoading: dataLoading }: any = useAppSelector(
    (state: any) => state.getRostDataSlice
  );

  useEffect(() => {
    document.title = data?.heading ?? "";
  }, [data.heading]);
  useEffect(() => {
    void dispatch(setRostData(roastData));
    void dispatch(setRostLayout(roastLayout));
    const getAllData = async () => {
      const data = await getMessage();
      dispatch(setMessages(data.successAndErrorMessages));
      dispatch(setAemData(data?.aemData));
      //MealPlan Data
      dispatch(setMealPlanMessages(data?.successAndErrorMessages));
      dispatch(setAemMealPlanData(data?.aemMealPlanData));
      dispatch(setAemMealPlanPopupData(data?.aemMealPlanPopupData));
    };
    void getAllData();
  }, [dispatch]);
  useRecipes();

  return (
    <>
      {isLoading || dataLoading ? (
        <Loader className="fixed inset-0 bg-[#fff] bg-opacity-70 z-[9999] flex items-center justify-cente" />
      ) : (
        <>
          <PageContainer layout={itemOrder} componentMap={RoastMap} />
          <SiteContainer className="mx-auto px-6 2md:px-12 max-w-[1536px] !pl-6 !pr-0 2md:!pl-12 lg:!px-12">
            <ToastMessage />
            <Box className="flex flex-col gap-6 py-10">
              <Text as="h2" className="text-3xl font-sans">
                {data?.browseroastsheading}
              </Text>
              {data?.proteinlist?.map((protein: any) => (
                <RoastSlider
                  key={protein.label}
                  heading={protein.label}
                ></RoastSlider>
              ))}
            </Box>
          </SiteContainer>
        </>
      )}
    </>
  );
};

export default RoastCalculator;
