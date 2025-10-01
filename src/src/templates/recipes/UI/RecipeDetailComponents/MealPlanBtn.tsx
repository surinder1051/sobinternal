import { recipeDetailData } from "@/utils/aemDefaultData";
import { Tag, Text } from "@dxp-feed/ui";

const MealPlanBtn = ({ aemModalData }: { aemModalData: any }) => {
  return (
    <Tag
      variant="success"
      className="bg-brandSecondary flex gap-1 md:gap-3 xl:gap-2 2xl:gap-3 font-[14px] [&>:last-of-type>span]:text-[18px] flex-col md:flex-row rounded-[12px] md:rounded-[200px] w-full md:w-auto  py-2 group px-2 3xs:px-4 justify-center h-full"
    >
      <Text
        as="span"
        className={`text-[24px] h-[24px] w-[24px] flex justify-center items-center text-brandWhite demo-icon icon-add-calender`}
      ></Text>
      <Text
        as="span"
        className="!m-0 text-[14px] xl:text-[13px] 2xl:text-[14px]"
      >
        {aemModalData?.addToMealPlan ?? recipeDetailData[0]?.addToMealPlan}
      </Text>
    </Tag>
  );
};
export default MealPlanBtn;
