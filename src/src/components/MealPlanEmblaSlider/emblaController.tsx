import { Button } from "@dxp-feed/ui/Button";
import React from "react";


// PrevButton Component
export const PrevButton: React.FC<React.ComponentPropsWithoutRef<"button">> = ({
  children,
  ...restProps
}) => (
  <Button
    variant="icon" 
    className="embla__button embla__button--prev border rounded-full border-brandSecondary [&:before]:hidden"
    type="button"
    {...restProps}
  >
    <span className="text-brandSecondary icon-prev-arrow !text-sm"></span>
    {children}
  </Button>
);

// NextButton Component
export const NextButton: React.FC<React.ComponentPropsWithoutRef<"button">> = ({
  children,
  ...restProps
}) => (
  <Button
    variant="icon"  
    className="embla__button embla__button--next border rounded-full border-brandSecondary [&:before]:hidden"
    type="button"
    {...restProps}
  >
    <span className="text-brandSecondary icon-next-arrow !text-sm"></span>
    {children}
  </Button>
);