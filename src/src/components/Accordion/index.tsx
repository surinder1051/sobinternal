"use client";
import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useMemo,
} from "react";

// Accordion Context Type
export type AccordionContextType = {
  openItems: string[];
  toggleItem: (id: string) => void;
  multiplePanelOpen: boolean;
};

// Accordion Context
export const AccordionContext = createContext<AccordionContextType | undefined>(
  undefined
);

// Accordion Props
export type AccordionProps = {
  children: ReactNode;
  className?: string;
  defaultActiveKey?: string | string[];
  multiplePanelOpen?: boolean;
};

// Accordion Component
export const Accordion: React.FC<AccordionProps> = ({
  children,
  className,
  defaultActiveKey = [],
  multiplePanelOpen = false,
}) => {
  const [openItems, setOpenItems] = useState<string[]>(
    Array.isArray(defaultActiveKey) ? defaultActiveKey : [defaultActiveKey]
  );

  const toggleItem = (id: string) => {
    if (openItems.includes(id)) {
      setOpenItems((prev) => prev.filter((item) => item !== id));
      return;
    }

    if (multiplePanelOpen) {
      setOpenItems((prev) => [...prev, id]);
    } else {
      setOpenItems([id]);
    }
  };

  const value = useMemo(
    () => ({
      openItems,
      toggleItem,
      multiplePanelOpen,
    }),
    [openItems, toggleItem, multiplePanelOpen]
  );

  return (
    <AccordionContext.Provider value={value}>
      <div role="region" className={className}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
};

// AccordionItem Props
export type AccordionItemProps = {
  id: string;
  children: ReactNode;
  className?: string;
};

// AccordionItem Component
export const AccordionItem: React.FC<AccordionItemProps> = ({
  id,
  children,
  className,
}) => {
  const context = useContext(AccordionContext);

  if (!context) {
    throw new Error("AccordionItem must be used within an Accordion");
  }

  const { openItems } = context;
  const isOpen = openItems.includes(id);

  return (
    <div
      role="presentation"
      data-open={isOpen}
      className={`border-b border-[#C4C4C4] last:border-b-0 ${className}`}
    >
      {children}
    </div>
  );
};

// AccordionHeader Props
export type AccordionHeaderProps = {
  id: string;
  children: ReactNode;
  iconOpen?: ReactNode;
  iconClosed?: ReactNode;
  iconPosition?: "start" | "end";
  className?: string;
  ariaLabel?:string;
};

// AccordionHeader Component
export const AccordionHeader: React.FC<AccordionHeaderProps> = ({
  id,
  children,
  iconOpen,
  iconClosed,
  iconPosition = "end",
  className,
  ariaLabel,
}) => {
  const context = useContext(AccordionContext);

  if (!context) {
    throw new Error("AccordionHeader must be used within an Accordion");
  }

  const { openItems, toggleItem } = context;
  const isOpen = openItems.includes(id);

  const handleClick = () => toggleItem(id);

  const defaultIconOpen = (
    <span className="demo-icon icon-up-arrow text-[10px]"></span>
  );
  const defaultIconClosed = (
    <span className="demo-icon icon-down-arrow text-[10px]"></span>
  );

  return (
    <button
      id={`${id}-header`}
      aria-controls={`${id}-panel`}
      aria-label={`${ariaLabel || "click here"}`}
      aria-expanded={isOpen ? "true" : "false"}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleItem(id);
        }
      }}
      className={`flex items-center w-full text-left py-3 px-4 focus:outline-none ${
        iconPosition === "start" ? "justify-start" : "justify-between"
      } ${className}`}
    >
      {iconPosition === "start" && (
        <span className="mr-2 flex items-center">
          {isOpen
            ? iconOpen || defaultIconOpen
            : iconClosed || defaultIconClosed}
        </span>
      )}
      <span>{children}</span>
      {iconPosition === "end" && (
        <span className="ml-2 flex items-center">
          {isOpen
            ? iconOpen || defaultIconOpen
            : iconClosed || defaultIconClosed}
        </span>
      )}
    </button>
  );
};

// AccordionPanel Props
export type AccordionPanelProps = {
  id: string;
  children: ReactNode;
  className?: string;
};

// AccordionPanel Component (Updated)
export const AccordionPanel: React.FC<AccordionPanelProps> = ({
  id,
  children,
  className,
}) => {
  const context = useContext(AccordionContext);

  if (!context) {
    throw new Error("AccordionPanel must be used within an Accordion");
  }

  const { openItems } = context;
  const isOpen = openItems.includes(id);

  return (
    <>
      {isOpen && (
        <div
          id={`${id}-panel`}
          role="region"
          aria-labelledby={`${id}-header`}
          className={`overflow-hidden ${className}`}
          style={{ maxHeight: isOpen ? "none" : "0px" }}
        >
          <div className="p-4">{children}</div>
        </div>
      )}
    </>
  );
};
