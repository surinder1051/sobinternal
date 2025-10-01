import React, { useEffect, useState } from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { Select } from "@dxp-feed/ui/Select";
import Link from "@/components/Link";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
} from "@dxp-feed/ui/Accordion";
import offersData from "@/utils/offersData";
import { Checkbox } from "@dxp-feed/ui/Checkbox";

// Define types for categories
type Category = {
  label: string;
  value: string;
  count: number;
  isRefined?: boolean;
  data?: Category[];
};

type Filter = {
  title: string;
  items: string[];
};

const options = [
  { optionname: "Featured", optionval: "01" },
  { optionname: "Latest to Oldest", optionval: "02" },
  { optionname: "Oldest to Latest", optionval: "03" },
];

const filters: Filter[] = [
  {
    title: "Offer Type",
    items: ["Group Offer", "Redeemed", "Expired"],
  },
];

const OffersSidebar = ({
  onFilterChange,
}: {
  onFilterChange: (filters: any) => void;
}) => {
  const [activeCategory, setActiveCategory] = useState<string>("");

  // Load the selected category from session storage when the component mounts
  useEffect(() => {
    const savedCategory = sessionStorage.getItem("selectedCategory");
    if (savedCategory) {
      setActiveCategory(savedCategory);
      onFilterChange({ category: savedCategory });
    }
  }, []);

  const refineCategory = (value: string) => {
    setActiveCategory(value);
    sessionStorage.setItem("selectedCategory", value);
    onFilterChange({ category: value });
  };

  const clearFilter = () => {
    setActiveCategory("");
    sessionStorage.removeItem("selectedCategory");
    onFilterChange({ category: "" });
  };

  const renderCategories = (categories: Category[]) => {
    return categories.map((category, key) => (
      <Text key={category.label + key} as="li">
        <Text
          as="div"
          onClick={() => {
            refineCategory(category.value);
          }}
          className={`mb-2 ${category.value === activeCategory ? "font-bold" : ""} cursor-pointer`}
        >
          {`${category.label}`}
        </Text>
        {category.data && category.data.length > 0 && (
          <ul className="pl-4">{renderCategories(category.data)}</ul>
        )}
      </Text>
    ));
  };

  return (
    <Box as="div" className="hidden lg:!flex flex-col gap-6">
      {/* Sort Section */}
      <Box as="div" className="flex flex-col gap-4">
        <Text as="h3" className="font-bold">
          Sort
        </Text>
        <Box as="div">
          <Select
            options={options}
            defaultValue={`01`}
            className="relative [&>button]:rounded-[4px] [&_.line-clamp-1]:text-grey900 [&_li]:text-grey900 [&_.line-clamp-1]:text-base [&_li]:text-base [&_.icon-down-arrow]:text-grey950"
          />
        </Box>
      </Box>

      {/* Categories Section */}
      {offersData.categoriesList && offersData.categoriesList.length > 0 && (
        <Box as="div" className="">
          <Text as="h3" className="font-bold mb-4">
            Categories
          </Text>
          <Text as="ul" className="text-body">
            {renderCategories(offersData.categoriesList)}
          </Text>
        </Box>
      )}

      {/* Filters Section */}
      <Box as="div" className="flex flex-col gap-4">
        <Text as="h3" className="font-bold">
          Filters
        </Text>
        <Box as="div">
          <Accordion
            className="flex flex-col gap-4 border-b border-grey350"
            defaultActiveKey="item-1"
            multiplePanelOpen={false}
          >
            {filters.map((filter, index) => (
              <AccordionItem key={filter.title} id={`item-${index + 1}`}>
                <AccordionHeader
                  id={`item-${index + 1}`}
                  className="font-bold text-body !px-0 pt-0 pb-2 "
                >
                  {filter.title}
                </AccordionHeader>
                <AccordionPanel
                  id={`item-${index + 1}`}
                  className="[&>div]:p-0 [&>div]:flex [&>div]:flex-col [&>div]:gap-2 [&>div]:py-2 
                  [&>div]:border-t [&>div]:border-grey350"
                >
                  {filter.items.map((item, idx) => (
                    <Box key={idx + 1} as="div" className="flex items-center gap-2">
                      <Checkbox
                        id={`terms-${index}-${idx}`}
                        className="m-[15px] w-[18px] h-[18px] before:border-grey900"
                      />
                      <label
                        htmlFor={`terms-${index}-${idx}`}
                        className="text-body peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                      >
                        {item}
                      </label>
                    </Box>
                  ))}
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </Box>
      </Box>

      {/* Clear All */}
      <Box as="div" className="flex flex-col gap-4">
        <Link
          href="#"
          className="font-bold text-brandSecondary px-3 py-[10px] !text-body"
          onClick={() => {
            clearFilter();
          }}
        >
          Clear all
        </Link>
      </Box>
    </Box>
  );
};

export default OffersSidebar;
