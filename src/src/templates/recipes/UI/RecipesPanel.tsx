import { Box, Text } from "@dxp-feed/ui";
import RecipeListCard from "./RecipeListCard";
import ImageWrapper from "@/components/ImageWrapper";
import { RecipeItem, RecipeList } from "@/utils/types/recipes";
import AddRecipes from "./AddRecipes";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";

const RecipesPanel = ({
  recipeByListId,
  handleCheckboxRecipeClick,
  selectRecipe,
  aemData,
  selectedRecipeList,
  addedRecipetoList,
  updatedListNameFun,
}: {
  recipeByListId: any;
  handleCheckboxRecipeClick: (
    item: any,
    e: React.MouseEvent<HTMLInputElement>
  ) => Promise<void>;
  selectRecipe: RecipeItem[];
  aemData: any;
  selectedRecipeList: RecipeList;
  addedRecipetoList: (recipes: any) => void;
  updatedListNameFun: (item: string) => void;
}) => {
  const { searchRecipe } = useAppSelector((state) => state.RecipeToList);
  return (
    <Box
      as="div"
      className="px-2 md:px-6 my-4 py-[2px] flex flex-col gap-2 md:max-h-[287px] max-h-[235px] custom-scroll"
    >
      {recipeByListId && recipeByListId?.length > 0 ? (
        <>
          {recipeByListId?.map((item: any, index: number) => {
            return (
              <RecipeListCard
                key={`${item?.title} + ${index}`}
                item={item}
                handleCheckboxRecipeClick={handleCheckboxRecipeClick}
                selectRecipe={selectRecipe}
              />
            );
          })}
          {!searchRecipe && (
            <AddRecipes
              recipeByListId={recipeByListId}
              selectRecipe={selectRecipe}
              selectedRecipeList={selectedRecipeList}
              addedRecipetoList={addedRecipetoList}
              updatedListNameFun={updatedListNameFun}
            />
          )}
        </>
      ) : (
        <>
          <Box
            as="div"
            className="flex flex-col items-center gap-3 justify-center text-center py-4 px-6 min-h-[271px]"
          >
            <ImageWrapper
              src="/recipes/folder.svg"
              width={80}
              height={80}
              className=""
              alt="Empty Folder"
            />
            <Text as="p" className="font-normal">
              {aemData?.recipeEmptyListMessage}
              {/* This recipe list is empty. You can add new recipes now or
              save it as it is. */}
            </Text>
          </Box>
          {/** Mobile view Add Recipe*/}
          {/* {!searchRecipe && (
            <AddRecipes
              recipeByListId={[]}
              selectRecipe={selectRecipe}
              selectedRecipeList={selectedRecipeList}
              addedRecipetoList={addedRecipetoList}
              updatedListNameFun={updatedListNameFun}
            />
          )} */}
        </>
      )}
    </Box>
  );
};
export default RecipesPanel;
