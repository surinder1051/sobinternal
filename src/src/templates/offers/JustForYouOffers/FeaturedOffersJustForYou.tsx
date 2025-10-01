import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import {
  useAppSelector,
  useEffect,
  useRef,
  useState,
} from "@/utils/hooks/reactUseCustomHooks";
import FeaturedOffersCard from "../_components/JustForYouCards/FeaturedOffersCard";
import { dataLayerProductViewList } from "@/helpers/dataLayer";
import { usePagination } from "@dxp-feed/algolia";
import FeaturedOffersSlider from "./featuredOffersSlider";
import { removeEmptyElements } from "@/utils/cleanHTML";
import { Button } from "@dxp-feed/ui";

export interface ITabListOptions {
  title: string;
  description: string
}

export const extractTextFromHTML = (htmlString: string): string => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, 'text/html');
  const pTag = doc.querySelector('p');
  return pTag?.textContent?.trim() ?? '';
};


export default function FeaturedOffersJustForYou({
  filteredOffers,
  addedToListOffers,
  openDialog,
  isHash,
  aemData,
  showFiltersInMobileScreen,
  setShowFiltersInMobileScreen,
  setShowSortDialog
}: any) {
  const firstCardRef = useRef<HTMLDivElement | null>(null); // Create ref for first card
  const [titleDescription, setTitleDescription] = useState<ITabListOptions>({ description: "", title: "" });

  useEffect(() => {
    // Set focus to the first card after the component mounts
    if (firstCardRef.current) {
      firstCardRef.current.focus();
    }
  }, []); // Empty dependency array ensures it runs once after mount

  const { currentRefinement } = usePagination();

  useEffect(() => {
    // Reset tracking when refinement changes
    setVisibleItems(new Set());
    setPendingItems(new Set());
    setIsAllOffersCapture(false);
    setLastSentItems(new Set());
  }, [currentRefinement]);

  const [visibleItems, setVisibleItems] = useState<Set<string>>(new Set());
  const [pendingItems, setPendingItems] = useState<Set<string>>(new Set());
  const [isAllOffersCapture, setIsAllOffersCapture] = useState(false);
  const [lastSentItems, setLastSentItems] = useState<Set<string>>(new Set());
  const managementListData: any = useAppSelector(
    (state) => state?.manageListSlice
  );

  const handleVisibilityChange = (item: any, isVisible: boolean) => {
    const itemString = JSON.stringify(item);

    if (isAllOffersCapture) return;

    if (isVisible) {
      setVisibleItems((prev) => {
        const newVisible = new Set(prev);
        newVisible.add(itemString);
        return newVisible;
      });
      setPendingItems((prev) => {
        const newPending = new Set(prev);
        newPending.delete(itemString);
        return newPending;
      });
    } else {
      setPendingItems((prev) => {
        const newPending = new Set(prev);
        newPending.add(itemString);
        return newPending;
      });
      setVisibleItems((prev) => {
        const newVisible = new Set(prev);
        newVisible.delete(itemString);
        return newVisible;
      });
    }
  };

  useEffect(() => {
    if (isAllOffersCapture || visibleItems.size === 0) return;
    const newItems = new Set(
      [...visibleItems].filter((x) => !lastSentItems.has(x))
    );
    const alreadySentCount = lastSentItems.size;
    if (newItems.size > 0) {
      const products = Array.from(newItems).map((item, index: number) => {
        const parsed = JSON.parse(item);
        const { item_name } = parsed;
        const parsedItemName = removeEmptyElements(item_name);

        return {
          ...parsed,
          item_name: parsedItemName,
          index: alreadySentCount + index + 1,
          item_list_name: "Personalized Offers",
          item_list_id: "5",
        };
      });
      dataLayerProductViewList({
        event: "view_item_list",
        ecommerce: {
          item_list_name: "Personalized Offers",
          item_list_id: "5",
          items: products,
        },
      });
      setLastSentItems((prev) => new Set([...prev, ...newItems]));
    }
    if (visibleItems.size === filteredOffers?.length) {
      setIsAllOffersCapture(true);
    }
  }, [visibleItems, isAllOffersCapture, filteredOffers?.length, lastSentItems]);

  const favouriteList: any = useAppSelector(
    (state) => state?.favouriteProductSlice
  );

  useEffect(() => {
    const tabItems = aemData?.[":items"]?.["root"]?.[":items"]?.["container"]?.[":items"]?.["container"]?.[":items"]?.["offertabs"]?.[":items"]?.["item_1743443068456"]?.[":items"]?.["columncontrol_copy_c"]?.[":items"]?.["column-2"]?.[":items"];
    const options = {
      title: tabItems?.["title"]?.["text"] ?? "Loaded Featured Offers",
      description: tabItems?.["text"]?.["text"] ? extractTextFromHTML(tabItems?.["text"]?.["text"]) : "This week’s activated featured offers"
    };
    setTitleDescription(options as ITabListOptions);
  }, [aemData])

  return (
    <Box as="div" className="p-0 pt-4">
      <Box className="flex gap-0 2xs:gap-2  flex-col 2xs:flex-row justify-between">
        <Box className="flex flex-col justify-between">
          <Text
            as="h2"
            className="font-bold mb-0 lg:mb-1 block text-2xl font-sans"
          >
            {titleDescription?.title}
          </Text>

          <Text as="span" className="mb-3 md:mb-4 lg:mb-6 block text-base">
            {titleDescription?.description}
          </Text>
        </Box>
        <Box className="flex gap-2 lg:hidden items-end justify-end mb-3 xs:mb-3 md:mb-4 lg:mb-0">
          <Button
            variant="outlneWhite"
            onClick={() => setShowFiltersInMobileScreen(true)}
            // aria-label={`Filters ${filter.length > 0 && `(${filter.length})`}`}
            className="h-10 w-10 border bg-brandWhite border-grey350 font-light text-sm 2xs:text-body gap-1 2xs:gap-2">
            <Text
              as="span"
              className="icon-filter w-[18px] h-3 text-[12px] 2xs:w-[24px] 2xs:h-3 2xs:text-[12px] flex items-center justify-center text-grey950 mr-[4px]"
            >

            </Text>

          </Button>
          <Button
            variant="outlneWhite"
            onClick={() => setShowSortDialog(true)}
            // aria-label={getCurrentSortDisplayName()}
            className="h-10 w-10  border bg-brandWhite border-grey350 font-light text-[14px] gap-2 "
          >
            <Text
              as="span" className="demo-icon icon-swap w-[18px] h-[18px] text-[18px] flex items-center justify-center text-[#1C1B1F]"></Text>
          </Button>
        </Box>
      </Box>

      {filteredOffers?.length > 0 ? (
        <Box as="div" className="">

          {filteredOffers?.length > 0 &&
            <FeaturedOffersSlider
              headingParam={titleDescription?.title}
              activeOffers={filteredOffers}
              openDialog={openDialog}
              onVisibilityChange={handleVisibilityChange}
              addedToListOffers={addedToListOffers}
              isHash={isHash}
            />}
        </Box>
      ) : (
        <Text
          as="div"
          className="text-center text-gray-600 text-lg font-semibold py-12"
        >
          No offers available.
        </Text>
      )}
    </Box>
  );
}
