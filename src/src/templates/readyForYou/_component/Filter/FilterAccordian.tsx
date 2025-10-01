import { useState } from "react";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
} from "@dxp-feed/ui/Accordion";
import { Checkbox } from "@dxp-feed/ui/Checkbox";
import { Text } from "@dxp-feed/ui/Text";
const staticFilters = [
  { label: "Category 1", value: "category1" },
  { label: "Category 2", value: "category2" },
  { label: "Category 3", value: "category3" },
  { label: "Category 4", value: "category4" },
];
interface FilterAccordianProps {
  index?: number; // Add index prop
  attribute: string;
  name: string;
  type?:any
}
const FilterAccordian: React.FC<FilterAccordianProps> = ({ index, attribute, name, type })=>{
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const handleCheckboxChange = (value: string) => {
    setCheckedItems((prev) => ({ ...prev, [value]: !prev[value] }));
  };

  return (
    <Accordion className="flex flex-col gap-6 lg:gap-4 border-b border-neutral-200">
      <AccordionItem id="static-item" key="static-item">
        <AccordionHeader  id="static-item"  className="font-bold px-0 pt-0 pb-2 text-lg lg:text-base">
          Retail Categories
        </AccordionHeader>
        <AccordionPanel id="item" className="p-0 flex flex-col gap-2 py-0 pb-2 lg:py-2 border-t lg:border-neutral-200 overflow-auto max-h-72">
          {staticFilters.map((item, idx) => (
            <Text key={idx} as="div" className="flex items-center gap-2">
              <Checkbox
                id={`checkbox-${idx}`}
                className="m-3 min-w-4 min-h-4"
                checked={checkedItems[item.value] || false}
                onChange={() => handleCheckboxChange(item.value)}
              />
              <label htmlFor={`checkbox-${idx}`} className="text-sm">
                {item.label}
              </label>
            </Text>
          ))}
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}

export default FilterAccordian;
    