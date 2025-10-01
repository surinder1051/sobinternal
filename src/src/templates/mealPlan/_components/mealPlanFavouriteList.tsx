import React from "react";
import { FAVOURITES } from "@/utils/constant";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { Badge, Box, Text } from "@dxp-feed/ui";

const MealPlanFavouriteList = ({
  favourite,
  handleLabelClick,
  recipeList,
}: {
  favourite: any;
  recipeList: any;
  handleLabelClick: (e: any, favourite: any, type: number) => void;
}) => {
  const { aemRecipeModelData: aemModalData } = useAppSelector(
    (state) => state.AemModalSlice
  );
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
  return (
    <React.Fragment key={"my-recipe"}>
      <Box className="flex justify-between pl-4">
        <Text
          as="span"
          className="flex items-center justify-between text-[14px]"
        >
          {`${favourite?.list_name || FAVOURITES} (${favourite?.recipes?.length ?? 0})`}
          {aemModalData?.default && (
            <Badge
              variant="secondary"
              className="ml-3 bg-[rgba(122, 122, 122, 0.12)] rounded-md !text-[14px] font-normal py-[6px] px-2 bg-grey900"
            >
              {aemModalData?.default}
            </Badge>
          )}
        </Text>
        <Box
          as="div"
          className={`${
            favourite?.recipes?.length ? "cursor-pointer" : "cursor-not-allowed"
          }`}
        >
          <Text
            as="span"
            tabIndex={0}
            onClick={(e: React.MouseEvent<HTMLInputElement>) =>
              Uid ? handleLabelClick(e, favourite, 1) : null
            }
            onKeyDown={(e) =>
              e.key === "Enter" && handleLabelClick(e, favourite, 1)
            }
            className={`demo-icon icon-next-arrow w-12 h-12 text-[12px] flex items-center justify-center ${
              favourite?.recipes?.length ? "" : "pointer-events-none"
            }`}
          ></Text>
        </Box>
      </Box>
    </React.Fragment>
  );
};
export default MealPlanFavouriteList;
