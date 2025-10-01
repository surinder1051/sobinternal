import { Box, Button, Input, Text } from "@dxp-feed/ui";

const SearchRecipe = ({
  searchRecipe,
  filterRecipesBySearch,
  clearSearch,
}: any) => {
  return (
    <Box
      as="div"
      className="flex flex-col relative mb-2 md:mb-0 md:mr-2 lg:mr-4 w-full"
    >
      <label htmlFor="Type here" className="sr-only">
        Search your recipes
      </label>
      <Input
        id="Search Recipes"
        type="text"
        autoComplete="off"
        value={searchRecipe}
        placeholder={`Search your recipes`}
        className="search-input relative z-[9] text-grey900 placeholder:text-grey900 border-grey350 py-[7px] rounded-[4px] md:min-w-[332px] pr-8 w-full"
        onChange={filterRecipesBySearch}
      />
      <Box className="open-button absolute min-w-[40px] top-0 px-[8px] right-[0px] z-[9] text-center h-[100%] cursor-pointer flex items-center justify-center"
      >
        <Button
          className="text-gray-500 font-bold text-lg rounded-none"
          aria-label="Close modal"
          variant="icon"
          size="none"
          onClick={() => {
            clearSearch();
          }}
        >
          {!searchRecipe ? (
            <Text
              as="span"
              className="text-[18px] icon icon-search text-black"
            ></Text>
          ) : (
            <Text
              as="span"
              className="text-[12px] icon icon-close text-black"
            ></Text>
          )}
        </Button>
      </Box>
    </Box>
  );
};

export default SearchRecipe;
