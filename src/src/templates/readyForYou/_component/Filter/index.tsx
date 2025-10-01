import { Box } from "@dxp-feed/ui/Box";
import useMediaQuery from "@/utils/hooks/useMediaQuery";
import { RefObject, useRef } from "react";
import Filters from "../Desktop/filters";
import { Button } from "@dxp-feed/ui";

const FilterRF = ({
  isUlVisible = false,
  filterData,
  setSelectedFilter,
  selectedFilter,
  close,
}: any) => {
  const windowWidth = useMediaQuery();
  const mediaScreen = (windowWidth ?? 0) <= 1023;
  const bodyRef: RefObject<HTMLDivElement> = useRef(null);
  const showSidebarStyle =
    "left-0 visible delay-600 duration-700 z-[9999999] transition-all duration-300";
  const fixedLayoutStyle =
    "fixed bg-brandWhite right-0 bottom-0 top-0 w-full h-full overflow-auto invisible transition-all white right-0 w-full overflow-auto";
  return (
    <Box
      as="div"
      ref={bodyRef}
      style={{
        visibility: !mediaScreen || isUlVisible ? "visible" : "hidden",
      }}
      className={`flex flex-col ${
        mediaScreen ? fixedLayoutStyle : ""
      } ${mediaScreen && isUlVisible ? showSidebarStyle : ""} ${
        mediaScreen && !isUlVisible
          ? "left-full z-[-1] delay-600 duration-700"
          : ""
      }`}
    >
      <Button
        className="absolute right-[24px] top-[25px] flex cursor-pointer text-grey950 p-0 bg-transparent hover:bg-transparent focus:bg-transparent border-0"
        aria-label="Click for close sort"
        onClick={close}
      >
        <span className="icon-close text-body"></span>
      </Button>
      <Filters
        filterData={filterData}
        setSelectedFilter={setSelectedFilter}
        selectedFilter={selectedFilter}
      />
    </Box>
  );
};

export default FilterRF;
