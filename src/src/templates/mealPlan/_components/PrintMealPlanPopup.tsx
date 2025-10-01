"use client";
import React, { useState } from "react";
import { Text } from "@dxp-feed/ui/Text";
import { Button } from "@dxp-feed/ui/Button";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@dxp-feed/ui/Dialog";
import { Box } from "@dxp-feed/ui/Box";
import { DatePicker } from "./MealPlanDatepicker";
import {
  useAppDispatch,
  useAppSelector,
  useCallback,
  useEffect,
  useRef,
} from "@/utils/hooks/reactUseCustomHooks";
import MealPrint from "./MealPrint";
import { printMealPlan } from "@/helpers/dataLayer";
import { cleanDate } from "@/helpers/useCommonFunctions";
import {
  getMealsWithinRange,
  groupMealsByDateAndType,
} from "../commonFunctions/mealPlanUtils";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import { useGigyaToken } from "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken";
import {
  mealPlanDefautMessage,
  mealPlanPopupData,
} from "@/utils/aemDefaultData";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import { useReactToPrint } from "react-to-print";
import { isDateOutOfMealPlanRange } from "../common";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";

interface PriintMealPlanPopupProps {
  isPrintModalOpen: boolean;
  closePrintModal: () => void;
}

/**
 * PrintMealPlanPopup Component
 * - Displays a modal for printing a meal plan
 */
const PrintMealPlanPopup: React.FC<PriintMealPlanPopupProps> = ({
  isPrintModalOpen,
  closePrintModal,
}) => {
  const gigyaToken = useGigyaAccountInfo();
  const [startDate, setStartDate] = useState<any>("");
  const [endDate, setEndDate] = useState<any>("");
  const isOnline = useNetwork();
  const dispatch = useAppDispatch();
  const { resetLoginParams } = useGigyaToken();
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
  const mealPlan: any = useAppSelector((state) => state.MealPlan);
  const { messages: MESSAGE } = useAppSelector(
    (state) => state.mealPlanMessageSlice
  );
  const { aemMealPlanPopupData: aemMealPlanPopupData } = useAppSelector(
    (state) => state.AemModalSlice
  );
  const [mealPlanData, setMealPlanData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [pendingPrint, setPendingPrint] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);
  /**
   * Fetches meal plan data for the selected date range.
   */
  const fetchData = useCallback(async () => {
    if (!isOnline) {
      setError(
        `${MESSAGE?.ERROR_MESSAGE?.OFFLINE_ERROR ?? mealPlanDefautMessage[0]?.offlineError}`
      );
      return;
    }
    setLoading(true);
    setError("");
    const { idToken: token } = await gigyaToken();
    if (!token) {
      resetLoginParams();
      return;
    }
    if (!Uid || !startDate || !endDate) return;
    try {
      const data = getMealsWithinRange(
        mealPlan?.mealplanRecipeList,
        startDate,
        endDate
      );
      const response =
        data?.length > 0 ? await groupMealsByDateAndType(data) : [];
      if (!response || response?.length == 0) {
        setError(
          `${MESSAGE?.ERROR_MESSAGE?.DATA_NOT_FOUND ?? mealPlanDefautMessage[0]?.dataNotFound}`
        );
        return null;
      }
      setMealPlanData(response || []);
      return response;
    } catch (err) {
      console.error("Error fetching meal plan data:", err);
      dispatch(
        setToastMessage({
          message: `${MESSAGE?.ERROR_MESSAGE?.SERVER_ERROR ?? mealPlanDefautMessage[0]?.serverError}`,
          status: "error",
          messageOf: "meal",
          color: "error",
        })
      );
      return null;
    } finally {
      setLoading(false); // Ensure loading is false after fetch completes
    }
  }, [Uid, startDate, endDate, dispatch]); // Dependencies for useCallback
  /**
   * Triggered when the user clicks the Print button.
   * First fetches the specified date's meal plan data.
   * If data is fetched successfully, set a flag to trigger print after DOM updates.
   */
  const onPrintClick = async () => {
    if (startDate && endDate) {
      const response = await fetchData();
      if (response) {
        setPendingPrint(true); // defer printing until DOM is updated
      } else {
        console.warn("Print aborted due to fetch error or empty data");
      }
    }
  };
  useEffect(() => {
    if (pendingPrint) {
      handlePrint();
      setPendingPrint(false);
    }
  }, [pendingPrint, mealPlanData]);

  /**
   * Handles printing the meal plan data for the selected date range.
   */
  const handlePrint = useReactToPrint({
    contentRef: printRef,
    onAfterPrint: () => {
      printMealPlan({
        event: "cta_click",
        click_text: "Print",
        click_url: window.location.href,
        page_title: document.title,
        page_heading: "Meal Plan",
      });
      // closeModal();
    },
  });

  /**
   * Handles date selection from the date picker.
   */
  const handleDateChange = (selectedDate: {
    startDate: Date | null;
    endDate: Date | null;
    startDateStr: string;
    endDateStr: string;
    timeZone: string;
  }) => {
    setError("");
    setStartDate(cleanDate(selectedDate?.startDateStr));
    if (selectedDate?.endDateStr) {
      setEndDate(cleanDate(selectedDate?.endDateStr));
    } else {
      setEndDate(cleanDate(selectedDate?.startDateStr));
    }
  };
  /**
   * Closes the print modal and resets the date range.
   */
  const closeModal = () => {
    setLoading(false);
    setError("");
    setStartDate("");
    setEndDate("");
    closePrintModal();
  };
  return (
    <>
      <Dialog
        isOpen={isPrintModalOpen} // ✅ Use correct state variable
        onClose={closeModal}
        positionClass="items-end md:items-center print-meal-plan"
        className="max-w-full md:max-w-[432px] rounded-none md:rounded-lg  py-4 gap-4 flex flex-col"
        closeOnOverlayClick={false}
      >
        <DialogHeader>
          <Text as="p" className="font-bold max-w-[182px]">
            {aemMealPlanPopupData?.printMealPlanHeading ??
              mealPlanPopupData[0]?.printMealPlanHeading}
          </Text>
          <Button
            className="text-grey950 font-bold text-[12px] rounded-none"
            onClick={closeModal}
            aria-label={
              aemMealPlanPopupData?.closeModalAriaLabel ??
              mealPlanPopupData[0]?.closeModalAriaLabel
            }
            variant="icon"
            size="none"
          >
            <Text
              as="span"
              className="demo-icon icon-close text-brandBlack text-[14px]"
            ></Text>
          </Button>
        </DialogHeader>
        <DialogBody className="p-0 flex gap-4 flex-col">
          <Box className="flex flex-col gap-1 [&>div]:max-w-full">
            <Text as="p" className="text-[14px]">
              {aemMealPlanPopupData?.dateRange ??
                mealPlanPopupData[0]?.dateRange}
            </Text>
            <DatePicker
              disabledDates={isDateOutOfMealPlanRange}
              range={true}
              onDateChange={handleDateChange}
              className="relative md:absolute print-meal-plan-calender"
              datePickerClassName="!min-w-[272px] 3xs:!min-w-[310px]"
            />
          </Box>

          {error && (
            <Text className="text-red-500 text-[12px] mt-[-10px] text-red300">
              {error}
            </Text>
          )}
        </DialogBody>
        <DialogFooter>
          <Box
            as="div"
            className="flex flex-col md:flex-row w-full justify-end gap-2"
          >
            <Box as="div" className="flex md:order-2">
              <Button
                variant="primary"
                className="text-[14px] font-normal px-[22px] w-full md:w-[86px]"
                onClick={onPrintClick}
                disabled={!startDate || !endDate || loading || error.length > 0}
              >
                {loading
                  ? (aemMealPlanPopupData?.loadingButton ??
                    mealPlanPopupData[0]?.loadingButton)
                  : (aemMealPlanPopupData?.printButton ??
                    mealPlanPopupData[0]?.printButton)}
              </Button>
            </Box>
            <Button
              variant="primary"
              className="h-10 w-full md:w-[63px] border-0 bg-transparent text-brandSecondary hover:underline decoration-solid [&:hover]:border-0 [&:hover]:bg-transparent text-[14px] font-bold"
              onClick={closeModal}
              aria-label={
                aemMealPlanPopupData?.closeModalAriaLabel ??
                mealPlanPopupData[0]?.closeModalAriaLabel
              }
            >
              {aemMealPlanPopupData?.cancelButton ??
                mealPlanPopupData[0]?.cancelButton}
            </Button>
          </Box>
        </DialogFooter>
      </Dialog>

      <div ref={printRef} className="print-recipe">
        <MealPrint mealPlanData={mealPlanData} />
      </div>
    </>
  );
};

export default PrintMealPlanPopup;
