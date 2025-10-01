import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useRef,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import React from "react";
import { Box, Separator, Text } from "@dxp-feed/ui";
import MealPlanAddRecipePopup from "./MealPlanAddRecipePopup";
import MealPlanRecipeFolderListPopup from "./MealPlanRecipeFolderListPopup";
import MealPlanRecipeListsPopup from "./MealPlanRecipeListsPopup";
import useCreateList from "@/templates/recipes/common/commonRecipeFunctions/useCreateList";
import { mealPlanDefautMessage, mealPlanPageData } from "@/utils/aemDefaultData";
import { mapToMealCategories } from "../commonFunctions/mealPlanUtils";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import { formatUTCDate } from "@/helpers/useCommonFunctions";
import { getShortMonthDate } from "../common";
interface AddMealListingProps {
  schedule_date: string;
  isVisible: boolean;
  onClose: () => void;
}

const AddMealListing: React.FC<AddMealListingProps> = ({
  schedule_date,
  isVisible,
  onClose,
}) => {
  const addMealPlanProps = useCreateList({});
  const [selectedMealId, setSelectedMealId] = useState<number | string | null>(
    null
  );

  const [scheduleDate, setScheduleDate] = useState<any>(null);
  const { aemMealPlanData: aemMealPlanData } = useAppSelector(
    (state) => state.AemModalSlice
  );

  const isOnline = useNetwork();
  const dispatch = useAppDispatch();

  const { messages: MESSAGE } = useAppSelector(
    (state) => state.mealPlanMessageSlice
  );
  const rawMealCategories: any =
    aemMealPlanData?.mealCategories ??
    mealPlanPageData[0]?.mealCategories ??
    [];
  const mealCategories = mapToMealCategories(rawMealCategories);

  const [step, setStep] = useState<
    "addRecipe" | "folderList" | "recipeList" | null
  >(null);

  const popupRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);
  useEffect(() => {
    if (step !== null) {
      onClose();
    }
    if (!isVisible) return;
    if (initializedRef.current) return;
    initializedRef.current = true;

    setScheduleDate(null);

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node;
      const targetText = target.textContent?.trim();
      const result =
        target instanceof HTMLElement &&
        target?.classList.contains("icon-plus");

      if (targetText == "Add Meal" || result) {
        const targetParent =
          target?.parentElement?.parentElement?.parentElement?.parentElement;
        const dateCircleEl = targetParent?.querySelector(
          '[data-testid="date-circle"]'
        );
        if (dateCircleEl) {
          const spans = dateCircleEl.querySelectorAll("span");
          const targetSpan = Array.from(spans || []).find(
            (span) =>
              span.classList.contains("flex") &&
              span.classList.contains("2lg:hidden")
          );
          const spanDate: any = targetSpan?.innerHTML;
          const formatteddate = formatUTCDate(schedule_date, false);
          const smallFormatted = getShortMonthDate(schedule_date);
          if (
            spanDate.trim() == formatteddate.trim() ||
            spanDate.trim() == smallFormatted.trim()
          ) {
            return;
          }
        }
      }

      if (popupRef.current && !popupRef.current.contains(target)) {
        if (step === null) {
          // Prevent other clickable elements outside the modal from responding
          event.preventDefault();
          // event.stopImmediatePropagation();
          onClose();
        }
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && step === null) {
        onClose();
      }
    };

    const timeoutId: NodeJS.Timeout = setTimeout(() => {
      document.addEventListener("click", handleClickOutside, {
        capture: true,
      });
      document.addEventListener("touchend", handleClickOutside, {
        capture: true,
        passive: true,
      });
      document.addEventListener("keydown", handleEscape);
    }, 100);

    return () => {
      initializedRef.current = false;
      clearTimeout(timeoutId);
      document.removeEventListener("click", handleClickOutside, {
        capture: true,
      });
      document.removeEventListener("touchend", handleClickOutside, {
        capture: true,
      });
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isVisible, step]);

  const startStepper = (meal_type_id?: number | string | null) => {
    setStep("addRecipe");
    if (meal_type_id) {
      setSelectedMealId(meal_type_id);
    }
  };
  const goToNextStep = (nextStep: "folderList" | "recipeList") => {
    if (!isOnline) {
      dispatch(
        setToastMessage({
          message: `${MESSAGE?.ERROR_MESSAGE?.OFFLINE_ERROR ?? mealPlanDefautMessage[0]?.offlineError}`,
          status: "error",
          messageOf: "meal",
          color: "error",
        })
      );
    } else {
      setStep(nextStep);
    }
  };
  const goToPreviousStep = () => {
    if (step === "recipeList") setStep("folderList");
    else if (step === "folderList") setStep("addRecipe");
    else setStep(null);
  };

  const closeStepper = () => {
    onClose(); //Meal Category Close
    setStep(null);
  };

  const changeMealTypeId = (meal_type_id: any) => {
    setSelectedMealId(meal_type_id);
  };

  const changeScheduleDate = (schedule_date: any) => {
    setScheduleDate(schedule_date);
  };

  // Handle backdrop click - only when step is null
  const handleBackdropClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (e.target === e.currentTarget && step === null) {
      onClose();
    }
  };

  return (
    <>
      <Box
        className={`absolute inset-0 flex items-end justify-center transition-opacity duration-500 px-[14px] pb-[64px] rounded-[12px] ${
          isVisible
            ? "bg-gradient-to-b from-[rgba(0,0,0,0)] to-[rgba(0,0,0,0.9)]"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={handleBackdropClick}
        onTouchEnd={handleBackdropClick}
      >
        <Box
          id="add-meal-list"
          data-testid="add-meal-list"
          className={`bg-white rounded-[4px] text-center mx-auto shadow-lg transition-transform duration-500 ease-out w-[164px] 2lg:w-full
        absolute top-[60px] right-[15px] 2lg:static
         ${isVisible ? "translate-y-0" : "translate-y-full"}`}
          ref={popupRef}
          onClick={(e: any) => e.stopPropagation()}
          onTouchEnd={(e: any) => e.stopPropagation()}
        >
          {/* Meal Categories List */}
          <Text as="ul" className="[&_li]:p-2">
            {mealCategories?.map((meal, index) => (
              <React.Fragment key={meal?.id}>
                <Text
                  as="li"
                  tabIndex={isVisible ? 0 : undefined}
                  className="flex gap-2 items-center text-brandSecondary cursor-pointer"
                  onClick={() => startStepper(meal?.id)}
                  onTouchEnd={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    startStepper(meal?.id);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      startStepper(meal?.id);
                    }
                  }}
                >
                  <Text
                    as="span"
                    className="icon-plus text-[12px] w-[18px] h-[18px] flex items-center justify-center"
                  ></Text>
                  <Text as="span" className="text-[14px] font-bold underline">
                    {meal?.name}
                  </Text>
                </Text>

                {index !== mealCategories?.length - 1 && (
                  <Separator
                    orientation="horizontal"
                    color="grey100"
                    className="bg-grey350"
                  />
                )}
              </React.Fragment>
            ))}
          </Text>
        </Box>
      </Box>

      {/* Stepper Modals */}
      {step === "addRecipe" && (
        <MealPlanAddRecipePopup
          {...addMealPlanProps}
          isModalOpen={true}
          closeModal={closeStepper}
          openFolderListModal={() => goToNextStep("folderList")}
          mealTypeID={selectedMealId}
          schedule_date={schedule_date}
          mealCategoryClose={onClose}
          changeMealTypeId={changeMealTypeId}
          changeScheduleDate={changeScheduleDate}
        />
      )}

      {step === "folderList" && (
        <MealPlanRecipeFolderListPopup
          isFolderListModalOpen
          closeFolderListModal={closeStepper}
          openListModal={() => goToNextStep("recipeList")}
          goBack={goToPreviousStep}
          mealCategoryClose={onClose}
        />
      )}

      {step === "recipeList" && (
        <MealPlanRecipeListsPopup
          isListModalOpen
          closeListModal={closeStepper}
          goBack={goToPreviousStep}
          mealTypeID={selectedMealId}
          schedule_date={scheduleDate ?? schedule_date}
          mealCategoryClose={onClose}
        />
      )}
    </>
  );
};

export default AddMealListing;
