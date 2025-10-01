/* eslint-disable prettier/prettier */
"use client";
import React from "react";
import { Text } from "@dxp-feed/ui/Text";
import { Button } from "@dxp-feed/ui/Button";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@dxp-feed/ui/Dialog";
import { useState, useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { Box } from "@dxp-feed/ui/Box";
import {
  formatUTCDate,
} from "@/helpers/useCommonFunctions";
import { useAppDispatch } from "@/utils/hooks/reactUseCustomHooks";
import { deleteMealPlanAction } from "@/utils/redux/mealPlan/mealPlanSlice/actions";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import { useGigyaToken } from "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken";
import { mealPlanDefautMessage, mealPlanPageData, mealPlanPopupData } from "@/utils/aemDefaultData";
import { decodeHtml } from "@/templates/recipes/common/commonRecipeFunctions";
import { setSelectedMealPlansAction } from "@/utils/redux/mealPlan/mealPlanSlice";
import { mapToMealCategories } from "../commonFunctions/mealPlanUtils";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";

interface DeleteMealPlanRecipePopupProps {
  isDeleteModalOpen: boolean;
  closeDeleteModal: () => void;
}
const DeleteMealPlanRecipePopup: React.FC<DeleteMealPlanRecipePopupProps> = ({
  isDeleteModalOpen,
  closeDeleteModal,
}) => {
  const gigyaToken = useGigyaAccountInfo();
  const isOnline = useNetwork();
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const {  resetLoginParams } = useGigyaToken();
  const { messages: MESSAGE } = useAppSelector(
    (state) => state?.mealPlanMessageSlice
  );
  const {
    aemMealPlanPopupData: aemMealPlanPopupData,
    aemMealPlanData: aemMealPlanData,
  } = useAppSelector((state) => state?.AemModalSlice);

  const rawMealCategories: any =
      aemMealPlanData?.mealCategories ??
      mealPlanPageData[0]?.mealCategories ??
      [];
    const mealCategories = mapToMealCategories(rawMealCategories);

  const selectedMealPlans: any = useAppSelector((state) => state?.MealPlan?.selectedMealPlans);
 /**
 * Deletes selected meal plans.
 * - Clears selected meal plans and closes the delete confirmation modal.
 */
  const deleteMealPlans = async () => {
    if (!isOnline) {
      dispatch(
        setToastMessage({
          message: `${MESSAGE?.ERROR_MESSAGE?.OFFLINE_ERROR ?? mealPlanDefautMessage[0]?.offlineError}`,
          status: "error",
          color:"error",
          messageOf: "meal"
        })
      );
      return;
    }
    setLoading(true);
    try {
      const { idToken: token } = await gigyaToken();
      if (!token) {
        resetLoginParams();
        console.log("No Gigya token available.");
        return;
      }
      const mealPlanIds = selectedMealPlans?.map((meal: any) => meal?.id);
      const result: any = await dispatch(deleteMealPlanAction({meal_plan_ids : mealPlanIds, token }));
      
      if (result?.payload?.status == 401) {
        resetLoginParams();
        return;
      }

      if (result?.payload?.status == 200) {
        dispatch(
          setToastMessage({
            message: `${MESSAGE?.MEAL_PLAN_REMOVED ?? mealPlanDefautMessage[0]?.mealPlanRemoved}`,
            status: "success",
            messageOf: "meal"
          })
        );
      } else {
        dispatch(
          setToastMessage({
            message: `${MESSAGE?.ERROR_MESSAGE?.MEAL_PLAN_NOT_REMOVED ?? mealPlanDefautMessage[0]?.mealPlanNotRemoved}`,
            status: "error",
          color:"error",
            messageOf: "meal"
          })
        );
      }
    } catch (error) {
      console.log("Error deleting meal plans:", error);
  
      dispatch(
        setToastMessage({
          message: `${MESSAGE?.ERROR_MESSAGE?.SERVER_ERROR ?? mealPlanDefautMessage[0]?.serverError}`,
          status: "error",
          messageOf: "meal",
          color:"error"
        })
      );
    } finally {
      // Ensuring cleanup actions always run
      setLoading(false);
      closeModals() // Close the modal & clear selected Recipes
    }
  };

  /**
 * Close Delete Meal Plan Modal & Reset State.
 */
  const closeModals = ()=>{
    dispatch(setSelectedMealPlansAction([]));
    closeDeleteModal();
  }

  return (
    <Dialog
      isOpen={isDeleteModalOpen}
      onClose={closeModals}
      className="max-w-[92%] xs:max-w-[432px] py-4 gap-4 flex flex-col "
      closeOnOverlayClick={false}
    >
      <DialogHeader>
      {selectedMealPlans && selectedMealPlans.length > 1 ? (
         <Text as="p" className="font-bold max-w-[266px]">
          {aemMealPlanPopupData?.pluralMessage ??
            mealPlanPopupData[0]?.pluralMessage}
       </Text>
      ):(
        <Text as="p" className="font-bold max-w-[266px]">
         {aemMealPlanPopupData?.singularMessage ??
            mealPlanPopupData[0]?.singularMessage}
      </Text>
      )}
       
        <Button
          className="text-grey950 font-bold text-[12px] rounded-none"
          onClick={closeModals}
          aria-label={ aemMealPlanPopupData?.closeModalAriaLabel ??
            mealPlanPopupData[0]?.closeModalAriaLabel
          }
          variant="icon"
          size="none"
        >
          <Text
            as="span"
            className="demo-icon icon-close text-black text-[14px] w-6 h-6 flex items-center justify-center"
          ></Text>
        </Button>
      </DialogHeader>
      <DialogBody className="p-0 flex gap-4 flex-col max-h-[325px] custom-scroll w-[calc(100%-(-15px))]">
        {selectedMealPlans && selectedMealPlans.length > 0 ? (
          selectedMealPlans.map((mealPlan:any, index:any) => { 
            const mealType = mealCategories?.find(
              (category) => category?.id === mealPlan?.meal_type_id
            );
            return(
            <Box
              key={"delete-" + index}
              className="border-[1px] border-solid border-grey350 rounded-[4px] p-2 flex flex-col gap-2"
            >
              <Text as="h3" className="font-semibold text-[20px]">
                {decodeHtml(mealPlan?.title || "")}
              </Text>

              <Text as="ul" className="flex gap-2 3xs:gap-[18px] flex-col 3xs:flex-row">
                <Text as="li" className="flex items-center text-[14px] gap-2">
                  <Text
                    as="span"
                    className="demo-icon icon-clock w-[16px] h-[16px] text-[15px] flex items-center justify-center "
                  ></Text>
                  {mealType?.name || "N/A"}
                </Text>
                <Text as="li" className="flex items-center text-[14px] gap-2">
                  <Text
                    as="span"
                    className="demo-icon icon-month-calendar w-[16px] h-[16px] text-[15px] flex items-center justify-center "
                  ></Text>
                  {mealPlan?.schedule_date
                    ? formatUTCDate(mealPlan?.schedule_date)
                    : ""}
                </Text>
              </Text>
            </Box>
          )})
        ) : (
          <Text>{MESSAGE?.ERROR_MESSAGE?.DATA_NOT_FOUND ?? mealPlanDefautMessage[0]?.dataNotFound}</Text> // Optional: Show a fallback message when no meal plans exist
        )}
      </DialogBody>
      <DialogFooter>
        <Box as="div" className="flex w-full justify-end gap-2">
          <Button
            variant="primary"
            className="border-0 bg-transparent text-[#003D2A] underline decoration-solid [&:hover]:border-0 [&:hover]:bg-transparent text-[14px] font-bold h-10 w-[75px]"
            onClick={closeModals}
            aria-label={ aemMealPlanPopupData?.closeModalAriaLabel ??
              mealPlanPopupData[0]?.closeModalAriaLabel
            }
          >
             {aemMealPlanPopupData?.cancelButton ??
            mealPlanPopupData[0]?.cancelButton}

          </Button>
          <Box as="div" className="flex">
            <Button
              variant="primary"
              className="text-[14px] font-normal px-[22px] w-[133px]"
              onClick={deleteMealPlans}
              disabled={loading}
            >
              {aemMealPlanPopupData?.yesSureButton ??
            mealPlanPopupData[0]?.yesSureButton}
            </Button>
          </Box>
        </Box>
      </DialogFooter>
    </Dialog>
  );
};

export default DeleteMealPlanRecipePopup;