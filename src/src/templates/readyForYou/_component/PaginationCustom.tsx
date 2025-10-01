import { Box } from "@dxp-feed/ui/Box";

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
        <li key={`ellipsis-${i}`} className="pageElli list-none">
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
          aria-label={i.toString()}
          onClick={() => {
            onPageChange(i - 1);
            window.scrollTo(0, 0);
          }}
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
      onClick();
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
        aria-label={label}
        onClick={handleClick}
      >
        <span className={label}></span>
      </button>
    </Box>
  );
};

export { PaginationCustom, PageButton };
