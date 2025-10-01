"use client";

import React, { useEffect, useState } from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Select } from "@dxp-feed/ui/Select";
import VideoModal from "./videoModal";
import VideoCard from "./videoCard";
import Filters from "./Filters";
import { Text } from "@dxp-feed/ui/Text";
import { useSearchParams } from "next/navigation";
import { createSlug, RenderHTML } from "@/helpers/ServerFuncytions";

const SortVideos = (value: any, videos: any) => {
  if (value === "a-z") {
    return videos.sort((a: any, b: any) => a.name.localeCompare(b.name));
  } else if (value === "z-a") {
    return videos.sort((a: any, b: any) => b.name.localeCompare(a.name));
  } else if (value == "newest-date") {
    return videos.sort(
      (a: any, b: any) =>
        new Date(b.postDategmt).getTime() - new Date(a.postDategmt).getTime()
    );
  } else if (value == "oldest-date") {
    return videos.sort(
      (a: any, b: any) =>
        new Date(a.postDategmt).getTime() - new Date(b.postDategmt).getTime()
    );
  }
  return videos;
};

const VideosClient: React.FC<any> = ({ videoData, aemData }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVideoUrl, setSelectedVideoUrl] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(12);
  const [sorting, setSorting] = useState("Newest Date");
  const [filters, setFilters] = useState({ startDate: null, endDate: null });
  const [sortedVideos, setSortedVideos] = useState(() =>
    SortVideos("newest-date", [...videoData])
  );
  const searchParams = useSearchParams();
  const videoSlug = searchParams.get("v");

  const onFilterChange = (value: any) => {
    setFilters(value);
  };

  useEffect(() => {
    if (videoSlug) {
      const changedSlug = videoSlug.replace(/\//g, "");
      const filterSlugVideo = sortedVideos?.find(
        (item: any) => changedSlug === createSlug(item?.name)
      );
      if (filterSlugVideo) {
        setSelectedVideoUrl(filterSlugVideo?.videourl);
        setIsModalOpen(true);
      }
    }
  }, [videoSlug]);

  const onSortChange = (value: any) => {
    setSorting(value);
    setSortedVideos(SortVideos(value, [...videoData]));
  };
  const filteredVideos = sortedVideos.filter((video: any) => {
    const videoPostDate = new Date(video.postDategmt);
    const videoDateOnly = new Date(
      videoPostDate.getFullYear(),
      videoPostDate.getMonth(),
      videoPostDate.getDate()
    ).getTime();

    const startDate = filters?.startDate ? new Date(filters.startDate) : null;
    const startDateOnly = startDate
      ? new Date(
          startDate.getFullYear(),
          startDate.getMonth(),
          startDate.getDate()
        ).getTime()
      : null;

    const endDate = filters?.endDate ? new Date(filters.endDate) : null;
    const endDateOnly = endDate
      ? new Date(
          endDate.getFullYear(),
          endDate.getMonth(),
          endDate.getDate()
        ).getTime()
      : null;
    const isAfterStartDate = startDateOnly
      ? videoDateOnly >= startDateOnly
      : true;
    const isBeforeEndDate = endDateOnly ? videoDateOnly <= endDateOnly : true;
    return isAfterStartDate && isBeforeEndDate;
  });

  const totalPages = Math.ceil(filteredVideos?.length / itemsPerPage);

  const paginatedVideos = filteredVideos.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  const handleVideoClick = (videoUrl: string) => {
    setSelectedVideoUrl(videoUrl);
    setIsModalOpen(true);
  };

  const changePage = (newPage: number) => {
    if (newPage >= 0 && newPage < totalPages) {
      setCurrentPage(newPage);
      window.scrollTo(0, 0);
    }
  };

  const changeItemsPerPage = (value: string) => {
    setItemsPerPage(Number(value));
    setCurrentPage(0);
  };

  const paginationOptions = [
    { optionname: "10 / Page", optionval: "10" },
    { optionname: "12 / Page", optionval: "12" },
    { optionname: "15 / Page", optionval: "15" },
    { optionname: "20 / Page", optionval: "20" },
    { optionname: "50 / Page", optionval: "50" },
    { optionname: "100 / Page", optionval: "100" },
  ];
  return (
    <>
      <Filters
        sorting={sorting}
        onSortChange={onSortChange}
        onFilterChange={onFilterChange}
      />
      <Box className="mb-6 mt-2">
        <Text as="h1" className="font-sans text-3xl text-brandBlack mb-2">
          {aemData?.sectionheadinglink?.heading}
        </Text>
        <Box as="div" className="[&>p]:text-base [&>p]:text-brandBlack">
          {RenderHTML(aemData?.sectionheadinglink?.description)}
        </Box>
      </Box>
      {paginatedVideos.length > 0 ? (
        <Box className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {paginatedVideos.map((video: any) => (
            <VideoCard
              key={video.id}
              videoSlug={createSlug(video?.name)}
              video={video}
              onClick={handleVideoClick}
            />
          ))}
        </Box>
      ) : (
        <Text as="h3" className="text-bold text-center py-6 font-sans text-3xl">
          No Video Found
        </Text>
      )}
      <VideoModal
        isModalOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
        videoUrl={selectedVideoUrl || ""}
      />
      {filteredVideos.length > 0 && (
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
            className="tab relative [&_button]:rounded-[4px] [&_button]:text-brandBlack [&_span:last-child]:right-[14px] [&_button]:py-[4.5px] [&_button]:pl-[8px] [&_button]:pr-[36px] [&_li]:py-[4.5px] [&_li]:text-[14px]"
          />
        </div>
      )}
    </>
  );
};

const PaginationCustom = ({
  currentPage,
  numberOfPagesNextToActivePage = 1,
  pageNum,
  onPageChange,
}: any) => {
  const range = [],
    rangeWithEllipsis: JSX.Element[] = [],
    last = pageNum,
    left = currentPage - numberOfPagesNextToActivePage,
    right = currentPage + numberOfPagesNextToActivePage + 1;

  for (let i = 1; i <= last; i++) {
    if (i === 1 || i === last || (i >= left && i < right)) {
      range.push(i);
    }
  }

  let l: number | undefined = undefined;
  for (const i of range) {
    if (l && i - l !== 1) {
      rangeWithEllipsis.push(
        <li key={-1} className="pageElli list-none">
          <span className="text-[12px]">...</span>
        </li>
      );
    }
    rangeWithEllipsis.push(
      <li
        key={i}
        className="ais-Pagination-item flex items-center justify-center list-none"
      >
        <button
          className="cursor-pointer text-[12px] ais-Pagination-item--page ais-Pagination-item--selected [&[data-state=true]]:font-bold"
          data-state={currentPage === i}
          onClick={() => onPageChange(i - 1)}
          aria-label={i.toString()}
        >
          {i}
        </button>
      </li>
    );
    l = i;
  }
  return <>{rangeWithEllipsis}</>;
};

const PageButton = ({
  label,
  disabled,
  onClick,
  ...rest
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
}) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (onClick) {
      onClick(); // Ensure the onClick function executes
    }
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 0);
  };

  return (
    <Box as="div" className="py-1 px-2">
      <button
        {...rest}
        type="button"
        disabled={disabled}
        className={`border border-brandSecondary w-10 h-10 px-4 py-2 rounded-[200px] flex items-center justify-center group hover:bg-brandSecondary ${
          disabled
            ? "cursor-not-allowed opacity-50"
            : "cursor-pointer opacity-100"
        }`}
        onClick={handleClick}
      >
        <span className={label}></span>
      </button>
    </Box>
  );
};

export default VideosClient;
