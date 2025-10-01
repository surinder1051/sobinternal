import { Dispatch } from "redux";
import { setPageIndex } from "@/utils/redux/storeLocator";

interface HandleScrollPaginationParams {
  scrollRef: React.RefObject<HTMLElement>;
  dispatch: Dispatch; // Use Redux's Dispatch type
  pageIndex: number; // Current page index from Redux store
  setPageIndexStatus: React.Dispatch<React.SetStateAction<boolean>>;
}

export const handleScrollPagination = ({
  scrollRef,
  dispatch,
  pageIndex,
  setPageIndexStatus,
}: HandleScrollPaginationParams): any => {
  let lastScrollTop = 0; // Tracks the last scroll position
  let isPageIndexUpdating = false; // Flag to prevent multiple updates
  let currentPageIndex = pageIndex; // Initialize with the Redux pageIndex value
  let triggeredOnce = false; // Flag to ensure pagination only triggers once

  const threshold = 5; // Pixel distance from the bottom to trigger pagination
  const debounceDelay = 200; // Delay in ms before triggering updates (debouncing)

  /**
   * Handles the scroll event and determines if the page index should update.
   */
  const handleScroll = () => {
    if (!scrollRef.current || isPageIndexUpdating) return; // Ensure scrollRef is valid and no ongoing update

    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;

    // Check if the user is near the bottom of the container
    const isAtBottom = scrollTop + clientHeight >= scrollHeight - threshold;

    // Detect if the user is scrolling down
    const isScrollingDown = scrollTop > lastScrollTop;

    // Trigger pagination only if scrolling down and near the bottom
    if (isScrollingDown && isAtBottom && !triggeredOnce) {
      triggeredOnce = true; // Mark that pagination has been triggered
      isPageIndexUpdating = true; // Block further updates

      // Set a timeout to debounce the update
      setTimeout(() => {
        currentPageIndex += 1; // Increment the page index
        dispatch(setPageIndex(currentPageIndex)); // Dispatch the new page index to Redux

        // Update pageIndexStatus only after updating the pageIndex
        setPageIndexStatus((prev) => !prev);

        // Reset after update
        isPageIndexUpdating = false;
      }, debounceDelay); // Debounce to avoid rapid triggers
    }

    // Update the last scroll position
    lastScrollTop = scrollTop;
  };

  // Attach the scroll event listener to the scrollable element
  if (scrollRef.current) {
    scrollRef.current.addEventListener("scroll", handleScroll);
  }

  // Return the cleanup function that removes the event listener when the component unmounts
  return () => {
    if (scrollRef.current) {
      scrollRef.current.removeEventListener("scroll", handleScroll); // Remove the scroll listener
    }
  };
};
