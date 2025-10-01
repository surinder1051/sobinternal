import { useLogin } from "@/helpers/useCommonFunctions";
import { useAppSelector, useEffect } from "@/utils/hooks/reactUseCustomHooks";
import { mealPlanPopupData } from "@/utils/aemDefaultData";
import { Box } from "@dxp-feed/ui/Box";
import { Button } from "@dxp-feed/ui/Button";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@dxp-feed/ui/Dialog";
import { Text } from "@dxp-feed/ui/Text";
import useScrollBlocker from "@/templates/recipes/common/commonRecipeFunctions/useScrollBlocker";
import { RenderHTML } from "@/helpers/ServerFuncytions";

interface LoginModalProps {
  isModalOpen: boolean;
  closeModal: () => void;
  label: string;
}

const MealPlanLoginPopup = ({
  isModalOpen,
  label,
  closeModal,
}: LoginModalProps) => {
  const { loadLogin } = useLogin();
  const { aemMealPlanPopupData: aemMealPlanPopupData } = useAppSelector(
    (state) => state.AemModalSlice
  );
  const { bodyRef } = useScrollBlocker();

  useEffect(() => {
    bodyRef?.current?.ownerDocument?.body?.classList.add("overflow-background");
    return () => {
      bodyRef?.current?.ownerDocument?.body?.classList.remove(
        "overflow-background"
      );
    };
  }, []);

  const closeModels = async () => {
    bodyRef?.current?.ownerDocument?.body?.classList.remove(
      "overflow-background"
    );

    if (bodyRef?.current?.ownerDocument?.body) {
      const body = bodyRef.current.ownerDocument.body;
      body.classList.remove("overflow-background");
      body.style.touchAction = "";
    }

    closeModal();
  };
  return (
    <Dialog
      isOpen={isModalOpen}
      onClose={closeModels}
      closeOnOverlayClick={false}
      className="max-w-[90%] xs:max-w-[432px] md:max-w-[357px] lg:max-w-[464px] xs:min-w-[432px] md:min-w-[357px] lg:min-w-[464px] py-4 px-6 outline-none"
    >
      <Box as="div" ref={bodyRef}></Box>
      <DialogHeader className="flex justify-between">
        <Text as="h2" className="font-bold">
          {aemMealPlanPopupData?.saveYourMealPlanHeading ??
            mealPlanPopupData[0]?.saveYourMealPlanHeading}
        </Text>
        <Button
          className="text-grey950 font-bold text-lg"
          onClick={closeModels}
          aria-label={
            aemMealPlanPopupData?.closeModalAriaLabel ??
            mealPlanPopupData[0]?.closeModalAriaLabel
          }
          variant="icon"
          size="none"
        >
          <span className="demo-icon icon-close text-black text-[14px]"></span>
        </Button>
      </DialogHeader>
      <DialogBody className="">
        <Box
          as="div"
          className="text-[14px] [&>ul>li]:list-disc [&>ul>li]:marker:text-sm [&>ul]:pl-4"
        >
          {RenderHTML(
            aemMealPlanPopupData?.saveYourMealPlanDescription?.html ??
              mealPlanPopupData[0]?.saveYourMealPlanDescription?.html
          )}
        </Box>
      </DialogBody>
      <DialogFooter className="flex flex-col justify-center ">
        <Box as="div" className="font-normal flex justify-end">
          <Button
            variant="primary"
            className="h-[40px] text-[14px] font-normal"
            onClick={() => {
              bodyRef?.current?.ownerDocument?.body?.classList.remove(
                "overflow-background"
              );
              loadLogin("login");
            }}
          >
            {aemMealPlanPopupData?.loginRegisterButton ??
              mealPlanPopupData[0]?.loginRegisterButton}
          </Button>
        </Box>
      </DialogFooter>
    </Dialog>
  );
};

export default MealPlanLoginPopup;
