import React, { Children } from "react";
import { useAppDispatch, useAppSelector, useEffect, useRef, useState } from "@/utils/hooks/reactUseCustomHooks";
import { Box } from "@dxp-feed/ui/Box";
import { Button } from "@dxp-feed/ui/Button";
import { setOtherStoreInfo } from "@/utils/redux/storeLocator";

interface StockIndicatorProps {
  className?: string;
  stockStatus: boolean;
  children?: React.ReactNode;
}

const StockIndicator: React.FC<StockIndicatorProps> = ({
  className,
  stockStatus,
  children,
}) => {
  const stockColor = "bg-[#F24822]";
  const statusColor = stockStatus ? "bg-[#35A131]" : stockColor;
  const storeData = localStorage.getItem("store");
  const locationName: string = storeData
    ? (JSON.parse(storeData).locationName ?? "")
    : "";
  const stockStatusText = stockStatus ? "In-stock" : "Out of Stock";

  const dispatch = useAppDispatch();

  const isDropdownOpen = useAppSelector((state => state.otherStoreInfo.isDropdownOpen))

  // Location change code
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  // Function to close dropdown when clicking outside
  const handleClickOutside = (event: MouseEvent) => {
    if (
      buttonRef.current &&
      !buttonRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Add this effect to manage focus when dropdown opens and add keyboard event listeners
  useEffect(() => {
    // Function to handle keyboard navigation for the entire dropdown
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);
  return (
    <Box
      as="div"
      className={`flex items-start space-x-2 text-body leading-[21px] text-brandBlack ${className} w-full sm:ml-0`}
    >
      <Box
        as="span"
        className={`h-4 w-4 min-w-4 rounded-full ${statusColor} relative top-[3px] left-0`}
      ></Box>
      <Box as="div" className="inline-flex flex-wrap xs:gap-2 gap-x-1">
        <Box as="strong" className="">
          {stockStatusText}
        </Box>
        <Box as="span"> at</Box>
        <Box as="span" className="icon-location-filled"></Box>

        <Box as="span" className="">
          {locationName}
        </Box>
        <Button
          variant="icon"
          className="p-0 border-none 4xs:text-sm text-xs 2lg:text-body underline font-bold cursor-pointer text-brandSecondary"
          aria-label="Change Store"
          onClick={() => dispatch(setOtherStoreInfo({isDropdownOpen: !isDropdownOpen}))}
          ref={buttonRef}
        >
          Change Store
        </Button>
      </Box>
      {children}
    </Box>
  );
};

export default StockIndicator;
