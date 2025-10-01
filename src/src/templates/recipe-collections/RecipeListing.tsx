"use client";

import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { useState } from "react";

import RecipeCard from "./CollectionCard";
import {
  PageButton,
  PaginationCustom,
} from "../readyForYou/_component/PaginationCustom";
import { Button, Select } from "@dxp-feed/ui";
import { SiteContainer } from "@/components/Container";
import useMediaQuery from "@/utils/hooks/useMediaQuery";
import Sorting from "../readyForYou/_component/Sorting";

interface ArticleListingProps {
  text?: string;
  searchQuery?: string;
  isSearchPage?: boolean;
  description?: string;
  collectionData?: any;
  layoutData?: any;
}

const paginationOptions = [
  { optionname: "10 / Page", optionval: "10" },
  { optionname: "12 / Page", optionval: "12" },
  { optionname: "15 / Page", optionval: "15" },
  { optionname: "20 / Page", optionval: "20" },
  { optionname: "50 / Page", optionval: "50" },
  { optionname: "100 / Page", optionval: "100" },
];

const RecipeListing = ({ collectionData, layoutData }: ArticleListingProps) => {
  const sortingOptionsMap =
    layoutData?.["columncontrol"]?.[":items"]?.["column-1"]?.[":items"]
      ?.sortandfilter?.sortingOptionsMap;
  const options: any =
    Object.keys(sortingOptionsMap)?.map((item: any) => ({
      optionname: sortingOptionsMap[item],
      optionval: item,
    })) ?? [];
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [selectedSort, setSelectedSort] = useState("newest-date");
  const [isSortVisible, setIsSortVisible] = useState(false);

  const openSort = () => {
    setIsSortVisible(true);
  };
  const closeSort = () => {
    setIsSortVisible(false);
  };

  const sortedItems = [...collectionData].sort((a: any, b: any) => {
    if (selectedSort === "a-z") {
      return a.title.localeCompare(b.title);
    } else if (selectedSort === "z-a") {
      return b.title.localeCompare(a.title);
    } else if (selectedSort === "newest-date") {
      return (
        new Date(b.postDategmt).getTime() - new Date(a.postDategmt).getTime()
      );
    } else if (selectedSort === "oldest-date") {
      return (
        new Date(a.postDategmt).getTime() - new Date(b.postDategmt).getTime()
      );
    }
    return 0;
  });

  const collectionItems = sortedItems.slice(
    currentPage * itemsPerPage,
    currentPage * itemsPerPage + itemsPerPage
  );

  const totalPages = Math.ceil(sortedItems.length / itemsPerPage);

  const changePage = (newPage: number) => {
    if (newPage >= 0 && newPage < totalPages) {
      setCurrentPage(newPage);
    }
  };

  const changeItemsPerPage = (value: string) => {
    setItemsPerPage(Number(value));
    setCurrentPage(0);
  };

  const windowWidth = useMediaQuery();
  const mediaScreen = (windowWidth ?? 0) <= 1023;

  return (
    <>
      {mediaScreen && (
        <Box as="div" className="gap-6">
          <Text
            className="font-bold text-3xl font-sans mt-6 text-grey900 2md:!px-12 !px-6"
            as="h1"
          >
            {
              layoutData?.["columncontrol"]?.[":items"]?.["column-2"]?.[
                ":items"
              ]?.title?.text
            }
          </Text>

          <Box as="div" className="bg-[#f4f4f4] my-6">
            <SiteContainer className="w-full mt-0">
              <Button
                variant="outlineWhite"
                onClick={openSort}
                className="w-full my-6 md:w-auto border bg-brandWhite border-grey350 font-normal text-[14px] gap-2"
              >
                <span className="demo-icon icon-swap w-[18px] h-[18px] text-[18px] flex items-center justify-center text-black900"></span>
                {
                  options.find((item: any) => item.optionval === selectedSort)
                    ?.optionname
                }
              </Button>

              <Sorting
                options={options}
                onChange={(value: any) => {
                  setSelectedSort(value);
                  setCurrentPage(0);
                }}
                selectedSort={selectedSort}
                isSortVisible={isSortVisible}
                setIsSortVisible={setIsSortVisible}
                closeSort={closeSort}
              />
            </SiteContainer>
          </Box>
        </Box>
      )}

      <SiteContainer className="w-full mt-0 mb-6 lg:mt-6 lg:mb-12">
        <Box>
          <Box as="div" className="flex flex-col lg:gap-[24px]">
            {!mediaScreen && (
              <Box className="lg:w-[250px] xl:w-[220px]">
                <Text as="div" className="flex flex-col gap-4">
                  <Text as="div">
                    <Select
                      selectAriaLabel="Sorting"
                      options={options}
                      onChange={(value) => {
                        setSelectedSort(value);
                        setCurrentPage(0);
                      }}
                      defaultValue="newest-date"
                      className="relative [&>button>span]:text-base [&>button]:rounded-[4px] [&>button>span]:text-grey900"
                    />
                  </Text>
                </Text>
                <Text
                  className="font-bold text-3xl font-sans mt-6 text-grey900"
                  as="h1"
                >
                  {
                    layoutData?.["columncontrol"]?.[":items"]?.["column-2"]?.[
                      ":items"
                    ]?.title?.text
                  }
                </Text>
              </Box>
            )}
            <Box as="div" className="articleMain">
              <Box as="div">
                <RecipeCard data={collectionItems ?? []} />
              </Box>
              {Array.isArray(collectionData) && collectionData.length > 0 && (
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
                    selectAriaLabel={`Selected ${itemsPerPage} items per page`}
                    options={paginationOptions}
                    defaultValue={`${itemsPerPage}`}
                    onChange={changeItemsPerPage}
                    className="tab relative [&_button]:rounded-[4px] [&_button]:text-brandBlack [&_span:last-child]:right-[14px] [&_button]:py-[4.5px] [&_button]:pl-[8px] [&_button]:pr-[36px] [&_li]:py-[4.5px] [&_li]:text-[14px]"
                  />
                </div>
              )}
            </Box>
          </Box>
        </Box>
      </SiteContainer>
    </>
  );
};

export default RecipeListing;
