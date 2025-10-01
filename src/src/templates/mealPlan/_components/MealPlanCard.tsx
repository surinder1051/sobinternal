"use client";
import { Box, Button, Text, Tooltip } from "@dxp-feed/ui";
import React from "react";
import MealPlanDate from "./MealPlanDate";
import AddMealListing from "./AddMealListing";
import MealPlanRecipeCard from "./MealPlanRecipeCard";
import { useAppSelector, useState } from "@/utils/hooks/reactUseCustomHooks";
import MealPlanLoginPopup from "./MealPlanLoginPopup";
import MealPlanCardSkeleton from "./MealPlanCardSkeleton";
import { useDroppable } from "@dnd-kit/core";
import { rectSortingStrategy, SortableContext } from "@dnd-kit/sortable";
import { mealPlanPageData, mealPlanPopupData } from "@/utils/aemDefaultData";
import useMediaQuery from "@/utils/hooks/useMediaQuery";
import { MEALS_LIMIT } from "@/utils/constant";
interface MealPlanCardProps {
  isActive: boolean;
  day: string;
  date: number;
  schedule_date: string;
  mealData: any;
  recipeCardLoading: boolean;
  activeId: any;
  activeItem: any;
  id: any;
  toggleDropdown?: any;
  childIdx: any;
  parentIdx?: any;
  uniqueId?: any;
}

const MealPlanCard: React.FC<MealPlanCardProps> = ({
  isActive,
  day,
  date,
  schedule_date,
  mealData,
  recipeCardLoading,
  activeId,
  id,
  toggleDropdown,
  childIdx,
  parentIdx,
  uniqueId,
}) => {
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const [visibleCardIndex, setVisibleCardIndex] = useState<any>(false);
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
  const { aemMealPlanData: aemMealPlanData } = useAppSelector(
    (state) => state.AemModalSlice
  );
  const { messages: MESSAGE } = useAppSelector(
    (state) => state.mealPlanMessageSlice
  );
  const windowWidth = useMediaQuery();
  const isMobileTablet = windowWidth !== null && windowWidth <= 1199;

  const isMobile = windowWidth !== null && windowWidth <= 479;
  const isTablet =
    windowWidth !== null && windowWidth >= 480 && windowWidth <= 1199;

  const handleCloseModal = () => {
    setVisibleCardIndex(false);
  };

  const handleOpenModal = () => {
    if (Uid) {
      setVisibleCardIndex(true); // Use the parent's function
    } else {
      setShowLoginPopup(true);
    }
  };
  const { setNodeRef } = useDroppable({ id });

  return (
    <SortableContext
      id={id}
      items={mealData?.map((item: any) => item?.id)}
      strategy={rectSortingStrategy}
    >
      <Box
        ref={setNodeRef}
        className={`relative p-4 overflow-hidden 2lg:p-0 2lg:pt-2 border-[1px] border-grey350 border-solid rounded-[12px] flex flex-col gap-6 cursor-pointer ${mealData.length > 0 ? "2lg:h-[474px] min-h-[270px]" : "h-[474px] max-h-[270px] 2lg:max-h-[unset]"}`}
      >
        <MealPlanDate
          isActive={isActive}
          day={day}
          date={date}
          schedule_date={schedule_date}
        />
        {/* <Box className="relative h-full min-h-[362px] max-h-[362px]"> */}
        <Box className="2lg:relative h-full min-h-[361x] max-h-[361px]">
          {recipeCardLoading ? (
            <Box as="div" className="px-2">
              <MealPlanCardSkeleton />
            </Box>
          ) : Array.isArray(mealData) && mealData.length > 0 ? (
            <Text as="ul" className="[&>li]:mt-2 [&>li:first-child]:mt-0">
              <Text
                as="li"
                className={`flex flex-col gap-2 my-2 py-[1px] px-2 rounded-[8px] max-h-[362px] ${
                  activeId && isMobileTablet
                    ? ""
                    : "flex flex-col overflow-hidden custom-scroll custom-scroll-meal box-border appearance-none transition-colors duration-[350ms] ease-in-out"
                }
                  ${visibleCardIndex ? "max-h-[362px]" : "max-h-[362px] 2lg:max-h-[289px]"}
                `}
              >
                {mealData &&
                  mealData.length > 0 &&
                  mealData.map((item: any, index: number) => {
                    return (
                      <MealPlanRecipeCard
                        item={item}
                        key={index}
                        activeId={activeId}
                      />
                    );
                  })}
              </Text>
            </Text>
          ) : (
            <Text as="p" className="text-[12px] text-center px-1">
              {aemMealPlanData?.noMealsAdded ??
                mealPlanPageData[0]?.noMealsAdded}
            </Text>
          )}
          <Box
            className={`absolute right-4 top-4 2lg:[right:unset] 2lg:[top:unset] 2lg:bottom-[36px] 2lg:left-1/2 2lg:translate-x-[-50%] 2lg:translate-y-1/2 flex items-center justify-end 2lg:justify-center w-full 2lg:bg-brandWhite ${
              visibleCardIndex ? "z-[99] 2lg:bg-transparent " : ""
            }`}
          >
            {Array.isArray(mealData) && mealData.length >= MEALS_LIMIT ? (
              <Tooltip
                content={
                  MESSAGE?.ERROR_MESSAGE?.MEAL_EXCEED_TITLE ??
                  mealPlanPopupData[0]?.limitExceededTitle
                }
                direction={isMobile ? "left" : isTablet ? "bottom" : "top"}
                arrow
                className="tab text-[12px] min-w-fit w-max max-w-[200px]"
                aria-label={
                  MESSAGE?.ERROR_MESSAGE?.MEAL_EXCEED_TITLE ??
                  mealPlanPopupData[0]?.limitExceededTitle
                }
              >
                <Button
                  variant="primary"
                  className={`hover:text-brandBlack gap-1 flex text-[14px] font-normal px-[18px] py-[7px] max-w-10 xs:max-w-full ${
                    Array.isArray(mealData) && mealData.length >= 10
                      ? "before:content-none"
                      : "bg-brandPrimary border-brandPrimary hover:border-brandPrimary focus:border-brandPrimary hover:bg-brandPrimary focus:bg-brandPrimary hover:text-brandPrimary focus:text-brandPrimary"
                  } `}
                  onClick={() => {
                    if (isMobileTablet) {
                      toggleDropdown(parentIdx, childIdx);
                    }
                    handleOpenModal();
                  }}
                  disabled={
                    Array.isArray(mealData) && mealData.length >= MEALS_LIMIT
                  }
                >
                  <Text
                    as="span"
                    className="icon-plus text-[12px] w-6 h-6 flex items-center justify-center"
                  ></Text>
                  <Text as="span" className="hidden xs:flex">
                    {aemMealPlanData?.addMeal ?? mealPlanPageData[0]?.addMeal}
                  </Text>
                </Button>
              </Tooltip>
            ) : (
              <Button
                variant="primary"
                className={`gap-1 flex text-[14px] font-normal px-[18px] py-[7px] max-w-10 xs:max-w-full 2lg:my-4`}
                id={`Add_meal_plan_button_${uniqueId}`}
                onClick={() => {
                  if (isMobileTablet) {
                    toggleDropdown(parentIdx, childIdx);
                  }
                  handleOpenModal();
                }}
                disabled={
                  Array.isArray(mealData) && mealData.length >= MEALS_LIMIT
                }
              >
                <Text
                  as="span"
                  className="icon-plus text-[12px] w-6 h-6 flex items-center justify-center"
                ></Text>
                <Text as="span" className="hidden xs:flex">
                  {aemMealPlanData?.addMeal ?? mealPlanPageData[0]?.addMeal}
                </Text>
              </Button>
            )}

            {/* <MealPlanButton
              openModal={handleOpenModal}
              disabled={visibleCardIndex}
              aemAddMeal={
                aemMealPlanData?.addMeal ?? mealPlanPageData[0]?.addMeal
              }
            /> */}
          </Box>
        </Box>

        {/* Meal Plan Listing */}
        <AddMealListing
          schedule_date={schedule_date}
          isVisible={visibleCardIndex}
          onClose={handleCloseModal}
        />
        {/* Meal Plan Login Popup */}
        {showLoginPopup && (
          <MealPlanLoginPopup
            isModalOpen={showLoginPopup}
            label={
              aemMealPlanData?.logInToAddMealsLabel ??
              mealPlanPageData[0]?.logInToAddMealsLabel
            }
            closeModal={() => setShowLoginPopup(false)}
          />
        )}
        {Array.isArray(mealData) && mealData.length > 0 ? (
          <Text
            as="div"
            //  className={visibleCardIndex? "": ""}
            className="hidden 2lg:flex absolute w-full h-[59px] bottom-[72px] z-[-1] opacity-25 bg-gradient-to-b from-transparent to-black"
          ></Text>
        ) : (
          ""
        )}
      </Box>
    </SortableContext>
  );
};

export default MealPlanCard;
