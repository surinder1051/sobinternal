import { recipeModalData } from "@/utils/aemDefaultData";
import { FAVOURITES } from "@/utils/constant";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { Badge, Box, Checkbox, Separator, Text, Tooltip } from "@dxp-feed/ui";

const FavouriteListCard = ({
  favourite,
  selectedRecipeList,
  handleLabelClick,
}: {
  favourite: any;
  selectedRecipeList: any;
  handleLabelClick: (
    e: React.MouseEvent<HTMLInputElement>,
    favourite: any,
    type: number
  ) => void;
}) => {
  const { aemRecipeModelData: aemModalData } = useAppSelector(
    (state) => state.AemModalSlice
  );
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
  return (
    <Box as="div">
      <Text
        as="span"
        className={`flex items-center justify-between cursor-not-allowed bg-grey150 rounded-[8px]`}
      >
        <Text
          as="label"
          className="flex items-center text-[14px] cursor-not-allowed"
        >
          <Text
            as="span"
            className="w-10 3xs:w-12 h-12 flex items-center justify-center cursor-not-allowed"
          >
            <Checkbox disabled={true} checked={true} />
          </Text>
          <Text as="span">
            {`${favourite?.list_name || FAVOURITES} (${favourite?.recipes?.length ?? 0})`}
            {aemModalData?.default && (
              <Badge
                variant="secondary"
                className="ml-1 3xs:ml-3 bg-grey900 text-brandWhite font-normal rounded-md !text-[10px] 3xs:!text-[14px] py-[2px] px-[5px] 3xs:py-[6px] 3xs:px-3"
              >
                {aemModalData?.default}
              </Badge>
            )}
          </Text>
        </Text>
        <Box as="div" className="flex items-center justify-center">
          <Tooltip
            content={
              aemModalData?.favoriteToolTip ??
              recipeModalData[0]?.favoriteToolTip
            }
            direction="left"
            arrow
            className="w-[165px] 3xs:w-[220px] leading-[1.1] !text-[9px] 3xs:!text-[12px]"
          >
            <Text
              as="span"
              className="icon-sponsored text-brandBlack text-[18px] w-6 h-6"
            ></Text>
          </Tooltip>
          <Box as="div" className="w-12 h-12 flex items-center justify-center">
            <Text
              as="span"
              tabIndex={0}
              onClick={(e: React.MouseEvent<HTMLInputElement>) =>
                Uid ? handleLabelClick(e, favourite, 1) : null
              }
              onKeyDown={(e: any) =>
                e.key === "Enter" && handleLabelClick(e, favourite, 1)
              }
              className={
                favourite
                  ? `tab leftTab-${favourite?.id} icon-sidepanel cursor-pointer text-[24px] w-10 h-10 text-brandSecondary flex items-center justify-center ${selectedRecipeList?.id == favourite?.id && " bg-brandWhite rounded-[200px]"}`
                  : `icon-sidepanel text-[24px] w-10 h-10 text-brandSecondary flex items-center justify-center ${Uid && "cursor-pointer"}`
              }
            >
              <span className="sr-only">{`${favourite?.list_name || "Favourites"} (${favourite?.recipes?.length ?? 0}) Open My Recipe List `}</span>
            </Text>
          </Box>
        </Box>
      </Text>
      <Separator
        orientation="horizontal"
        className="bg-grey350 !h-[2px] my-3"
      />
    </Box>
  );
};
export default FavouriteListCard;
