import React from "react";
import { Text } from "@dxp-feed/ui/Text";
import { Button } from "@dxp-feed/ui/Button";
import { Radio } from "@dxp-feed/ui/Radio";
import { Box } from "@dxp-feed/ui/Box";
 
// Dropdown options for sorting
const defaultOptions = [
  { optionname: "Alphabetical", optionval: "01" },
  { optionname: "Latest to Oldest", optionval: "02" },
  { optionname: "Oldest to Latest", optionval: "03" },
];

type SortProps = { 
  isSortVisible?: boolean;
  closeSort?: () => void;
  options?: { optionname: string; optionval: string }[];
  onChange?: (option: { optionname: string; optionval: string }) => void;
  currentSortValue?: string;
};

const CateListSort: React.FC<SortProps> = ({
  isSortVisible = false,
  closeSort,
  options = defaultOptions,
  onChange,
  currentSortValue,
}) => {
 
  return (
    <>
          {/* Background Overlay */}
          <div
            className={`fixed top-0 left-0 w-full h-full bg-brandBlack bg-opacity-50 z-[999999999] transition-all duration-700 ease-in-out ${
              isSortVisible ? "opacity-60 visible" : "opacity-0 invisible"
            }`}
          ></div>
 
          {/* Mobile Sorting Sidebar */}
          <Text
            as="div"
            className={`flex flex-col fixed bg-brandWhite right-0 w-full overflow-auto z-[999999999] transition-all duration-700 ease-in-out ${
              isSortVisible ? "bottom-0 visible" : "bottom-[-100%] invisible"
            }`}
          >
            <Button
              className="absolute right-[24px] top-[25px] flex cursor-pointer text-grey950 p-0 bg-transparent hover:bg-transparent focus:bg-transparent border-0"
              onClick={closeSort}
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
              sort
            </Box>
            <Text as="ul" className="p-6">
              {options.map((option) => (
                <Text as="li" key={option.optionval}>
                  <label className="flex items-center gap-[10px] text-[14px]">
                    <Box as="div" className="w-12 h-12 flex items-center justify-center">
                      <Radio
                        name="sortOrder"
                        className="h-[20px] w-[20px] after:w-[10px] after:h-[10px] before:border-grey900 checked:before:border-grey900 checked:after:bg-grey900"
                        onChange={() => onChange && onChange(option)}
                        checked={option.optionval === currentSortValue}
                      />
                    </Box>
                    <Box as="span">{option.optionname}</Box>
                  </label>
                </Text>
              ))}
            </Text>
          </Text>
    </>
  );
};
 
export default CateListSort;