import React, { useState, useEffect } from "react";
import { Text } from "@dxp-feed/ui/Text";
import { Button } from "@dxp-feed/ui/Button";
import { Radio } from "@dxp-feed/ui/Radio";
import { Box } from "@dxp-feed/ui/Box";

type SortOption = {
  optionname: string;
  optionval: string;
};

type SortProps = {
  isSortVisible?: boolean;
  closeSort: () => void;
};
const Sorting: any = ({
  isSortVisible = false,
  closeSort,
  setIsSortVisible,
  options,
  onChange,
  selectedSort,
}: any) => {
  const [mediaScreen, setMediaScreen] = useState<boolean>(false);

  useEffect(() => {
    const handleResize = () => {
      setMediaScreen(window.innerWidth <= 1023);
    };
    handleResize(); // Initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSortChange = (value: string) => {
    onChange(value);
    closeSort()
  };

  return (
    <>
      {/* Mobile Sorting Sidebar */}
      {mediaScreen  && (
        <>
        
          {/* Overlay - Close when clicking outside */}
          <Box
            className={`fixed top-0 left-0 w-full h-full bg-brandBlack bg-opacity-50 z-[999999999]  transition-all duration-300 ease-in-out ${
              isSortVisible ? "opacity-60" : "opacity-0 invisible"
            }`}
            onClick={closeSort}
          ></Box>

          {/* Sorting Panel */}
          <Text
            as="div"
            role="complementary"
            className={`flex flex-col fixed bg-brandWhite right-0 w-full overflow-auto z-[999999999] transition-all duration-700 ease-in-out ${
              isSortVisible ? "bottom-0" : "bottom-[-100%] invisible"
            }`}
          >
            {/* Close Button */}
            <Button
              className="absolute right-[24px] top-[25px] flex cursor-pointer text-grey950 p-0  bg-transparent hover:bg-transparent focus:bg-transparent border-0"
              onClick={closeSort}
              aria-label="Close sort options"
            >
              <span className="icon-close text-body"></span>
            </Button>

            {/* Sort Header */}
            <Box className="font-bold p-6 border-b border-gray-300 text-lg text-left">
              Sort
            </Box>

            {/* Sort Options */}
            <Text as="ul" className="p-6">
              {options.map((option: any) => (
                <Text as="li" key={option.optionval}>
                  <label className="flex items-center gap-[10px] text-[14px] text-left">
                    <Box
                      as="div"
                      className="w-12 h-12 flex items-center justify-center"
                    >
                      <Radio
                        name="sortOrder"
                        checked={selectedSort === option.optionval}
                        onChange={() => handleSortChange(option.optionval)}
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

export default Sorting;
