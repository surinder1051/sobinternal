import React from "react";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { Select } from "@dxp-feed/ui/Select";

import useMediaQuery from "@/utils/hooks/useMediaQuery";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
} from "@dxp-feed/ui/Accordion";
import { Checkbox } from "@dxp-feed/ui/Checkbox";
import { Button } from "@dxp-feed/ui/Button";

const options = [
  { optionname: "Alphabetical", optionval: "01" },
  { optionname: "Latest to Oldest", optionval: "02" },
  { optionname: "Oldest to Latest", optionval: "03" },
];

const filters = [
  { id: "filter-1", label: "Filter 1" },
  { id: "filter-2", label: "Filter 2" },
  { id: "filter-3", label: "Filter 3" },
];

const ArticleFilter = () => {
  const windowWidth = useMediaQuery();
  const mediaScreen = (windowWidth ?? 0) <= 1023;

  return (
    <>
      {/* Desktop Sorting Sidebar */}
      {!mediaScreen && (
        <Box className="flex flex-col gap-6">
          {/* Sorting Section */}
          <Text as="div" className="flex flex-col gap-4">
            <Text as="h3" className="font-semibold">
              Sort
            </Text>
            <Text as="div">
              <Select
                options={options}
                defaultValue="01"
                className="relative [&>button]:rounded-[4px]"
              />
            </Text>
          </Text>

          {/* Filters Section */}
          <Text
            as="h3"
            className="font-semibold p-6 xl:p-0 xl:pb-4 mb-6 xl:mb-0 border-b border-grey350 xl:border-none text-[16px] xl:text-[14px]"
          >
            Filters
          </Text>
          <Accordion
            className="flex flex-col gap-6 xl:gap-4 border-b border-grey350"
            multiplePanelOpen={true}
            defaultActiveKey="item-0-panel"
          >
            {filters.map((filter, index) => (
              <AccordionItem key={filter.label} id={`item-${index}`}>
                <AccordionHeader
                  id={`item-${index}`}
                  className="font-semibold !px-0 pt-0 pb-2 text-[16px] xl:text-[14px] group [&_.demo-icon]:w-6 [&_.demo-icon]:h-6 [&_.demo-icon]:flex [&_.demo-icon]:items-center [&_.demo-icon]:justify-center"
                >
                  <Text as="h4" className="font-medium text-[14px]">
                    {filter.label}
                  </Text>
                </AccordionHeader>
                <AccordionPanel
                  id={`item-${index}`}
                  className="[&>div]:p-0 [&>div]:flex [&>div]:flex-col [&>div]:gap-2 [&>div]:py-0 [&>div]:pb-2 xl:[&>div]:py-2 [&>div]:border-t [&>div]:border-none xl:[&>div]:border-grey350 [&>div]:overflow-auto [&>div]:max-h-[270px] [&>div]:scroll-bar-grey "
                >
                  <Text as="div" className="flex items-center gap-2">
                    <Checkbox
                      id={filter.id}
                      className="m-[13px] min-w-[18px] min-h-[18px]"
                      checked={true} // Update logic for controlled state if needed
                    />
                    <label
                      htmlFor={filter.id}
                      className="text-[14px] peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {filter.label}
                    </label>
                  </Text>
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
          <Box
            as="div"
            className="p-6 xl:px-3 xl:pt-6 pt-[6px] xl:pb-0  pb-[30px] flex flex-col gap-2 justify-center items-center md:justify-start md:items-start "
          >
            <Button
              aria-label="Update Results"
              className="w-full font-light text-[14px] xl:hidden"
            >
              {" "}
              Update Results
            </Button>
            <Text className="font-semibold text-[14px] text-brandSecondary text-center xl:text-left underline xl:no-underline h-10 flex items-center cursor-pointer">
              Clear all
            </Text>
          </Box>
        </Box>
      )}
    </>
  );
};

export default ArticleFilter;
