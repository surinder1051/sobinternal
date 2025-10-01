import { Box } from "@dxp-feed/ui/Box";
import { Button } from "@dxp-feed/ui/Button";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@dxp-feed/ui/Dialog";
import { Text } from "@dxp-feed/ui/Text";

interface ServingModalProps {
  isModalOpen: boolean;
  closeModal: any;
  label: string;
}

const ServingModal = ({
  isModalOpen,
  label,
  closeModal,
}: ServingModalProps) => {
  return (
    <Dialog
      isOpen={isModalOpen}
      onClose={closeModal}
      className="max-w-[90%] md:max-w-[464px] py-4 px-6 outline-none"
    >
      <DialogHeader className="flex justify-end">
        <Button
          className="text-gray-500 font-bold text-lg"
          onClick={closeModal}
          aria-label="Close modal"
          variant="icon"
          size="none"
        >
          <span className="demo-icon icon-close text-brandBlack text-[14px]"></span>
        </Button>
      </DialogHeader>
      <DialogBody className="py-0 text-center">
        <Box as="div" className=" mb-3">
          <Text as="span" className="icon-error text-[26.67px] leading-none" />
        </Box>
        <Text as="h4" className="text-brandBlack font-bold max-w-[300px] m-auto">
          {label}
        </Text>
      </DialogBody>
      <DialogFooter className="flex flex-col justify-center ">
        <Box as="div" className="font-normal flex justify-center"></Box>
      </DialogFooter>
    </Dialog>
  );
};

export default ServingModal;
