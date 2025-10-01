"use client";

import {
  Checkbox,
  Text,
  DropdownContent,
  DropdownMenu,
  DropdownTrigger,
  Box,
} from "@dxp-feed/ui";
import { useState } from "react";
interface FilterDropdownProps {
  title: string;
  selectedFilters: string[];
  options: string[];
  setFilters: React.Dispatch<React.SetStateAction<string[]>>;
  toggleFilter: (option: string) => void;
  setListLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

export const FilterDropdown: React.FC<FilterDropdownProps> = ({
  title,
  selectedFilters,
  options,
  setFilters,
  toggleFilter,
  setListLoading,
}) => {
  const [dropdown, setDropdown] = useState(false);
  const onTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setDropdown((dropdown) => !dropdown);
    }
  };

  return (
    <DropdownMenu
      controlledOpen={dropdown}
      closeOnItemClick={false}
      onClose={() => setDropdown(false)}
    >
      <DropdownTrigger
        className=" cursor-pointer border-[1px] border-solid border-[#c4c4c4] lgs:rounded rounded-full text-left lgs:w-[200px] w-auto lgs:p-3 py-[10px] pl-4 pr-6 lgs:block flex items-center gap-4"
        asChild
      >
        <Box
          onClick={() => setDropdown(!dropdown)}
          as="button"
          aria-label={`select ${title}`}
          onKeyDown={onTriggerKeyDown}
        >
          <span
            className={`lgs:hidden block ${title === "Store Type" ? "icon-store text-body" : "icon-filter text-sm"}`}
          />
          {selectedFilters.length > 0
            ? `${title} (${selectedFilters.length})`
            : title}
          <span
            className={`text-[8px] absolute right-4 lgs:block hidden  top-[38%] ${dropdown ? "icon-up-arrow " : "icon-down-arrow"}`}
          />
        </Box>
      </DropdownTrigger>
      <DropdownContent className="flex flex-col max-h-[350px] p-0 py-2 mt-0 overflow-y-auto shadow-customShadow z-10 !min-w-[200px]">
        <Box as="div" className="flex justify-center border-b-[1px] border-b-[#C4C4C4] border-solid !text-center">
          <Text
            className={`text-body font-bold text-brandSecondary py-[10px] px-2 ${
              selectedFilters.length === 0
                ? "text-gray-400 disabled"
                : "cursor-pointer"
            }`}
            tabIndex={selectedFilters.length > 0 ? 0 : -1}
            area-label="Clear all filters"
            onClick={() => {
              if (selectedFilters.length > 0) {
                setListLoading(true);
                setFilters([]);
              }
            }}
            onKeyDown={(e)=>{
              if (e.key === "Enter" || e.key === " ") {
                setListLoading(true);
                setFilters([]);
              }
            }}
          >
            Clear all
          </Text>
        </Box>
        <div className="max-h-[600px] overflow-y-auto">
          {" "}
          {/* Scrollable Container */}
          {options.map((option) => (
            <label
              key={option}
              className="flex items-center p-[15px] cursor-pointer !text-body"
            >
              <Checkbox
                className="min-w-[18px] min-h-[18px] !mr-[15px]"
                checked={selectedFilters.includes(option)}
                onChange={() => toggleFilter(option)}
                onKeyDown={(e: React.KeyboardEvent) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleFilter(option);
                    setListLoading(true);
                  }
                }}
              />
              {option}
            </label>
          ))}
        </div>
      </DropdownContent>
    </DropdownMenu>
  );
};
