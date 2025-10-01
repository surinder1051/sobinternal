"use client";

import { useEffect, useState } from "@/utils/hooks/reactUseCustomHooks";
import { usePagination } from "@dxp-feed/algolia";
import { Button } from "@dxp-feed/ui";
import { Box } from "@dxp-feed/ui/Box";
import { usePathname, useSearchParams } from "next/navigation";
import { ButtonHTMLAttributes } from "react";

interface LoadMoreOfferAlgoliaProps {
  changeItemPerPage: (val: string) => void;
  itemPerPage: number;
}

export default function LoadMoreOfferAlgolia({
  changeItemPerPage,
  itemPerPage,
}: Readonly<LoadMoreOfferAlgoliaProps>) {
  const {
    nbPages: totalSize,
    currentRefinement,
    refine,
    nbHits,
  } = usePagination();
  const searchParams = useSearchParams();
  const currentTab = searchParams.get("tab");
  const [currentPage, setCurrentPage] = useState(currentRefinement);
  const pageFromQuery = searchParams.get("page");
  const pathname = usePathname();
  const [hasMore, setHasMore] = useState(true);

  const loadMore = () => {
    const nextPage = currentPage + 1;
    if (nextPage < totalSize) {
      setCurrentPage(nextPage);
      refine(nextPage);
      if (nextPage + 1 >= totalSize) {
        setHasMore(false);
      }
    } else {
      setHasMore(false);
    }
  };

  useEffect(() => {
    setCurrentPage(0);
    refine(0);
    setHasMore(totalSize > 1); // Reset hasMore when tab changes
  }, [currentTab, refine, totalSize]);

  useEffect(() => {
    // setItemsPerPage(itemPerPage);
    setCurrentPage(currentRefinement);
    setHasMore(currentRefinement + 1 < totalSize); // Update hasMore when items per page changes
  }, [itemPerPage, currentRefinement, totalSize]);

  useEffect(() => {
    const itemsPerPageQuery = searchParams.get("itemsPerPage");
    let shouldSkipPageHandling = false;

    if (itemsPerPageQuery) {
      const perPage = parseInt(itemsPerPageQuery, 10);
      if (!isNaN(perPage)) {
        // setItemsPerPage(perPage);
        changeItemPerPage(itemsPerPageQuery);
      }
    }

    if (!shouldSkipPageHandling && pageFromQuery) {
      const pageNumber = parseInt(pageFromQuery, 10);
      if (!isNaN(pageNumber) && pageNumber <= totalSize && pageNumber > 0) {
        refine(pageNumber - 1);
        setCurrentPage(pageNumber - 1);
        setHasMore(pageNumber < totalSize);
      } else if (!isNaN(pageNumber) && pageNumber < 1) {
        refine(0);
        setCurrentPage(0);
        setHasMore(totalSize > 1);
      } else if (
        !isNaN(pageNumber) &&
        pageNumber > totalSize &&
        totalSize != 0 &&
        pathname !== "/"
      ) {
        refine(totalSize - 1);
        setCurrentPage(totalSize - 1);
        setHasMore(false);
      }
    }
  }, [searchParams, refine, totalSize]);

  return (
    <>
      {nbHits ? (
        <div className="flex flex-col gap-4 justify-center items-center w-[100%] mt-8">
          {hasMore && <LoadMoreButton onClick={loadMore} disabled={!hasMore} />}
        </div>
      ) : null}
    </>
  );
}

const LoadMoreButton = (props: ButtonHTMLAttributes<HTMLButtonElement>) => {
  const { disabled, ...rest } = props;
  return (
    <Box as="div" className="py-1 px-2">
      <Button
        variant="outline"
        {...rest}
        disabled={disabled}
        aria-label="Load More"
        className={`font-normal !text-body py-2.5  px-6 md:w-auto w-full flex-1 md:flex-auto  md:max-w-max ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:bg-brandSecondaryDark"}`}
      >
        Load More
      </Button>
    </Box>
  );
};