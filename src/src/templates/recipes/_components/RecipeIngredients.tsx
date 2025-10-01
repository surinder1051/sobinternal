import React from "react";
import { Box } from "@dxp-feed/ui/Box";

import { Text } from "@dxp-feed/ui/Text";
import { Separator } from "@dxp-feed/ui/Separator";
import { Select } from "@dxp-feed/ui/Select";
import { useEffect, useState } from "@/utils/hooks/reactUseCustomHooks";
import { Ingredient } from "@/utils/types/recipes";
import { Radio } from "@dxp-feed/ui/Radio";
import useMediaQuery from "@/utils/hooks/useMediaQuery";
import { Button } from "@dxp-feed/ui/Button";
import useScrollBlocker from "../common/commonRecipeFunctions/useScrollBlocker";
import ProductItemModal from "@/components/ProductItemModal";
import { formatQuantityValue } from "../common/commonRecipeFunctions";
import { RenderHTML } from "@/helpers/ServerFuncytions";


const RecipeIngredients = ({
  ingredients,
  handlePrintIngredient,
  aemData,
  recipeName,
  onUnitChange,
}: {
  ingredients: any;
  handlePrintIngredient: any;
  aemData: any;
  recipeName?: string;
  onUnitChange?: (unit: string) => void;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const { bodyRef, disableBackgroundScroll, enableBackgroundScroll } =
    useScrollBlocker();
  const options = [
    // { optionname: aemData?.measuringUnit, optionval: "" },
    { optionname: aemData?.matric, optionval: "metric" },
    { optionname: aemData?.imperial, optionval: "imperial" },
  ];
  const [selectedOption, setSelectedOption] = useState({
    optionname: aemData?.measuringUnit,
    optionval: options[options.length - 1]?.optionval,
  });
  const handleSelectionChange = (value: any) => {
    setSelectedOption(value); // Update the selected option
    handleUnitChange(value.optionval); // Trigger your existing handler
    close(); // Close the dropdown
  };
  const windowWidth = useMediaQuery();
  const mediaScreen = windowWidth !== null && windowWidth <= 767;
  const [measuringUnit, setMeasuringUnit] = useState<string>(
    mediaScreen ? "imperial" : ""
  );

  const [IsProductPlanModalOpen, setIsProductPlanModalOpen] = useState(false);
  const [itemIngredient, setItemIngredient] = useState({});

  useEffect(() => {
    if (!mediaScreen) {
      close();
    }
  }, [mediaScreen]);

  const toggle = () => {
    setIsVisible((prev) => !prev);
    if (mediaScreen) {
      disableBackgroundScroll();
    }
  };

  const handleUnitChange = (value: string) => {
    setMeasuringUnit(value);
    handlePrintIngredient(value);

    if (onUnitChange) {
      onUnitChange(value);
    }
  };

  // Close  Sidebar Handler
  const close = () => {
    setIsVisible(false);
    if (mediaScreen) {
      enableBackgroundScroll();
    }
  };
  return (
    <Box
      as="div"
      ref={bodyRef}
      className="md:rounded-[8px] bg-grey100 overflow-visible md:overflow-hidden px-0 py-6 md:p-6 
    relative before:content-[''] before:absolute after:content-[''] after:absolute before:block after:block before:h-full after:h-full before:bg-grey100 after:bg-grey100 before:w-6 after:w-6 before:left-[-24px] after:right-[-24px]  before:top-0  after:top-0 "
    >
      <Box as="div" className="flex justify-between mb-6">
        <Text as="h2" className="title-secondary hidden md:flex">
          {aemData?.ingredients}
          {/* Ingredients */}
        </Text>
        <Box
          as="div"
          className="font-bold text-[16px] md:hidden flex items-center"
        >
          {/* Serving for 6-8 */}
        </Box>
        <Select
          options={options}
          defaultLabel={aemData?.measuringUnit}
          selectAriaLabel="Select measuring unit"
          onChange={handleUnitChange}
          className="[&_button]:px-4 [&_span:nth-child(2)]:right-3 relative w-[163px] [&>button]:rounded-[50px] rounded-[200px] [&>button]:pr-[15px] bg-brandWhite [&>button>span]:text-brandBlack [&>button>span]:leading-normal hidden md:flex [&>button]:py-[0px] [&_.icon-down-arrow]:text-[9px] [&_.icon-down-arrow]:w-6 [&_.icon-down-arrow]:h-6 [&_.icon-down-arrow]:flex [&_.icon-down-arrow]:items-center [&_.icon-down-arrow]:justify-center [&_.icon-up-arrow]:text-[9px] [&_.icon-up-arrow]:w-6 [&_.icon-up-arrow]:h-6 [&_.icon-up-arrow]:flex [&_.icon-up-arrow]:items-center [&_.icon-up-arrow]:justify-center"
        />
        <Button
          variant="outlneWhite"
          onClick={toggle}
          aria-label={selectedOption?.optionname}
          className="border bg-brandWhite border-grey350 font-normal text-[14px] gap-2 md:hidden flex"
        >
          {/* Measuring Unit */}
          {selectedOption?.optionname}
          <span className={`icon-down-arrow w-[12px] text-[9px] text-[#000]`} />
        </Button>
      </Box>

      {/* Mobile ing Sidebar */}
      {mediaScreen && (
        <>
          {/* Background Overlay */}
          <Box
            className={`fixed top-0 left-0 w-full h-full bg-brandBlack bg-opacity-50 z-[1019] transition-all duration-700 ease-in-out ${
              isVisible ? "opacity-60 visible" : "opacity-0 invisible"
            }`}
          ></Box>
          {/* Mobile ing Sidebar */}
          <Text
            as="div"
            className={`flex flex-col fixed bg-brandWhite right-0 w-full overflow-auto z-[1020] transition-all duration-700 ease-in-out ${
              isVisible ? "bottom-0 visible" : "bottom-[-100%] invisible"
            }`}
          >
            <Button
              className="absolute right-[24px] top-[25px] flex cursor-pointer text-brandBlack p-0 bg-transparent border-0"
              onClick={close}
              aria-label="Close"
              variant="icon"
              size="none"
            >
              <Box
                as="span"
                className="demo-icon icon-close text-[14px] h-6 w-6"
              ></Box>
            </Button>
            <Text
              as="div"
              className="font-semibold p-6 border-b border-grey350 text-[16px]"
            >
              {aemData?.measuringUnit}
            </Text>
            <Text as="ul" className="p-6">
              {options
                .filter((item) => item.optionval !== "")
                .map((items, index) => {
                  const isSelected =
                    selectedOption.optionval === items.optionval;
                  return (
                    <Text
                      as="li"
                      className="py-3"
                      onClick={() => {
                        handleUnitChange(items?.optionval);
                        close(); // Close the dropdown after selecting an option
                      }}
                      key={items.optionval + index}
                    >
                      <Text
                        as="label"
                        className="flex items-center gap-4 text-[14px]"
                      >
                        <Radio
                          name="example"
                          checked={isSelected}
                          onChange={() => handleSelectionChange(items)}
                          className="h-[20px] w-[20px] after:w-[10px] after:h-[10px]"
                        />
                        <Text as="span">{items?.optionname}</Text>
                      </Text>
                    </Text>
                  );
                })}
            </Text>
          </Text>
        </>
      )}

      <Box as="div" className="flex flex-col gap-6">
        <Box as="div" className="flex flex-col gap-[10px]">
          <Text as="ul">
            {ingredients?.length > 0 &&
              ingredients.map((item: Ingredient, index: number) => {
                return (
                  <React.Fragment key={item.ingredient || `${index}`}>
                    <Text as="li" className="flex flex-col">
                     <Box className="flex justify-between gap-4">
                       <Text as="p" className="text-[14px]">
                        <Text as="span" className="font-bold">
                          {measuringUnit === "metric"
                            ? `${formatQuantityValue(item?.quantity?.metric as string)} ${item?.unit?.metric}`
                            : `${formatQuantityValue(item?.quantity?.value as string)} ${item?.unit?.imperial}`}
                        </Text>{" "}
                        <Text
                          as="span"
                          className="[&>a]:text-brandSecondary [&>a]:underline [&>a]:hover:no-underline">
                          {RenderHTML(item?.ingredient)}
                        </Text>
                      </Text>
                      <Box
                        onClick={() => {
                          setIsProductPlanModalOpen(true);
                          setItemIngredient(item);
                        }}
                      >
                        <Text
                          as="span"
                          className="demo-icon icon-add-list text-[24px] h-[24px] flex items-center cursor-pointer"
                        ></Text>
                      </Box>
                     </Box>









                    <Separator
                      orientation="horizontal"
                      color="grey100"
                      className="my-[10px] bg-grey350"
                    />
                    </Text>
                  </React.Fragment>
                );
              })}
          </Text>
        </Box>
      </Box>
      {IsProductPlanModalOpen && (
        <ProductItemModal
          modalHeading={"Add Ingredients to your List"}
          IsSingleIngredient={true}
          isOpen={IsProductPlanModalOpen}
          onClose={() => {
            setIsProductPlanModalOpen(false);
            document.body.style.touchAction = "";
          }}
          listOfProducts={[itemIngredient]}
          clickedFrom={"recipepage"}
          dataItems={recipeName}
          buttonText={`Done`}
        />
      )}
    </Box>
  );
};

export default RecipeIngredients;
