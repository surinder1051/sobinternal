"use server";
import {
  fetchAemContent,
  fetchAemData,
  fetchAemMessages,
} from "@/services/aem";
import { AEM_DATA_PATH, AEM_LAYOUT_PATH, PAGE_SECTION } from "@/utils/constant";
const getMessage = async () => {
  try {
    const fetchData = async () => {
      const results = await Promise.allSettled([
        fetchAemData(
          AEM_DATA_PATH.RECIPE_POPUP_MODEL_LIST_PATH,
          PAGE_SECTION.RECIPE_POPUP_MODEL_SECTION
        ),
        fetchAemMessages(),
        fetchAemData(
          AEM_DATA_PATH.RECIPE_DETAILS_PATH,
          PAGE_SECTION.RECIPE_DETAILS_SECTION
        ),
        fetchAemData(
          AEM_DATA_PATH.AEM_MEAL_PLAN_PAGE_PATH,
          PAGE_SECTION.MEAL_PLAN_PAGE_SECTION
        ),
        fetchAemData(
          AEM_DATA_PATH.AEM_MEAL_PLAN_POPUP_PATH,
          PAGE_SECTION.MEAL_PLAN_POPUP_SECTION
        ),
      ]);

      const [
        aemDataResult,
        successAndErrorMessagesResult,
        aemDetailResult,
        aemMealPlanData,
        aemMealPlanPopupData,
      ] = results;
      return {
        aemData:
          aemDataResult.status === "fulfilled" ? aemDataResult.value : null,
        successAndErrorMessages:
          successAndErrorMessagesResult.status === "fulfilled"
            ? successAndErrorMessagesResult.value
            : null,
        aemDetail:
          aemDetailResult.status === "fulfilled" ? aemDetailResult.value : null,
        aemMealPlanData:
          aemMealPlanData.status === "fulfilled" ? aemMealPlanData.value : null,
        aemMealPlanPopupData:
          aemMealPlanPopupData.status === "fulfilled"
            ? aemMealPlanPopupData.value
            : null,
      };
    };
    const {
      aemData,
      successAndErrorMessages,
      aemDetail,
      aemMealPlanData,
      aemMealPlanPopupData,
    } = await fetchData();
    return {
      aemData,
      successAndErrorMessages,
      aemDetail,
      aemMealPlanData,
      aemMealPlanPopupData,
    };
  } catch (error) {
    console.error("Failed to fetch AEM data:", error);
    return { aemData: null, successAndErrorMessages: null, aemDetail: null };
  }
};

export const aemHomeRecipes = async () => {
  const recipes = await fetchAemData(
    AEM_DATA_PATH.AEM_HOME_PAGE_PATH,
    PAGE_SECTION.RECIPE_FOR_YOU
  );
  return recipes;
};
export const aemRecipes = async () => {
  const recipes = await fetchAemData(
    AEM_LAYOUT_PATH.RECIPE_AEM_DATA,
    PAGE_SECTION.RECIPE_AEM_DATA
  );
  return recipes;
};

export const aemProduct = async () => {
  const disclaimerData = await fetchAemContent(AEM_LAYOUT_PATH.PRODUCT_LISTING);

  return disclaimerData;
};

export default getMessage;
