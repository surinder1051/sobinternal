"use client";
import { Text } from "@dxp-feed/ui/Text";
import { RecipeCard } from "./RecipeCard";
import { RecipeType } from "@/utils/types/recipes";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { useAppSelector, useRef } from "@/utils/hooks/reactUseCustomHooks";

const YouMayLike = ({
  item,
  objectId,
  showPreference = false,
}: {
  item: any;
  objectId: string;
  showPreference?: boolean;
}) => {
  const hasAddToFavRun = useRef(false);
  const filteredItems =
    item && item.length > 0
      ? item.filter((ele: any) => ele.objectID !== objectId)
      : [];

  const itemsToRender =
    filteredItems.length > 4 ? filteredItems.slice(0, 4) : filteredItems;
  const { aemDetail: aemData } = useAppSelector((state) => state.AemModalSlice);

  return (
    <>
      {itemsToRender.length > 0 && (
        <SiteContainer className="py-6 xl:py-12">
          <Text
            as="h2"
            className="title-secondary pb-6 text-left md:text-center"
          >
            {!showPreference ? aemData?.youMayAlsoLike : "You might also like"}
          </Text>
          <Box
            as="div"
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 w-full"
          >
            {itemsToRender.map((item: RecipeType) => (
              <RecipeCard
                key={item.pageSlug}
                item={item}
                list_name={`${aemData?.youMayAlsoLike}`}
                hasAddToFavRun={hasAddToFavRun}
              />
            ))}
          </Box>
        </SiteContainer>
      )}
    </>
  );
};

export default YouMayLike;
