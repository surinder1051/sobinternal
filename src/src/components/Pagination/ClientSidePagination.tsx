"use client"
import { Button, Select, Text } from "@dxp-feed/ui";
import React from "react";

interface PaginationProps {
  totalRecords: number;
  recordsPerPage: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  onRecordsPerPageChange: (size: number) => void;
}

const ClientSidePagination: React.FC<PaginationProps> = ({
  totalRecords,
  recordsPerPage,
  currentPage,
  onPageChange,
  onRecordsPerPageChange
}) => {
  const option = [
    { optionname: "10 / Page", optionval: "10" },
    { optionname: "12 / Page", optionval: "12" },
    { optionname: "15 / Page", optionval: "15" },
    { optionname: "20 / Page", optionval: "20" },
    { optionname: "50 / Page", optionval: "50" },
    { optionname: "100 / Page", optionval: "100" },
  ];
  const totalPages = Math.ceil(totalRecords / recordsPerPage) || 1;

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible + 2) {
      // Show all pages if total is small enough
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      let startPage: number;
      let endPage: number;

      if (currentPage <= 3) {
        // Near the beginning
        startPage = 2;
        endPage = Math.min(maxVisible, totalPages - 1);
      } else if (currentPage >= totalPages - 2) {
        // Near the end
        startPage = Math.max(totalPages - maxVisible + 1, 2);
        endPage = totalPages - 1;
      } else {
        // In the middle
        startPage = currentPage - 1;
        endPage = currentPage + 1;
      }

      // Add ellipsis before start if needed
      if (startPage > 2) {
        pages.push("...");
      }

      // Add the middle pages
      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }

      // Add ellipsis after end if needed
      if (endPage < totalPages - 1) {
        pages.push("...");
      }

      // Always show last page (if not already included)
      if (totalPages > 1) {
        pages.push(totalPages);
      }
    }

    return pages;
  };
  const changePage = (value: string) => {
    const newRecordsPerPage = Number(value);
    const firstRecordIndex = (currentPage - 1) * recordsPerPage;
    const newPage = Math.ceil((firstRecordIndex + 1) / newRecordsPerPage);
    onRecordsPerPageChange(newRecordsPerPage);
    onPageChange(newPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <div className="flex items-center gap-2  max-lg:mt-1 max-lg:justify-center max-lg:mb-5 max-lg:w-full">
      {/* Prev Button */}
      <Button
        variant="outline"
        aria-label="Previous Arrow"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className={`group-hover:text-white [&[disabled]]:cursor-not-allowed [&[disabled]]:text-brandBlack border border-brandSecondary  min-w-10 min-h-10 max-w-10 max-h-10 px-4 py-2 rounded-[200px] flex items-center justify-center p-20px ${currentPage === 1 ? "cursor-not-allowed !border-[#e3e3e3]" : "cursor-pointer opacity-100 hover:bg-brandSecondary hover:text-brandWhite"}`}
      >
        <Text as="span" className="icon-prev-arrow text-sm group-hover:text-brandWhite"></Text>
      </Button>

      {/* Page Numbers */}
      {getPageNumbers().map((page, idx) =>
        typeof page === "string" ? (
          <span key={`ellipsis-${idx}`} className="px-2 text-brandBlack">
            ...
          </span>
        ) : (
          <Button
            key={page}
            variant="icon"
            className={`px-3 py-1 min-w-8 min-h-8 max-w-8 max-h-8 ${
              page === currentPage 
                ? "font-bold bg-transparent text-brandBlack" 
                : "font-normal bg-transparent hover:bg-transparent"
            }`}
            onClick={() => onPageChange(page)}
          >
            {page}
          </Button>
        )
      )}

      {/* Next Button */}
      <Button
        aria-label="Next Arrow"
        variant="outline"
        disabled={currentPage === totalPages || totalPages === 0}
        onClick={() => onPageChange(currentPage + 1)}
        className={`group-hover:text-white [&[disabled]]:cursor-not-allowed [&[disabled]]:text-brandBlack border border-brandSecondary min-w-10 min-h-10 max-w-10 max-h-10 px-4 py-2 rounded-[200px] flex items-center justify-center p-20px ${currentPage === totalPages || totalPages === 0 ? "cursor-not-allowed !border-[#e3e3e3]" : "cursor-pointer opacity-100 hover:bg-brandSecondary hover:text-brandWhite"}`}
      > 
        <Text as="span" className="icon-next-arrow group-hover:text-brandWhite text-sm"></Text>
      </Button>
      </div>
      {/* Records Per Page Dropdown */}
      <Select
        defaultValue={recordsPerPage.toString()}
        onChange={changePage}
        className="ml-4 py-1 rounded cursor-pointer px-3"
        options={option}
        selectAriaLabel={` ${recordsPerPage} / page `}
      />
    </div>
  );
};

export default ClientSidePagination;