"use client";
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
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import {
  fetchMealPlanDataFun,
  getMealsWithinRange,
  groupMealsByDateAndType,
} from "../commonFunctions/mealPlanUtils";
import { setToastMessage } from "@/utils/redux/recipes/toastMessageSlice";
import { cleanDate } from "@/helpers/useCommonFunctions";
import { useGigyaToken } from "@/templates/recipes/common/commonRecipeFunctions/getGigyaToken";
import { mealPlanCopyTemplate } from "./mealPlanCopyTemplate";
import { mealPlanPlainTextTemplate } from "./mealPlanPlainTextTemplate";
import { shareMealPlan } from "@/helpers/dataLayer";
import { mealPlanDefautMessage, mealPlanPageData, mealPlanPopupData } from "@/utils/aemDefaultData";
import useNetwork from "@/templates/recipes/common/commonRecipeFunctions/useNetwork";
import { isDateOutOfMealPlanRange } from "../common";
import { useGigyaAccountInfo } from "@/helpers/gigyaCentralSsoHook";

interface CopyMealPlanPopupProps {
  isCopyModalOpen: boolean;
  closeCopyModal: () => void;
}

/**
 * CopyMealPlanPopup Component
 * - Displays a modal for copying a meal plan.
 */
const CopyMealPlanPopup: React.FC<CopyMealPlanPopupProps> = ({
  isCopyModalOpen,
  closeCopyModal,
}) => {
  const gigyaToken = useGigyaAccountInfo();
  const [pendingCopy, setPendingCopy] = useState(false);
  const [startDate, setStartDate] = useState<any>("");
  const [endDate, setEndDate] = useState<any>("");
  const isOnline = useNetwork();
  const dispatch = useAppDispatch();
  const { resetLoginParams } = useGigyaToken();
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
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
  const mealPlan: any = useAppSelector((state) => state.MealPlan);
  const [mealPlanData, setMealPlanData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [copyLoading, setCopyLoading] = useState(false);
  const [error, setError] = useState("");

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
        setError(`${MESSAGE?.ERROR_MESSAGE?.DATA_NOT_FOUND ?? mealPlanDefautMessage[0]?.dataNotFound}`);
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

  const onCopyClick = async () => {
    if (startDate && endDate) {
      const response = await fetchData();
      if (response) {
        setPendingCopy(true);
      } else {
        console.warn("Copy aborted due to fetch error or empty data");
      }
    }
  };
  const handleCopy = async () => {
    try {
      setCopyLoading(true);
      const copyContent = mealPlanCopyTemplate(mealPlanData, rawMealCategories);
      const plainContent = mealPlanPlainTextTemplate(
        mealPlanData,
        rawMealCategories
      );

      if (navigator.clipboard && window.ClipboardItem) {
        // Modern approach (supported in Chrome, Edge, but NOT Safari)
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/html": new Blob([copyContent], { type: "text/html" }),
            "text/plain": new Blob([plainContent], { type: "text/plain" }),
          }),
        ]);
      } else {
        // Safari fallback: Use textarea + execCommand
        const textarea = document.createElement("textarea");
        textarea.value = plainContent;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      shareMealPlan({
        event: "cta_click",
        click_text: "Copy Button",
        click_url: window.location.href,
        page_title: document.title,
        page_heading: "Meal Plan",
      });

      dispatch(
        setToastMessage({
          message: `${MESSAGE?.MEAL_PLAN_COPIED ?? mealPlanDefautMessage[0]?.mealPlanCopied}`,
          status: "success",
          messageOf: "meal",
        })
      );
    } catch (error) {
      console.error("Error copying data:", error);

      dispatch(
        setToastMessage({
          message: `${MESSAGE?.ERROR_MESSAGE?.MEAL_PLAN_COPY_FAILED ?? mealPlanDefautMessage[0]?.mealPlanCopyFailed}`,
          status: "error",
          messageOf: "meal",
          color: "error",
        })
      );
    } finally {
      // Reset states & Close Share Modal
      setCopyLoading(false);
      setStartDate("");
      setEndDate("");
      closeCopyModal();
    }
  };
  /**
   * Triggers the copy operation once the latest mealPlanData is available.
   * Ensures the copy content reflects the most up-to-date state.
   */
  useEffect(() => {
    if (pendingCopy) {
      handleCopy();
      setPendingCopy(false);
    }
  }, [pendingCopy, mealPlanData]);

  /**
   * Handles generating and copying meal plan content.
   */

  const closeModal = () => {
    setError("");
    setCopyLoading(false);
    setStartDate("");
    setEndDate("");
    closeCopyModal();
  };

  return (
    <Dialog
      isOpen={isCopyModalOpen} // Use correct state variable
      onClose={closeModal}
      positionClass="items-end md:items-center print-meal-plan"
      className="max-w-full md:max-w-[432px] rounded-none md:rounded-lg  py-4 gap-4 flex flex-col"
      closeOnOverlayClick={false}
    >
      <DialogHeader>
        <Text as="h2" className="font-bold max-w-[182px]">
          {aemMealPlanPopupData?.copyMealPlanHeading ??
            mealPlanPopupData[0]?.copyMealPlanHeading}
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
            className="demo-icon icon-close text-black text-[14px]"
          ></Text>
        </Button>
      </DialogHeader>
      <DialogBody className="p-0 flex gap-4 flex-col">
        <Box className="flex flex-col gap-1 [&>div]:max-w-full">
          <label htmlFor="email" className="text-[14px]">
            {aemMealPlanPopupData?.dateRange ?? mealPlanPopupData[0]?.dateRange}
          </label>
          <DatePicker
            disabledDates={isDateOutOfMealPlanRange}
            range={true}
            onDateChange={handleDateChange}
            className="relative md:absolute"
            datePickerClassName="!min-w-[272px] 3xs:!min-w-[310px]"
          />
        </Box>
        {error && (
          <Text className="text-[12px] mt-[-10px] text-red300">{error}</Text>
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
              className="text-[14px] font-normal px-[22px] w-full md:w-auto"
              disabled={
                !startDate ||
                !endDate ||
                loading ||
                copyLoading ||
                error.length > 0
              }
              onClick={onCopyClick}
            >
              {loading
                ? (aemMealPlanPopupData?.loadingButton ??
                  mealPlanPopupData[0]?.loadingButton)
                : copyLoading
                  ? (aemMealPlanPopupData?.copyingButton ??
                    mealPlanPopupData[0]?.copyingButton)
                  : (aemMealPlanPopupData?.copyButton ??
                    mealPlanPopupData[0]?.copyButton)}
            </Button>
          </Box>
          <Button
            variant="primary"
            className="h-10 border-0 bg-transparent text-[#003D2A] hover:underline decoration-solid [&:hover]:border-0 [&:hover]:bg-transparent text-[14px] font-bold"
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
  );
};

export default CopyMealPlanPopup;
