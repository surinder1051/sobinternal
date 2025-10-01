import ImageWrapper from "@/components/ImageWrapper";
import { minToHourConverter } from "@/helpers/useCommonFunctions";
import { RECIPE_NOT_EXIST_DATA, RecipeImage } from "@/utils/constant";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import { RecipeItem } from "@/utils/types/recipes";
import { Box, Card, CardHeader, Checkbox, Text } from "@dxp-feed/ui";
import Link from "@/components/Link";
import { recipeModalData } from "@/utils/aemDefaultData";

const RecipeListCard = ({
  item,
  handleCheckboxRecipeClick,
  selectRecipe,
}: {
  item: any;
  handleCheckboxRecipeClick: (
    item: any,
    e: React.MouseEvent<HTMLInputElement>
  ) => Promise<void>;
  selectRecipe: RecipeItem[];
}) => {
  const { aemRecipeModelData: aemModalData } = useAppSelector(
    (state) => state.AemModalSlice
  );
  return (
    <Box
      //   key={item?.title + index}
      as="div"
      className="grid grid-cols-1 gap-2 w-[100%]  bg-brandWhite"
    >
      <Card className="flex shadow-none items-center overflow-visible ">
        <Text as="span" className="w-12 h-12 flex items-center justify-center">
          <label
            htmlFor={`checkbox-${item.objectID}`}
            className="sr-only absolute left-0 top-0"
          >
            {aemModalData?.searchRecipes ?? recipeModalData[0]?.searchRecipes}
          </label>
          <Checkbox
            id={`checkbox-${item.objectID}`}
            onChange={(e: any) => handleCheckboxRecipeClick(item, e)}
            checked={
              !!(
                selectRecipe.length > 0 &&
                selectRecipe.find(
                  (recipe: any) => recipe.recipe_id === item.objectID
                )
              )
            }
          />
        </Text>
        <Box
          as="div"
          className={`relative flex gap-3 w-full rounded-[12px] bg-brandWhite shadow-[0px_0px_4px_0px_rgba(0,0,0,0.25)] overflow-hidden ${
            !!(
              selectRecipe.length > 0 &&
              selectRecipe.find(
                (recipe: any) => recipe.recipe_id === item.objectID
              )
            ) && "!bg-grey100"
          }`}
        >
          <Box
            as="div"
            className="relative bg-grey300 min-h-[72px] overflow-hidden pl-[80px] 3xs:pl-[100px] xs:pl-[128px]"
          >
            {RECIPE_NOT_EXIST_DATA == item?.title ? (
              <ImageWrapper
                src={`${RecipeImage + item?.featuredImage || item?.featuredImage}`}
                alt={
                  item?.title
                    ? `${item.title} - a delicious recipe`
                    : "A recipe from our collection"
                }
                width={100}
                height={100}
                className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 object-cover max-w-[70px] xs:max-w-[unset]`}
              />
            ) : (
              <ImageWrapper
                src={`${RecipeImage + item?.featuredImage || item?.featuredImage}`}
                alt={
                  item?.title
                    ? `${item.title} - a delicious recipe`
                    : "A recipe from our collection"
                }
                fill
                className={`absolute top-0 left-0 object-cover`}
              />
            )}
          </Box>
          <CardHeader
            className="border-none w-full py-2 xs:py-0 gap-1 xs:gap-3 flex flex-col xs:flex-row items-start xs:items-center justify-center xs:justify-between px-0 pr-2
            "
          >
            <Box
              as="div"
              className="text-[14px] font-normal [&>strong]:font-bold line-clamp-1 xs:line-clamp-2"
            >
              {item?.title}
            </Box>
            <Text as="ul" className="flex items-center">
              {item?.cooking?.totalTime ? (
                <>
                  <Text
                    as="li"
                    className="flex items-center justify-start xs:justify-end w-full xs:min-w-[110px]"
                  >
                    <Text
                      as="span"
                      className="demo-icon icon-clock text-[19px] font-light flex items-center"
                    ></Text>
                    <Text as="span" className="py-0 px-2 text-[14px]">
                      {minToHourConverter(item?.cooking?.totalTime)}
                    </Text>
                  </Text>
                  <Text as="span">|</Text>
                </>
              ) : (
                ""
              )}
              <Link
                href={`/recipes/${item?.pageSlug}`}
                target="_blank"
                className="min-w-[48px] min-h-[20px] xs:min-h-[48px] flex items-center justify-center "
                aria-label={`View recipe for ${item?.title}. Open in new tab`}
              >
                <Text
                  as="span"
                  className={`demo-icon icon-third-party text-[24px] text-brandSecondary xs:min-w-[40px] xs:min-h-[40px] flex items-center justify-center rounded-full
                    ${
                      !!(
                        selectRecipe.length > 0 &&
                        selectRecipe.find(
                          (recipe: any) => recipe.recipe_id === item.objectID
                        )
                      ) && "!bg-brandWhite"
                    }
                    `}
                ></Text>
              </Link>
            </Text>
          </CardHeader>
        </Box>
      </Card>
    </Box>
  );
};
export default RecipeListCard;
