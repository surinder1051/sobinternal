import {
  useAppDispatch,
  useAppSelector,
} from "@/utils/hooks/reactUseCustomHooks";
import {
  setModifiedFavourite,
  setModifiedRecipeList,
  setSearchRecipe,
} from "@/utils/redux/recipes/addtolistSlice";
import { Box,Text } from "@dxp-feed/ui";
import {
  getFilteredRecipes,
  getFilterFavourites,
} from "../../common/commonRecipeFunctions";
import Sort from "./components/sort";
import SearchRecipe from "./components/search";

const RecipeHeader = ({
  title,
  showRecipesList,
  resetTheSelectedList,
  options,
}: any) => {
  const { originalFavourite, originalRecipeList, searchRecipe, sort } =
    useAppSelector((state) => state.RecipeToList);
  const { uid: Uid } = useAppSelector((state) => state.gigyaslice);
  const dispatch = useAppDispatch();
  const filterRecipesBySearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    resetTheSelectedList();
    const inputValue = e.target.value;
    if (inputValue.length > 50) {
      return;
    }
    dispatch(setSearchRecipe(e.target.value));
    const value = e.target.value.trim().toLowerCase();

    if (!value) {
      dispatch(setModifiedRecipeList(originalRecipeList));
      dispatch(setModifiedFavourite(originalFavourite));
      return;
    }
    if (value.length < 3) {
      dispatch(setModifiedRecipeList(originalRecipeList));
      dispatch(setModifiedFavourite(originalFavourite));
      return;
    }

    const filtered = getFilteredRecipes(originalRecipeList, value);
    const filteredFavourites = getFilterFavourites(originalFavourite, value);

    dispatch(setModifiedFavourite(filteredFavourites));
    dispatch(setModifiedRecipeList(filtered));
  };

  const clearSearch = () => {
    dispatch(setSearchRecipe(""));
    resetTheSelectedList();
    dispatch(setModifiedRecipeList(originalRecipeList));
    dispatch(setModifiedFavourite(originalFavourite));
  };

  return (
    <Box
      className={`flex flex-col lg:flex-row gap-4 lg:gap-0 lg:justify-between items-center py-0 md:pt-6 md:pb-4 ${showRecipesList ? "w-full " : "2lg:max-w-[952px]"}`}
    >
      <Text as="h1" className="text-[28px] title-secondary w-full">
        {title}
      </Text>
      {Uid && (
        <Box className="flex flex-col md:flex-row lg:justify-end lg:items-center w-full lg:w-[unset] bg-grey150 lg:bg-[unset] py-4 lg:p-[unset] relative before:content-[''] before:absolute after:content-[''] after:absolute before:block after:block before:h-full after:h-full before:bg-grey150 after:bg-grey150 before:w-6 after:w-6 before:left-[-24px] after:right-[-24px]  before:top-0  after:top-0 lg:before:content-none lg:after:content-none   2md:before:w-12 2md:after:w-12 2md:before:left-[-48px] 2md:after:right-[-48px]">
          <SearchRecipe
            searchRecipe={searchRecipe}
            filterRecipesBySearch={filterRecipesBySearch}
            clearSearch={clearSearch}
          />
          <Sort options={options} sort={sort} />
        </Box>
      )}
    </Box>
  );
};
export default RecipeHeader;
