"use client";
import React, { useState, useCallback, useEffect } from "react";
import {
  Text,
  Box,
  Select,
  Button,
  Radio,
  AccordionHeader,
  AccordionPanel,
  AccordionItem,
  Accordion,
  Checkbox,
} from "@dxp-feed/ui";
import MobileFilter from "./MobileFilter";

// Define sort options for both mobile and desktop
const sortOptions = [
  { optionname: "Highest Points", optionval: "points:desc" },
  { optionname: "Lowest Points", optionval: "points:asc" },
  { optionname: "Expiry Date Closest from now", optionval: "date:asc" },
  { optionname: "Expiry Date Farthest from now", optionval: "date:desc" },
];

const filterOptions = [
  { optionName: "Points", optionValue: "pointsOnly", offerType: ["11", "19"] },
  { optionName: "Percent Off", optionValue: "percentOff", offerType: ["13", "20"] },
  { optionName: "Dollar Off", optionValue: "dollarOff", offerType: ["14", "21"] },
  { optionName: "BOGO", optionValue: "bogo", offerType: ["15"] },
];

interface MuleSidebarProps {
  onSortChange?: (sortOption: string) => void;
  onFilterChange?: (selectedFilters: string[]) => void;
  selectedFilters?: any;
  showFiltersInMobileScreen: boolean;
  setShowFiltersInMobileScreen: (showFiltersInMobileScreen: boolean) => void;
  setShowSortDialog: (showSortDialog: boolean) => void;
  showSortDialog: boolean;
}

const MuleSidebar: React.FC<MuleSidebarProps> = ({
  onSortChange,
  onFilterChange,
  selectedFilters,
  showFiltersInMobileScreen,
  setShowFiltersInMobileScreen,
  showSortDialog,
  setShowSortDialog
}) => {
  const [sortOption, setSortOption] = useState<string>("date:asc");
  const [localSelectedFilters, setLocalSelectedFilters] =
    useState<string[]>(selectedFilters);

  useEffect(() => {
    setLocalSelectedFilters(selectedFilters);
  }, [selectedFilters]);

  // Handle clear all filters
  const handleRemoveFilter = useCallback(() => {
    setLocalSelectedFilters([]);
    if (onFilterChange) {
      onFilterChange([]);
    }
  }, [onFilterChange]);

  // Initialize sort from URL params or session storage
  useEffect(() => {
    setSortOption(sortOption);
    if (onSortChange) {
      onSortChange(sortOption);
    }
  }, [onSortChange]);

  // Handle filter changes
  const handleFilterChange = useCallback(
    (offerTypes: string[], isChecked: boolean) => {
      setLocalSelectedFilters((prev) => {
        let newFilters;
        if (isChecked) {
          newFilters = [...prev, ...offerTypes];
        } else {
          newFilters = prev.filter((type) => !offerTypes.includes(type));
        }
        newFilters = [...new Set(newFilters)];
        if (onFilterChange) {
          onFilterChange(newFilters);
        }
        return newFilters;
      });
    },
    [onFilterChange]
  );

  // Handle sort changes with callback memoization
  const handleSortChange = useCallback(
    (value: string) => {
      if (value === sortOption) return; // Prevent unnecessary updates

      setSortOption(value);
      sessionStorage.setItem("selectedMuleSort", value);

      if (onSortChange) {
        onSortChange(value);
      }

      // Close the dialog automatically when a new option is selected
      setShowSortDialog(false);
    },
    [onSortChange, sortOption]
  );

  // Get display name of current sort option
  const getCurrentSortDisplayName = () => {
    const option = sortOptions.find((opt) => opt.optionval === sortOption);
    return option ? option.optionname : "Points: High to Low";
  };
  const renderFilters = () => {
    return filterOptions.map((filter, index) => {
      const isChecked = filter?.offerType.some((type) =>
        localSelectedFilters?.includes(type)
      );
      return (
        <Text
          key={`checkbox-${index}`}
          as="div"
          className="flex items-center gap-2"
          data-index={""}
        >
          <Checkbox
            id={`checkbox-${index}-${filter?.optionName}`}
            className="m-[15px] min-w-[18px] min-h-[18px]"
            checked={isChecked}
            disabled={false}
            onChange={() => handleFilterChange(filter.offerType, !isChecked)}
          />
          <label
            htmlFor={`checkbox-${index}-${filter?.optionName}`}
            className="text-[14px] peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
          >
            {filter?.optionName}
          </label>
        </Text>
      );
    });
  };

  return (
    <>
      {/* Desktop version - hidden on mobile */}
      <Box as="div" className="hidden lg:flex flex-col gap-4">
        <Box as="div" className="font-bold text-base capitalize">
          Sort
        </Box>
        <Text as="div">
          <Select
            options={sortOptions}
            defaultValue={sortOption}
            onChange={(e) => handleSortChange(e)}
            className="[&>button]:text-grey900 [&>button]:rounded-[4px] [&>button]:pl-4 [&>button]:h-[56px] [&>button]:py-3 [&>button]:pr-12 [&>button>span]:text-base"
          />
        </Text>

        <Box
          as="div"
          className="absolute lg:relative top-0 left-0 right-0 bg-brandWhite lg:bg-transparent lg:hover:bg-transparent lg:focus:bg-transparent z-10 lg:z-0"
        >
          <Box
            as="div"
            id="recipe_tour_3"
            className="font-bold p-6 lg:p-0 lg:pb-4 mb-6 lg:mb-0 border-b border-grey350 lg:border-none text-[16px]"
          >
            {"Filters"}
          </Box>
        </Box>
        <Box
          as="div"
          className="pt-[100px] pb-[149px] lg:p-0 overflow-x-hidden overflow-y-scroll lg:max-h-auto lg:overflow-y-auto"
        >
          <Box
            as="div"
            className="flex flex-col gap-6 lg:gap-4 p-6 lg:p-0 pt-0 lg:pb-0 pb-0"
          >
            <Accordion
              className="flex flex-col gap-6 lg:gap-4 border-b border-grey350"
              multiplePanelOpen={true}
              defaultActiveKey={`item-`}
            >
              <AccordionItem id={`item-`} key={`item-`}>
                <AccordionHeader
                  id={`item-`}
                  className="font-bold !px-0 pt-0 pb-2 text-[16px] lg:text-[14px] group [&_.demo-icon]:w-6 [&_.demo-icon]:h-6 [&_.demo-icon]:flex [&_.demo-icon]:items-center [&_.demo-icon]:justify-center"
                >
                  {"Offer Types"}
                </AccordionHeader>
                <AccordionPanel
                  id={`item-`}
                  className="[&>div]:pl-0 [&>div]:flex [&>div]:flex-col [&>div]:gap-2 [&>div]:py-0 [&>div]:pb-2 lg:[&>div]:py-2 [&>div]:border-t [&>div]:border-none lg:[&>div]:border-grey350 [&>div]:overflow-x-hidden [&>div]:overflow-y-auto [&>div]:max-h-[280px] [&>div]:scroll-bar-grey"
                >
                  <div id={`item-`}></div>
                  {renderFilters()}
                </AccordionPanel>
              </AccordionItem>
            </Accordion>

            <Button
              variant="icon"
              size="none"
              disabled={localSelectedFilters?.length === 0}
              tabIndex={0}
              onClick={handleRemoveFilter}
              className={`font-bold text-[14px]  text-brandSecondary text-center lg:text-left underline lg:no-underline h-10 flex 
        items-center justify-center lg:justify-start w-full lg:w-auto rounded ${
          localSelectedFilters?.length === 0
            ? "font-normal bg-transparent p-0  text-grey900  before:bg-transparent hover:bg-transparent"
            : ""
        }`}
              aria-label="Clear All"
            >
              {"Clear All"}
            </Button>
          </Box>
        </Box>
      </Box>

      <MobileFilter
        isPanelOpen={showFiltersInMobileScreen}
        setShowFiltersInMobileScreen={setShowFiltersInMobileScreen}
        renderFilters={renderFilters}
        handleFilterChange={handleFilterChange}
        handleRemoveFilter={handleRemoveFilter}
        isDisabled={localSelectedFilters?.length === 0}
      />

      {/* Mobile version */}
      {/* <Box
        as="div"
        className="flex flex-col md:flex-row gap-2 mt-6 sm:mt-9 lg:mt-0"
      >
        <Box
          as="div"
          className=" flex flex-col bg-grey100 filter-mobile lg:bg-transparent lg:hidden  sm:flex-row w-full py-4 gap-2 mb-6 order-1 md:order-2 md:justify-start relative before:content-[''] before:absolute after:content-[''] after:absolute before:block after:block before:h-full after:h-full before:bg-grey100 after:bg-grey100 before:w-6 after:w-6 before:left-[-24px] after:right-[-24px] before:top-0 after:top-0 lg:before:content-none lg:after:content-none 2md:before:w-12 2md:after:w-12 2md:before:left-[-48px] 2md:after:right-[-48px]"
        >
          <Button
            variant="outlneWhite"
            onClick={() => setShowFiltersInMobileScreen(true)}
            // aria-label={`Filters ${filter.length > 0 && `(${filter.length})`}`}
            className="w-full sm:w-auto border bg-brandWhite border-grey350 font-light text-sm 2xs:text-body gap-1 2xs:gap-2"
          >
            <Text
              as="span"
              className="icon-filter w-[13px] h-[9px] text-[9px] 2xs:w-[13px] 2xs:h-[9px] 2xs:text-[9px] flex items-center justify-center text-grey950"
            ></Text>
            <Text as="span">Filters</Text>
          </Button>
          <Button
            variant="outlneWhite"
            onClick={() => setShowSortDialog(true)}
            aria-label={getCurrentSortDisplayName()}
            className="w-full md:w-auto border bg-brandWhite border-grey350 font-light text-[14px] gap-2 h-10"
          >
            <span className="demo-icon icon-swap w-[18px] h-[18px] text-[18px] flex items-center justify-center text-[#1C1B1F]"></span>
            {getCurrentSortDisplayName()}
          </Button>
        </Box>
      </Box> */}

      {/* Mobile sort dialog */}
      {showSortDialog && (
        <>
          <div
            className="fixed top-0 left-0 w-full h-full bg-brandBlack bg-opacity-50 z-[999999999] transition-all duration-700 ease-in-out opacity-60 visible"
            onClick={() => setShowSortDialog(false)}
          ></div>

          <Text
            as="div"
            className="flex flex-col fixed bg-brandWhite right-0 w-full overflow-auto z-[999999999] transition-all duration-700 ease-in-out bottom-0 visible"
          >
            <Button
              className="absolute right-[24px] top-[25px] flex cursor-pointer text-grey950 p-0 bg-transparent hover:bg-transparent focus:bg-transparent border-0"
              onClick={() => setShowSortDialog(false)}
              aria-label="Close sort options"
              variant="icon"
              size="none"
            >
              <span className="icon-close text-body"></span>
            </Button>
            <Box
              as="div"
              className="font-bold p-6 border-b border-grey350 text-[16px] capitalize"
            >
              Sort
            </Box>
            <Text as="ul" className="p-6">
              {sortOptions.map((option, i) => (
                <Text as="li" key={option.optionval}>
                  <label className="flex items-center gap-[10px] text-[14px]">
                    <Box
                      as="div"
                      className="w-12 h-12 flex items-center justify-center"
                    >
                      <Radio
                        name="sortOrder"
                        checked={sortOption === option.optionval}
                        onClick={() => handleSortChange(option.optionval)}
                        className="h-[20px] w-[20px] after:w-[10px] after:h-[10px] before:border-grey900 checked:before:border-grey900 checked:after:bg-grey900"
                      />
                    </Box>
                    <Box as="span">{option.optionname}</Box>
                  </label>
                </Text>
              ))}
            </Text>
          </Text>
        </>
      )}
    </>
  );
};

export default MuleSidebar;
