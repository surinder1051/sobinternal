import React, { useState } from "react";
import {
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Button,
  Text,
} from "@dxp-feed/ui";

const SwitchStore: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleContinue = () => {
    console.log("User chose to continue with store switch");
    handleClose();
  };

  return (
    <Dialog
      isOpen={isOpen}
      onClose={handleClose}
      className="px-0 py-4 max-w-[432px]"
      positionClass="px-4 2xs:px-6"
    >
      <DialogHeader className="items-start pb-4 px-4 2xs:px-6 border-0">
        <Text
          as="h2"
          className="text-body 2xs:text-base font-bold text-brandBlack pr-4 max-w-[300px]"
        >
          Notice
        </Text>
        <Button
          className="text-grey950 font-bold text-lg rounded-none min-w-6 justify-end"
          onClick={handleClose}
          aria-label="Close modal"
          variant="icon"
          size="none"
        >
          <Text
            as="span"
            className="icon-close text-grey950 text-[14px] w-[24px] h-[24px]"
          ></Text>
        </Button>
      </DialogHeader>
      <DialogBody className="py-0 px-4 2xs:px-6">
        <Text as="p" className="text-[13px] 2xs:text-body text-brandBlack">
          Switching your store may affect the inventory of the products found in
          your shopping list(s). Would you like to continue?
        </Text>
      </DialogBody>
      <DialogFooter className="border-0 pt-4 px-4 2xs:px-6">
        <Button
          className="text-[13px] 2xs:!text-body text-brandSecondary font-bold underline mr-[10px] 2xs:mr-5 rounded-none"
          onClick={handleClose}
          aria-label="Click here to keep my current store"
          variant="icon"
          size="none"
        >
          Keep my current store
        </Button>
        <Button
          onClick={handleContinue}
          className="w-auto h-[34px] 2xs:h-[40px] text-[13px] 2xs:!text-body text-brandWhite font-normal !px-[10px] 2xs:!px-[23px] !rounded-[100px] flex-auto sm:flex-none"
          aria-label="Click here for continue"
        >
          Continue
        </Button>
      </DialogFooter>
    </Dialog>
  );
};

export default SwitchStore;
