"use client";
import React, { useEffect, useState } from "react";
import { Text } from "@dxp-feed/ui/Text";
import {
  Button,
  Dialog,
  DialogBody,
  DialogHeader,
} from "@dxp-feed/ui";
import ImageWrapper from "@/components/ImageWrapper";

interface BigImagePopupProps {
  isOpen: boolean;
  onClose: () => void;
  Image: string;
  imagealt:string;
  imageSize?: {
    width: number;
    height: number;
  };
}

const BigImagePopup: React.FC<BigImagePopupProps> = ({
  isOpen,
  onClose,
  Image,
  imageSize,
  imagealt
}) => {
  // Default width and height if not provided
  const [actualSize, setActualSize] = useState({
    width: 960,
    height: 400,
  });

  useEffect(() => {
    if (imageSize) {
      setActualSize(imageSize);
    }
  }, [imageSize]);

  return (
    <Dialog
      isOpen={isOpen}
      onClose={onClose}
      className={`p-0 w-[${actualSize.width}px] max-w-[90vw] mx-auto`}
    >
      <DialogHeader className="border-grey250 p-4 gap-4 justify-end">
        <Button
          className="text-gray-500 font-bold text-lg rounded-none"
          onClick={onClose}
          aria-label="Close modal"
          variant="icon"
          size="none"
        >
          <Text
            as="span"
            className="demo-icon icon-close text-brandBlack text-[14px]"
          />
        </Button>
      </DialogHeader>
      <DialogBody className="px-6 py-4 max-h-[90vh] overflow-auto">
        <ImageWrapper
          src={Image}
          width={actualSize.width}
          height={actualSize.height}
          className="mx-auto"
          alt={imagealt}
        />
      </DialogBody>
    </Dialog>
  );
};

export default BigImagePopup;
