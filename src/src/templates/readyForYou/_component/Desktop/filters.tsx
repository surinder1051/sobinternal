import { Text } from "@dxp-feed/ui/Text";
import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
} from "@dxp-feed/ui/Accordion";
import { Checkbox } from "@dxp-feed/ui/Checkbox";
import { Box } from "@dxp-feed/ui/Box";
const Filters: any = ({
  filterData,
  setSelectedFilter,
  selectedFilter,
}: any) => {
  return (
    <>
      <Text
        as="h3"
        className="font-semibold p-6 xl:mt-6 mt-0  xl:p-0 xl:pb-4 mb-6 xl:mb-0 border-b border-grey350 xl:border-none text-base"
      >
        {filterData?.filters}
      </Text>

      <Accordion
        className="flex flex-col gap-6 xl:gap-4 border-b border-grey350 px-6 2lg:px-0"
        multiplePanelOpen={true}
        defaultActiveKey="item-0-panel"
      >
        <AccordionItem id={`item-${1}`}>
          <AccordionHeader
            id={`item-${1}`}
            className="font-semibold !px-0 pt-0 pb-4 text-[16px] xl:text-[14px] group [&_.demo-icon]:w-6 [&_.demo-icon]:h-6 [&_.demo-icon]:flex [&_.demo-icon]:items-center [&_.demo-icon]:justify-center"
          >
            <Text as="h4" className="font-medium text-[14px]">
              {filterData?.tags}
            </Text>
          </AccordionHeader>
          <AccordionPanel
            id={`item-${1}`}
            className="[&>div]:p-0 [&>div]:flex [&>div]:flex-col [&>div]:gap-2 [&>div]:py-0 [&>div]:pb-2 xl:[&>div]:py-2 [&>div]:border-t [&>div]:border-none xl:[&>div]:border-grey350 [&>div]:overflow-auto [&>div]:max-h-[270px] [&>div]:scroll-bar-grey "
          >
            {Array.isArray(filterData?.sortingCategories) &&
              filterData?.sortingCategories?.map((item: string) => (
                <Text as="div" key={item} className="flex items-center gap-2">
                  <Checkbox
                    id={`filter${item}`}
                    className="m-[13px] min-w-[18px] min-h-[18px]"
                    checked={selectedFilter.includes(item)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedFilter((prev: any) => [...prev, item]);
                      } else {
                        setSelectedFilter((prev: Array<string>) =>
                          prev.filter((i) => item != i)
                        );
                      }
                    }}
                  />
                  <label
                    htmlFor={`filter${item}`}
                    className="text-[14px] peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    {item}
                  </label>
                </Text>
              ))}
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
      <Box
        as="div"
        className="p-6 xl:px-3 xl:pt-[26px]  xl:pb-0  pb-[30px] flex flex-col gap-2 justify-center items-center md:justify-start md:items-start "
      >
        <Text
          className={`font-bold text-[14px] text-brandSecondary text-center xl:text-left xl:no-underline flex items-center cursor-pointer ${selectedFilter.length == 0 && "!text-grey500"}`}
          onClick={() => {
            setSelectedFilter([]);
          }}
        >
          {filterData?.clearall}
        </Text>
      </Box>
    </>
  );
};

export default Filters;
