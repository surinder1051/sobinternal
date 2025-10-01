import ImageWrapper from "@/components/ImageWrapper";
import { Box, Checkbox, Text } from "@dxp-feed/ui";
import React from "react";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { formatUTCDate } from "@/helpers/useCommonFunctions";
import { getMealCategoryName } from "../commonFunctions/mealPlanUtils";
import { decodeHtml } from "@/templates/recipes/common/commonRecipeFunctions";
import { mealPlanDefautMessage, mealPlanPageData, mealPlanPopupData } from "@/utils/aemDefaultData";
interface MealPrintProps {
  mealPlanData: any;
}
/**
 * MealPrint Component
 * - Displays the meal plan data in a printable format.
 */
const MealPrint: React.FC<MealPrintProps> = ({ mealPlanData }) => {
  const { messages: MESSAGE } = useAppSelector(
    (state) => state.mealPlanMessageSlice
  );

  const {
    aemMealPlanData: aemMealPlanData,
    aemMealPlanPopupData: aemMealPlanPopupData,
  } = useAppSelector((state) => state.AemModalSlice);
  const rawMealCategories: any =
    aemMealPlanData?.mealCategories ??
    mealPlanPageData[0]?.mealCategories ??
    [];

  return (
    <Box as="div" className="max-w-[595px] p-6">
      <ImageWrapper
        src={
          aemMealPlanPopupData?.logoBlack?._publishUrl ??
          mealPlanPopupData[0]?.logoBlack
        }
        width={120}
        height={40}
        alt="Sobeys Black Logo"
        className="my-5"
        priority
      />
      {mealPlanData && Object.keys(mealPlanData).length > 0 ? (
        Object.entries(mealPlanData).map(([date, mealTypes]: [string, any]) => (
          <Box key={"meal-" + date}>
            <Text
              as="h3"
              className="text-[14px] font-bold py-2 border-b-[1px] border-solid border-grey350"
            >
              {date ? formatUTCDate(date) : ""}
            </Text>
            {Object.entries(mealTypes).map(
              ([mealTypeId, meals]: [string, any]) => (
                <Box key={"mealType-" + mealTypeId}>
                  <Text
                    as="span"
                    className="text-[14px] font-bold min-w-[100px] max-w-[100px] text-neutral800"
                  >
                    {getMealCategoryName(Number(mealTypeId), rawMealCategories)}
                  </Text>
                  <Text as="ul">
                    {meals?.map((meal: any) => (
                      <Text key={meal?.id} as="li" className="flex gap-2 py-2">
                        <Checkbox
                          id={`checkbox-${meal?.id}`}
                          className="min-w-[18px] min-h-[18px]"
                        />
                        <Text as="p" className="text-[14px]">
                          {decodeHtml(meal?.title || "")}
                        </Text>
                      </Text>
                    ))}
                  </Text>
                </Box>
              )
            )}
          </Box>
        ))
      ) : (
        <Text>
          {" "}
          {MESSAGE?.ERROR_MESSAGE?.DATA_NOT_FOUND ??
            mealPlanDefautMessage[0]?.dataNotFound}
        </Text>
      )}
    </Box>
  );
};

export default MealPrint;
