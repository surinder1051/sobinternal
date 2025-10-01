import { useLogin } from "@/helpers/useCommonFunctions";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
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
import { RenderHTML } from "@/helpers/ServerFuncytions";

interface LoginModalProps {
  isModalOpen: boolean;
  closeModal: () => void;
  label: string;
}

const PersonalNoteLoginModal = ({
  isModalOpen,
  label,
  closeModal,
}: LoginModalProps) => {
  const { loadLogin } = useLogin();

  const { aemMealPlanPopupData: aemMealPlanPopupData } = useAppSelector(
    (state) => state.AemModalSlice
  );

  return (
    <Dialog
      isOpen={isModalOpen}
      onClose={closeModal}
      className="max-w-[90%] xs:max-w-[432px] md:max-w-[357px] lg:max-w-[464px] xs:min-w-[432px] md:min-w-[357px] lg:min-w-[464px] py-4 px-6 outline-none"
    >
      <DialogHeader className="flex justify-between">
        <Text as="h2" className="font-bold">
          {aemMealPlanPopupData?.personalNoteHeading ??
            mealPlanPopupData[0]?.personalNoteHeading}
        </Text>
        <Button
          className="text-grey950 font-bold text-lg"
          onClick={closeModal}
          aria-label={aemMealPlanPopupData?.closeModalAriaLabel ??
            mealPlanPopupData[0]?.closeModalAriaLabel
          }
          variant="icon"
          size="none"
        >
          <span className="demo-icon icon-close text-black text-[14px]"></span>
        </Button>
      </DialogHeader>
      <DialogBody className="">

        <Box as="div"
          className="text-[14px] [&>ul>li]:list-disc [&>ul>li]:marker:text-sm [&>ul]:pl-4"
        >
          {(RenderHTML(aemMealPlanPopupData?.personalNoteDescription?.html ??
            mealPlanPopupData[0]?.personalNoteDescription?.html))}
        </Box>
      </DialogBody>
      <DialogFooter className="flex flex-col justify-center ">
        <Box as="div" className="font-normal flex justify-end">
          <Button
            variant="primary"
            className="h-[40px] text-[14px] font-normal"
            onClick={() => loadLogin("login")}
          >
            {aemMealPlanPopupData?.loginRegisterButton ??
              mealPlanPopupData[0]?.loginRegisterButton}
          </Button>
        </Box>
      </DialogFooter>
    </Dialog>
  );
};

export default PersonalNoteLoginModal;
