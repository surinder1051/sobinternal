"use client";
import { Dialog, DialogHeader, DialogBody } from "@dxp-feed/ui/Dialog";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { useState } from "react";
import Link from "@/components/Link";
import { Button } from "@dxp-feed/ui";

const ScenceOffersPopup = () => {
  const [isOpen, setIsOpen] = useState(true);

  const openDialog = () => setIsOpen(true);
  const closeDialog = () => {
    setIsOpen(false);
    document.body.style.touchAction = "";
  };
  return (
    <Dialog
      isOpen={isOpen}
      onClose={closeDialog}
      className="xs:max-w-[464px] max-w-full xs:w-full w-[90%] outline-none mx-6"
      closeOnOverlayClick={false}
    >
      <DialogHeader className="justify-end">
        <Button
          className="text-brandBlack text-2xl hover:text-gray-800 !bg-brandWhite !before:hidden !border-0 !hover:border-0 !focus:border-0 !hover:bg-brandWhite !focus:bg-brandWhite focus:text-brandBlack"
          onClick={closeDialog}
          aria-label={"Close Button"}
        >
          <Text as="span" className="icon-close flex w-4 text-base" />
        </Button>
      </DialogHeader>
      <DialogBody className="pb-0">
        <Box className="w-full flex justify-center">
          <Text
            as="span"
            className="icon-cart text-[30px] p-[13px] rounded-full bg-brandBlack text-brandWhite flex"
          ></Text>
        </Box>
        <h2 className="text-base font-sans text-center font-bold pt-3">
          20 offers have been loaded
        </h2>
        <Box className="flex justify-center gap-4 py-3">
          <Button
            className="buttonDirection max-w-[210px] text-[14px] !px-6 flex gap-3 justify-center items-center  !border-[1px]  !border-[#003D2A] focus:!text-[#003D2A]"
            type="submit"
            aria-label="View All Loaded Offers"
          >
            View All Loaded Offers
          </Button>
        </Box>
        <Text as="p" className="text-body text-center">
          <Link
            href="#"
            className="text-[14px] font-semibold text-[#003D2A] pb-6 underline"
          >
            Continue Shopping
          </Link>
        </Text>
      </DialogBody>
    </Dialog>
  );
};

export default ScenceOffersPopup;
