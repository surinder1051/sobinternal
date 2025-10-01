import { SHORTING_RECIPES } from "@/utils/constant";
import { useAppSelector, useMemo } from "@/utils/hooks/reactUseCustomHooks";
import { useSortBy } from "@dxp-feed/algolia";
import { Box, Button, Text } from "@dxp-feed/ui";

const ListHead = ({
  text,
  aemRecipeData,
  aemFilterData,
  toggleFilter,
  ref,
  toggleSort,
}: {
  text: string | undefined;
  aemRecipeData: any;
  aemFilterData: any;
  toggleFilter: () => void;
  ref: any;
  toggleSort: () => void;
}) => {
  const { pageFilters } = useAppSelector((state) => state.algoliaDataSlice);
  const { options, currentRefinement } = useSortBy({
    items: SHORTING_RECIPES,
  });
  const heading: string = useMemo(() => {
    return options.find((option) => option.value === currentRefinement)
      ?.label as string;
  }, [options, currentRefinement]);
  return (
    <Box className="flex justify-between items-center flex-col" ref={ref}>
      {text && (
        <Text as="h3" className="title-tertiary pb-6 w-full">
          {aemRecipeData?.recipe?.title?.heading || "All Recipes"}
        </Text>
      )}
      <Box
        as="div"
        className="bg-grey100 filter-mobile lg:bg-transparent lg:hidden flex flex-col 2xs:flex-row w-full py-4 gap-2 mb-6 order-1 md:order-2 md:justify-start relative before:content-[''] before:absolute after:content-[''] after:absolute before:block after:block before:h-full after:h-full before:bg-grey100 after:bg-grey100 before:w-6 after:w-6 before:left-[-24px] after:right-[-24px]  before:top-0  after:top-0 lg:before:content-none lg:after:content-none 
                    
                             2md:before:w-12 2md:after:w-12 2md:before:left-[-48px] 2md:after:right-[-48px]
                            "
      >
        <Button
          variant="outlneWhite"
          onClick={toggleFilter}
          aria-label={`${aemFilterData["filters"] ?? "Filters"}{" "}
                              ${
                                pageFilters?.["recipes"]
                                  ? `(${pageFilters?.["recipes"]?.filters ?? ""})`
                                  : ""
                              }`}
          className="w-full md:w-auto border bg-brandWhite border-grey350 font-light text-[14px] 2xs:text-[12px] xs:text-[14px]  gap-2 h-10"
        >
          <span className="demo-icon icon-filter w-[18px] h-[18px] text-[11px] flex items-center justify-center text-[#1C1B1F]"></span>{" "}
          {aemFilterData["filters"] ?? "Filters"}{" "}
          {pageFilters?.["recipes"]
            ? `(${pageFilters?.["recipes"]?.filters ?? ""})`
            : ""}
        </Button>
        <Button
          variant="outlneWhite"
          onClick={toggleSort}
          aria-label={heading}
          className="w-full md:w-auto border bg-brandWhite border-grey350 font-light text-[14px] 2xs:text-[12px] xs:text-[14px] gap-2 h-10"
        >
          <span className="demo-icon icon-swap w-[18px] h-[18px] text-[18px] flex items-center justify-center text-[#1C1B1F]"></span>
          {heading}
        </Button>
      </Box>
    </Box>
  );
};
export default ListHead;
