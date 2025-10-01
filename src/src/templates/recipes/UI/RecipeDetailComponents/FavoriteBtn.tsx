import { Tag, Text } from "@dxp-feed/ui";

const FavoriteBtn = ({ checkFavourite, aemData }: any) => {
  return (
    <Tag
      id="create_new_recipeList"
      variant="success"
      className="bg-brandSecondary flex gap-1 md:gap-3 xl:gap-2 2xl:gap-3 font-[14px] [&>:last-of-type>span]:text-[18px] flex-col  md:flex-row rounded-[12px] md:rounded-[200px] w-full md:w-auto h-full md:h-11 md:py-0 group px-2 3xs:px-4 justify-center"
      aria-label={`${checkFavourite ? "Remove from Save Recipe" : "Save to My Recipe List"}`}
    >
      <Text
        as="span"
        className={` flex justify-center items-center ${checkFavourite ? " icon-filled-heart text-brandSecondary bg-white h-[24px] w-[24px] rounded-full text-[12px] pr-[1px] pt-[1px]" : "icon-heart text-brandWhite  h-[24px] w-[24px] text-[20px]"}`}
      ></Text>
      <Text
        as="span"
        className="!m-0 text-[14px] xl:text-[13px] 2xl:text-[14px]"
      >
        {aemData?.saveToMyRecipeList}
      </Text>
    </Tag>
  );
};
export default FavoriteBtn;
