"use client";

import "@/styles/emblaShopSlider.css";
import "@/styles/emblaArticleSlider.css";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { Button } from "@dxp-feed/ui/Button";
import { SiteContainer } from "@/components/Container";
import { Select } from "@dxp-feed/ui/Select";
import { Tag } from "@dxp-feed/ui/Tag";
import useMediaQuery from "@/utils/hooks/useMediaQuery";

import CardGrid from "./CardGrid";
import {
  useAppDispatch,
  useAppSelector,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import { sortRecipe } from "@/utils/redux/readyForYou/readyForYou";
import { PageButton, PaginationCustom } from "./PaginationCustom";
import Loader from "@/components/Loader";
import Sorting from "./Sorting";
import FilterRF from "./Filter";
import Filters from "./Desktop/filters";
export default function OurProducts() {
  const [selectedFilter, setSelectedFilter]: Array<any> = useState([]);
  const [isSortVisible, setIsSortVisible] = useState(false);

  const openSort = () => {
    setIsSortVisible(true);
  };

  const closeSort = () => {
    setIsSortVisible(false);
  };
  const handleCloseFilter = () => {
    setIsUlVisible(false);
  };
  const [isUlVisible, setIsUlVisible] = useState(false);
  const windowWidth = useMediaQuery();
  const mediaScreen = (windowWidth ?? 0) <= 1023;
  const { recipes, sort } = useAppSelector(
    (state: any) => state.getReadyForYouDataSlice
  );
  const { layout, isLoading } = useAppSelector(
    (state: any) => state.getReadyForYouLayoutSlice ?? {}
  );
  const data = layout.columncontrol?.[":items"]?.["column-1"]?.[":items"];
  const filterData = data?.["sortandfilter"];
  const sortingOptionsMap =
    data?.["sortandfilter"]?.["sortingOptionsMap"] ?? {};
  const options: any =
    Object.keys(sortingOptionsMap)?.map((item: any) => ({
      optionname: sortingOptionsMap[item],
      optionval: item,
    })) ?? [];
  const dispatch = useAppDispatch();
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [selectedSort, setSelectedSort] = useState("newest-date");
  
  const totalPages = Math.ceil(
    recipes.filter((item: any) =>
      selectedFilter.length > 0
        ? selectedFilter.includes(item.readyForYouCategory[0])
        : true
    )?.length / itemsPerPage
  );
  const changePage = (newPage: number) => {
    if (newPage >= 0 && newPage < totalPages) {
      setCurrentPage(newPage);
    }
  };
  const paginationOptions = [
    { optionname: "10 / Page", optionval: "10" },
    { optionname: "12 / Page", optionval: "12" },
    { optionname: "15 / Page", optionval: "15" },
    { optionname: "20 / Page", optionval: "20" },
    { optionname: "50 / Page", optionval: "50" },
    { optionname: "100 / Page", optionval: "100" },
  ];

  const changeItemsPerPage = (value: string) => {
    setItemsPerPage(Number(value));
    setCurrentPage(0);
  };
  
  const filteredRecipes = useMemo(
    () =>
      recipes.filter((recipe: any) =>
        selectedFilter.length > 0
          ? recipe.readyForYouCategory?.some((category: string) =>
              selectedFilter.includes(category)
            )
          : true
      ),
    [recipes, selectedFilter]
  );

  
  useEffect(() => {
    changePage(0);
  }, [selectedFilter]);
  const hasDispatchedOnce = useRef(false);
  useEffect(() => {
    if (recipes?.length > 0 && !hasDispatchedOnce.current && isLoading) {
      if (!hasDispatchedOnce.current) {
        hasDispatchedOnce.current = true;
      }
      
      const sorting: string = sort != null ? sort : selectedSort;
      dispatch(sortRecipe({ sort: sorting, recipes }));
    }
  },[recipes]);
  return (
    <>
      {isLoading && (
        <Loader className="fixed inset-0 bg-[#fff] bg-opacity-70 z-[9999] flex items-center justify-center" />
      )}

      <Box className="col-12 px-6 2md:px-12 mb-6 bg-grey100 lg:hidden">
        {/* Mobile sorting view  */}
        <Box
          as="div"
          className="bg-grey100 filter-mobile 2md:bg-transparent  flex flex-col 2xs:flex-row w-full 2md:px-0 px-0 py-4 2lg:px-[24px] xs:py-[16px] 2md:py-4 gap-2  order-1 md:order-2 md:justify-start"
        >
          <Button
            variant="outlneWhite"
            onClick={() => setIsUlVisible((prev) => !prev)}
            className="w-full md:w-auto border bg-brandWhite border-grey350 text-[14px] gap-2 font-normal"
            aria-label={`Filters{" "}
            ${Array?.isArray(selectedFilter) &&
              selectedFilter.length > 0 &&
              "(" + selectedFilter.length + ")"}`}
          >
            <span className="demo-icon icon-filter w-[18px] h-[18px] text-[11px] flex items-center justify-center  text-black900"></span>
            Filters{" "}
            {Array?.isArray(selectedFilter) &&
              selectedFilter.length > 0 &&
              "(" + selectedFilter.length + ")"}
          </Button>

          <FilterRF
            isUlVisible={isUlVisible}
            close={handleCloseFilter}
            filterData={filterData}
            setSelectedFilter={setSelectedFilter}
            selectedFilter={selectedFilter}
          />
          <Button
            variant="outlneWhite"
            onClick={openSort}
            className="w-full md:w-auto border bg-brandWhite border-grey350 font-normal text-[14px] gap-2"
            aria-label={
              options.find((item: any) => item.optionval == selectedSort)
                ?.optionname
            }
          >
            <span className="demo-icon icon-swap w-[18px] h-[18px] text-[18px] flex items-center justify-center  text-black900"></span>
            {
              options.find((item: any) => item.optionval == selectedSort)
                ?.optionname
            }
          </Button>

          <Sorting
            options={options}
            onChange={(value: any) => {
              dispatch(sortRecipe({ sort: value, recipes: recipes }));
              setSelectedSort(value);
            }}
            selectedSort={selectedSort}
            isSortVisible={isSortVisible}
            setIsSortVisible={setIsSortVisible}
            closeSort={closeSort}
          />
        </Box>
      </Box>
      <SiteContainer className="w-full  mt-0 mb-6 2md:my-12">
        <Box>
          <Box as="div" className="flex lg:gap-[24px]">
            {!mediaScreen && (
              <Box className="lg:w-[250px] xl:w-[220px] mb-[38px]">
                {/* Sorting Section */}
                <Text as="div" className="flex flex-col gap-4 mb-4">
                  <Text as="h2" className="text-base font-semibold">
                    {data?.title?.text}
                  </Text>
                </Text>

                <Text as="div" className="flex flex-col gap-4">
                  <Text as="h3" className="font-semibold">
                    Sort
                  </Text>
                  <Text as="div">
                    <Select
                      options={options}
                      onChange={(value) => {
                        dispatch(sortRecipe({ sort: value, recipes: recipes }));
                      }}
                      defaultValue={sort != null ? sort : "newest-date"}
                      className="relative  [&>button>span]:text-base [&>button]:rounded-[4px]"
                    />
                  </Text>
                </Text>

                {/* Filters Section */}

                <Filters
                  filterData={filterData}
                  setSelectedFilter={setSelectedFilter}
                  selectedFilter={selectedFilter}
                />
              </Box>
            )}
            <Box
              as="div"
              className=" w-full lg:w-[calc(100%-250px)] xl:w-[calc(100%-220px)]"
            >
              <Box className="w-full">
                <Box className="full">
                  <Text className="font-normal text-brandBlack">
                    Showing results {filteredRecipes.length} of {recipes.length}
                  </Text>
                </Box>
                <Box
                  as="div"
                  className="mt-4 mb-6 flex gap-2 flex-wrap [&_button]:rounded text-sm"
                >
                  {selectedFilter.map((item: string) => (
                    <Tag
                      key={item}
                      variant="secondary"
                      className="p-2 flex gap-1 items-center   bg-[--grey150]"
                      onClick={() => {
                        setSelectedFilter((prev: Array<string>) =>
                          prev.filter((i: string) => item != i)
                        );
                      }}
                    >
                      <span> {item} </span>{" "}
                      <span className=" w-6 h-5 self-center mr-0 flex justify-center items-center icon-close flex-shrink"></span>
                    </Tag>
                  ))}
                </Box>
              </Box>
              {filteredRecipes.slice(
                currentPage * itemsPerPage,
                (currentPage + 1) * itemsPerPage
              ).length > 0 ? (
                <Box className="grid grid-cols-1  md:grid-cols-2 2lg:grid-cols-4 2xl:grid-cols-4 gap-6">
                  {filteredRecipes
                    .slice(
                      currentPage * itemsPerPage,
                      (currentPage + 1) * itemsPerPage
                    )
                    .map((item: any, index: number) => (
                      <CardGrid key={index + "ww"} item={item} /> // Passing each item as an array
                    ))}{" "}
                </Box>
              ) : (
                !isLoading && (
                  <Text as="h2" className="text-center pb-8">
                    More Ready for You recipes coming soon!
                  </Text>
                )
              )}

              {recipes.length > 0 && (
                <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 justify-center items-center w-full mt-6">
                  <div className="flex items-center gap-[24px]">
                    <PageButton
                      aria-label="Previous"
                      disabled={currentPage === 0}
                      onClick={() => changePage(currentPage - 1)}
                      label={
                        "icon-prev-arrow text-[12px] text-brandSecondary group-hover:text-brandWhite"
                      }
                    />
                    <PaginationCustom
                      pageNum={totalPages}
                      onPageChange={changePage}
                      currentPage={currentPage + 1}
                    />
                    <PageButton
                      aria-label="Next"
                      disabled={currentPage + 1 === totalPages}
                      onClick={() => changePage(currentPage + 1)}
                      label="icon-next-arrow text-[12px] text-brandSecondary group-hover:text-brandWhite"
                    />
                  </div>
                  <Select
                    aria-label={`Selected ${itemsPerPage} items per page`}
                    options={paginationOptions}
                    defaultValue={`${itemsPerPage}`}
                    onChange={changeItemsPerPage}
                    className="tab relative [&_button]:rounded-[4px]  [&_button]:text-brandBlack [&_span:last-child]:right-[14px] [&_button]:py-[4.5px] [&_button]:pl-[8px] [&_button]:pr-[36px] [&_li]:py-[4.5px] [&_li]:text-[14px]"
                  />
                </div>
              )}
            </Box>
          </Box>
        </Box>
      </SiteContainer>
    </>
  );
}
