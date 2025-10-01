import { Box } from "@dxp-feed/ui";
import CreateNewList from "../_components/CreateNewList";
import { RecipeItem, RecipeList } from "@/utils/types/recipes";

const AddRecipes = ({
  recipeByListId,
  selectRecipe,
  selectedRecipeList,
  addedRecipetoList,
  updatedListNameFun,
}: {
  recipeByListId: any;
  selectRecipe: RecipeItem[];
  selectedRecipeList: RecipeList;
  addedRecipetoList: (recipes: any) => void;
  updatedListNameFun: (item: string) => void;
}) => {
  return (
    <Box
      as="div"
      className="md:hidden justify-center xs:justify-start mt-2 mx-4"
    >
      <CreateNewList
        addRecipeToList={true}
        selectedRecipeList={selectedRecipeList}
        recipeByListId={recipeByListId.filter(Boolean)}
        addedRecipetoList={addedRecipetoList}
        updatedListName={updatedListNameFun}
        buttonDisabled={!selectRecipe.length}
      />
    </Box>
  );
};

export default AddRecipes;
