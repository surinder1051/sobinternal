import {
  Box,
  Button,
  DropdownContent,
  DropdownMenu,
  DropdownTrigger,
  Text,
} from "@dxp-feed/ui";
import { DatePicker } from "./MealPlanDatepicker";
import React from "react";
import DeleteMealPlanRecipePopup from "./DeleteMealPlanRecipePopup";
import PrintMealPlanPopup from "./PrintMealPlanPopup";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { getPreviousSunday, isDateOutOfMealPlanRange } from "../common";

import { selectedCalendarDateAction } from "@/utils/redux/mealPlan/mealPlanSlice";
import { cleanDate } from "@/helpers/useCommonFunctions";
import CopyMealPlanPopup from "./CopyMealPlanPopup";
import { mealPlanPageData } from "@/utils/aemDefaultData";
import MealProductItemModal from "@/components/MealProductItemModal";

const MealPlanNavigaton = React.memo(() => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [isCopyModalOpen, setIsCopyModalOpen] = useState(false);
  const [userId, setUid] = useState<string | null>(null);

  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
  const mealPlanData: any = useAppSelector((state) => state.MealPlan);
  const { aemMealPlanData: aemMealPlanData } = useAppSelector(
    (state) => state.AemModalSlice
  );
  const selectedMealPlans: any = mealPlanData?.selectedMealPlans;
  const visibleDateRange: any = mealPlanData?.visibleDateRange;
  const [slideDate, setSlideDate] = useState<any>(visibleDateRange?.startDate);
  const [IsMealPlanModalOpen, setIsMealPlanModalOpen] = useState(false);

  const dispatch = useAppDispatch();
  useEffect(() => {
    setUid(Uid);
  }, [Uid]);

  useEffect(() => {
    setSlideDate(visibleDateRange?.startDate);
  }, [visibleDateRange?.startDate]);

  const handleWeeklyDateChange = (selectedDate: {
    startDate: Date | null;
    endDate: Date | null;
    startDateStr: string;
    endDateStr: string;
    timeZone: string;
  }) => {
    const baseDate: any = selectedDate?.startDateStr
      ? cleanDate(selectedDate.startDateStr)
      : getPreviousSunday(new Date());
    dispatch(selectedCalendarDateAction(baseDate));
  };

  return (
    <>
      <Box className="pt-6 pb-4">
        <Box className="flex sm:justify-between sm:items-center flex-col sm:flex-row sm:flex-wrap gap-4">
          <Box className=" [&>div]:mx-0">
            <DatePicker
              disabledDates={isDateOutOfMealPlanRange}
              defaultDate={slideDate}
              onDateChange={handleWeeklyDateChange}
              range="weekly"
              datePickerClassName="!min-w-[272px] 3xs:!min-w-[310px]"
            />
          </Box>
          <Box className="flex gap-2 ">
            <Button
              variant="outline"
              className={`gap-3 flex text-[14px] font-normal h-10 group max-w-10 2lg:max-w-full w-full 2xs:w-auto border-[1px] px-[15px] 
              ${!userId ? "text-grey900 hover:text-grey900 before:bg-transparent bg-transparent hover:bg-transparent hover:border-grey350 border-grey350" : ""}
              `}
              onClick={() => setIsPrintModalOpen(true)}
              disabled={!userId}
              id="print_meal_plan"
            >
              <Text
                as="span"
                className={`icon-printer text-[18px] w-5 h-5 2lg:w-6 2lg:h-6 flex items-center justify-center  ${!userId ? "" : "text-brandSecondary group-hover:text-brandWhite group-focus:text-brandWhite"}`}
              ></Text>
              <Text as="span" className="hidden 2lg:flex">
                {aemMealPlanData?.print ?? mealPlanPageData[0]?.print}
              </Text>
            </Button>
            <Box className="relative">
              <DropdownMenu>
                <DropdownTrigger asChild>
                  <Button
                    variant="outline"
                    id="send_meal_plan_on_email"
                    aria-label={
                      aemMealPlanData?.share ?? mealPlanPageData[0]?.share
                    }
                    className={`gap-3 flex text-[14px] font-normal h-10 max-w-10 2lg:max-w-full group w-full 2xs:w-auto border-[1px] ${!userId ? "text-grey900 hover:text-grey900 before:bg-transparent bg-transparent hover:bg-transparent hover:border-grey350 border-grey350" : ""}`}
                    disabled={!userId}
                  >
                    <Text
                      as="span"
                      className={`icon-share text-[18px] w-5 h-5 2lg:w-6 2lg:h-6 flex items-center justify-center ${!userId ? "" : "text-brandSecondary group-hover:text-brandWhite group-focus:text-brandWhite"}`}
                    ></Text>
                    <Text as="span" className="hidden 2lg:flex">
                      {aemMealPlanData?.share ?? mealPlanPageData[0]?.share}
                    </Text>
                  </Button>
                </DropdownTrigger>
                <DropdownContent className="sm:left-auto sm:right-0 top-[42px] max-w-[280px] rounded-[4px] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.30),0px_2px_6px_2px_rgba(0,0,0,0.15)] py-0 px-0 m-0 !min-w-[240px] 4xs:!min-w-[278px] 2xs:!min-w-[304px]">
                  <Text
                    as="ul"
                    className="[&>li]:cursor-pointer [&>li]:px-3 [&>li]:py-4 [&>li]:text-grey950"
                  >
                    <Text
                      as="li"
                      tabIndex={0}
                      onClick={() => {
                        setIsCopyModalOpen(true);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          setIsCopyModalOpen(true);
                        }
                      }}
                      className="hover:bg-grey300 flex text-[13px] 4xs:text-[14px] xs:text-[16px]"
                    >
                      <span className="demo-icon icon-clone w-6 h-6 text-[17px] mr-1 4xs:mr-3 flex items-center justify-center "></span>
                      {aemMealPlanData?.copyMealPlan ??
                        mealPlanPageData[0]?.copyMealPlan}
                    </Text>
                  </Text>
                </DropdownContent>
              </DropdownMenu>
            </Box>
          <Box as="div" className="relative">
          <Button
              variant="outline"
              onClick={() => setIsDeleteModalOpen(true)}
              className={`gap-3 flex text-[14px] font-normal h-10 max-w-10 2lg:max-w-full group w-full 2xs:w-auto border-[1px] 
              ${selectedMealPlans?.length === 0 ? "text-grey900 hover:text-grey900 before:bg-transparent bg-transparent hover:bg-transparent hover:border-grey350 border-grey350" : ""}
              `}
              disabled={selectedMealPlans?.length === 0}
            >
              <Text
                as="span"
                text-brandSecondary
                className={`icon-bin text-[18px] w-5 h-5 flex items-center justify-center  ${selectedMealPlans?.length === 0 ? "" : "text-brandSecondary group-hover:text-brandWhite group-focus:text-brandWhite"}`}
              >
              
              </Text>
              <Text as="span" className="hidden 2lg:flex">
                {selectedMealPlans?.length > 1
                  ? (aemMealPlanData?.deleteRecipes ??
                    mealPlanPageData[0]?.deleteRecipes)
                  : (aemMealPlanData?.deleteRecipe ??
                    mealPlanPageData[0]?.deleteRecipe)}{" "}
                {selectedMealPlans?.length > 0 &&
                  `(${selectedMealPlans.length})`}
              </Text>
            </Button>

           {selectedMealPlans?.length > 0 && <Text as="span" className="2lg:hidden absolute right-[-5px] top-[-5px] z-[1] bg-brandSecondary text-[12px] text-white w-5 h-5 flex justify-center items-center rounded-[50px]"> {selectedMealPlans?.length > 0 &&
                  `${selectedMealPlans.length}`}</Text>}
          </Box>
          <Box as="div" className="relative">
            <Button
              variant="outline"
              className={`gap-3 flex text-[14px] font-normal h-10 max-w-10 2lg:max-w-full group w-full 2xs:w-auto border-[1px] 
                ${selectedMealPlans?.length === 0 ? "text-brandBlack hover:text-brandBlack hover:bg-transparent  before:bg-transparent bg-transparent hover:border-grey350 border-grey350" : "before:bg-brandSecondary hover:border-brandSecondary focus:border-brandSecondary focus:bg-brandSecondary"}
                `}
              id="add_meal_to_shopingList"
              onClick={(event:any) => {
                event.stopPropagation();
                setIsMealPlanModalOpen(true);
              }}
              disabled={selectedMealPlans?.length === 0}
            >
              <Text
                as="span"
                className={`icon-move-list text-[20px] w-5 h-5 flex items-center justify-center   ${selectedMealPlans?.length === 0 ? "" : "text-brandSecondary group-hover:text-brandWhite group-focus:text-brandWhite"}`}
              ></Text>
              <Box as="div" className="hidden 2lg:flex">
                {aemMealPlanData?.addToShoppingList ??
                  mealPlanPageData[0]?.addToShoppingList} {" "}
                   {selectedMealPlans?.length > 0 &&
                  `(${selectedMealPlans.length})`}
              </Box>
            </Button> 
            {selectedMealPlans?.length > 0 && <Text as="span" className={`2lg:hidden absolute right-[-5px] top-[-5px] z-[1] bg-brandSecondary ${selectedMealPlans?.length > 99 ? "text-[10px]" : "text-[12px]"} text-white w-5 h-5 flex justify-center items-center rounded-[50px]`}> {selectedMealPlans?.length > 0 &&
                  `${selectedMealPlans.length}`}</Text>}
            </Box>
            {IsMealPlanModalOpen && <MealProductItemModal
                modalHeading={"Add the following ingredients to your shopping list"
                }
                isOpen={IsMealPlanModalOpen}
                onClose={() => setIsMealPlanModalOpen(false)}
                buttonText={`Done`}
                selectedMealPlans={Array.from(
                  new Map(selectedMealPlans.map((item:any) => [item.recipe_id, item])).values()
                )}

              />}

            {/* <Select
              options={options}
              defaultLabel={"Week View"}
              className="[&_button]:px-4 [&_span:nth-child(2)]:right-3 relative w-[163px] [&>button]:rounded-[50px] rounded-[200px] [&>button]:pr-[15px] bg-brandWhite [&>button>span]:text-brandBlack [&>button>span]:leading-normal hidden md:flex [&>button]:py-[0px] [&_.icon-down-arrow]:text-[9px] [&_.icon-down-arrow]:w-6 [&_.icon-down-arrow]:h-6 [&_.icon-down-arrow]:flex [&_.icon-down-arrow]:items-center [&_.icon-down-arrow]:justify-center [&_.icon-up-arrow]:text-[9px] [&_.icon-up-arrow]:w-6 [&_.icon-up-arrow]:h-6 [&_.icon-up-arrow]:flex [&_.icon-up-arrow]:items-center [&_.icon-up-arrow]:justify-center"
            /> */}
          </Box>
        </Box>
      </Box>
      <DeleteMealPlanRecipePopup
        isDeleteModalOpen={isDeleteModalOpen}
        closeDeleteModal={() => setIsDeleteModalOpen(false)}
      />

      <PrintMealPlanPopup
        isPrintModalOpen={isPrintModalOpen}
        closePrintModal={() => setIsPrintModalOpen(false)}
      />

      <CopyMealPlanPopup
        isCopyModalOpen={isCopyModalOpen}
        closeCopyModal={() => setIsCopyModalOpen(false)}
      />
    </>
  );
});

export default MealPlanNavigaton;
