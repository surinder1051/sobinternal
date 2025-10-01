"use client";
import { Product } from "@/utils/types/product";
import {
  useState,
  useEffect,
  useAppSelector,
  useCallback,
} from "@/utils/hooks/reactUseCustomHooks";
import { Box } from "@dxp-feed/ui/Box";
import { Button } from "@dxp-feed/ui/Button";
import {
  analyticsAddToFavouriteEventAfterSearch,
  analyticsAddToFavouriteEventBeforeSearch,
} from "@/services/algolia/analytics";
import { algoliaConfig } from "@/services/algolia/config";
import useInteractionEventAnalytics from "@/utils/hooks/useInteractionEventAnalytics";
 
interface Props {
  className?: string;
  textClassName?: string;
  onFavoriteToggle?: (isFavorite?: boolean, itemData?: Product) => void;
  itemDetail?: Product;
  isUserLoggedOut?: boolean;
  favouriteStatus?: boolean;
  unFavourite?: string;
  disabled?: boolean;
}
 
const FavoriteButton: React.FC<Props> = ({
  className = "",
  textClassName = "",
  onFavoriteToggle,
  itemDetail,
  isUserLoggedOut,
  favouriteStatus,
  disabled,
}) => {
  const [isFavorite, setIsFavorite] = useState<boolean>(false);
  const [isFavoriteStatus, setIsFavoriteStatus] = useState(favouriteStatus);
  const [isTouched, setIsTouched] = useState(false); // New state for touch handling
  const { productDetail }: any = useAppSelector(
    (state) => state?.getProductDetailsDataSlice
  );
 
  const heartButtonIcon =
    isFavoriteStatus  ? "icon-filled-heart" : "icon-heart";
  const heartButtonText =
    isFavoriteStatus 
    ? productDetail?.items?.[0]?.removeFromFavouriteCta ||  "Remove favourite"
     : productDetail?.items?.[0]?.addToFavouriteCta ||  "Add to favourite"

  const handleEvent = useInteractionEventAnalytics();
 
  const handleAddToFavouriteAlgoliaEvent = () => {
    handleEvent({
      id: String(itemDetail?.objectID),
      type: "products",
      eventType: "addToFavourite",
    });
  };
 
  const toggleFavorite = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.stopPropagation();
    e.preventDefault();
    if (isUserLoggedOut) {
      if (onFavoriteToggle && itemDetail) {
        onFavoriteToggle(false, itemDetail);
      }
    } else {
      setIsFavorite((prev) => {
        const newFavoriteState = !prev;
        if (onFavoriteToggle && itemDetail) {
          onFavoriteToggle(newFavoriteState, itemDetail);
        }
        if (newFavoriteState && itemDetail) {
          handleAddToFavouriteAlgoliaEvent();
        }
        return newFavoriteState;
      });
      setIsFavoriteStatus((prev) => {
        const newFavoriteState = !prev;
        favouriteStatus = !prev;
        setIsFavoriteStatus(newFavoriteState);
        return newFavoriteState;
      });
    }
  };

  useEffect(() => {
    setIsFavoriteStatus(favouriteStatus);
  }, [favouriteStatus, disabled]);

  // Touch handlers
    const handleTouchStart = useCallback(() => {
      setIsTouched(true);
    }, []);
  
    const handleTouchEnd = useCallback(() => {
      setTimeout(() => {
        setIsTouched(false);
      }, 2000); // Collapse after 2 seconds
    }, []);
    
  return (
    <Button
      onClick={toggleFavorite}
      aria-label={heartButtonText}
      disabled={disabled}
      className={`${className} ${
        disabled ? "cursor-not-allowed opacity-60" : `${isTouched && isFavoriteStatus ? "w-44" : "w-[165px]"} ${isFavoriteStatus ? "hover:w-44 focus:w-44" : "hover:w-[165px] focus:w-[165px]" }`
      } ${
        isFavorite ? "w-10" : "w-10"
      } group !px-0 z-[1] !bg-brandWhite flex items-center border rounded-full overflow-hidden transition-[width] duration-500 ease-out relative [&:before]:hidden text-brandSecondary max-lg:max-w-[40px] min-w-10 min-h-10 h-10 [clip-path:view-box]`}
      type="button"
      variant="primary"
      id={`favorite_button_${itemDetail?.objectID}`}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <Box
        as="div"
        className="flex items-center h-full max-lg:hidden flex-1 min-w-0  -z-[2]"
      >
        <div
          className={`${textClassName} whitespace-nowrap text-[14px] pl-2 pr-1 transition-all duration-300 delay-75 ease-out ${
            isFavorite 
              ? "opacity-100 translate-x-0" 
              : "opacity-0 translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:delay-150 group-focus:opacity-100 group-focus:translate-x-0 group-focus:delay-150"
          }`}
        >
          {heartButtonText}
        </div>
      </Box>
      <Box
        as="span"
        className={`${heartButtonIcon} flex-shrink-0 min-w-10 w-10 h-10 bg-brandWhite text-xl flex items-center justify-center relative overflow-hidden -z-[1]`}
      ></Box>
    </Button>
  );
};
export default FavoriteButton;
