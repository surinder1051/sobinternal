import { Box, Text } from "@dxp-feed/ui";
import FavoriteButton from "@/components/FavoriteButton";
import ImageWrapper from "@/components/ImageWrapper";

const RecipeForYouItem = () => {
  return (
    <Box
      as="div"
      className="recipes-featured-cards-row lg:pb-[1px] py-[4px] lg:py-[1px] px-[2px] lg:px-[1px] pr-[16px] lg:pr-[1px] flex flex-row overflow-auto lg:grid grid-cols-2 gap-[8px] md:gap-[24px]"
    >
      <Box
        as="div"
        className="recipe-featured-card xl:min-w-[100%] min-w-[250px] xs:min-w-[285px] flex flex-col bg-brandWhite rounded-xl shadow-cardShadow "
      >
        <Box
          as="div"
          className="imageouter w-full bg-gray-200 rounded-t-xl relative"
        >
          <ImageWrapper
            src="/home/recipe1.jpg"
            width={342}
            height={190}
            className="wax-w-full w-full h-auto recipeimage"
            alt="Recipe image"
          />

          <div className="right-[14px] absolute bottom-[14px]">
            <FavoriteButton />
          </div>
        </Box>
        <Box
          as="div"
          className="recipe-featured-card-desc p-[16px] bg-brandWhite rounded-b-xl"
        >
          <Text
            as="p"
            className="text-brandBlack text-base font-bold leading-normal mb-4"
          >
            Grilled Zucchini Caesar Salad with Halloumi...
          </Text>
          <Box as="div" className="flex flex-row items-center flex-wrap gap-5">
            <Box as="div" className="flex flex-row items-center">
              <Text as="span">
                <ImageWrapper
                  src="/home/star.svg"
                  width={27}
                  height={27}
                  className="wax-w-full w-auto h-auto"
                  alt="Star icon"
                />
              </Text>
              <Text
                as="span"
                className="icon-label text-brandBlack text-base font-normal leading-normal ml-1.5"
              >
                4.0
              </Text>
            </Box>
            <Box as="div" className="flex flex-row items-center">
              <Text as="span">
                <ImageWrapper
                  src="/home/time.svg"
                  width={27}
                  height={27}
                  className="wax-w-full w-auto h-auto"
                  alt="Time icon"
                />
              </Text>
              <Text
                as="span"
                className="icon-label text-brandBlack text-base font-normal leading-normal ml-1.5"
              >
                2 h
              </Text>
            </Box>
            <Box as="div" className="flex flex-row items-center">
              <Text as="span">
                <ImageWrapper
                  src="/home/dollars.svg"
                  width={28}
                  height={28}
                  className="wax-w-full w-auto h-auto"
                  alt="Dollar icon"
                />
              </Text>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box
        as="div"
        className="recipe-featured-card xl:min-w-[100%] min-w-[250px] xs:min-w-[285px] flex flex-col bg-brandWhite rounded-xl shadow-cardShadow "
      >
        <Box
          as="div"
          className="imageouter w-full bg-gray-200 rounded-t-xl relative"
        >
          <ImageWrapper
            src="/home/recipe2.jpg"
            width={342}
            height={190}
            className="wax-w-full w-full h-auto recipeimage"
            alt="Recipe image"
          />
          <div className="right-[14px] absolute bottom-[14px]">
            <FavoriteButton />
          </div>
        </Box>
        <Box
          as="div"
          className="recipe-featured-card-desc p-[16px] bg-brandWhite rounded-b-xl"
        >
          <Text
            as="p"
            className="text-brandBlack text-base font-bold leading-normal mb-4"
          >
            Spicy Grilled Chicken Kabobs with Mango Slaw
          </Text>
          <Box as="div" className="flex flex-row items-center flex-wrap gap-5">
            <Box as="div" className="flex flex-row items-center">
              <Text as="span">
                <ImageWrapper
                  src="/home/star.svg"
                  width={27}
                  height={27}
                  className="wax-w-full w-auto h-auto"
                  alt="Star icon"
                />
              </Text>
              <Text
                as="span"
                className="icon-label text-brandBlack text-base font-normal leading-normal ml-1.5"
              >
                4.0
              </Text>
            </Box>
            <Box as="div" className="flex flex-row items-center">
              <Text as="span">
                <ImageWrapper
                  src="/home/time.svg"
                  width={27}
                  height={27}
                  className="wax-w-full w-auto h-auto"
                  alt="Time icon"
                />
              </Text>
              <Text
                as="span"
                className="icon-label text-brandBlack text-base font-normal leading-normal ml-1.5"
              >
                2 h
              </Text>
            </Box>
            <Box as="div" className="flex flex-row items-center">
              <Text as="span">
                <ImageWrapper
                  src="/home/dollars.svg"
                  width={28}
                  height={28}
                  className="wax-w-full w-auto h-auto"
                  alt="Dollar icon"
                />
              </Text>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box
        as="div"
        className="recipe-featured-card xl:min-w-[100%] min-w-[250px] xs:min-w-[285px] flex flex-col bg-brandWhite rounded-xl shadow-cardShadow "
      >
        <Box
          as="div"
          className="imageouter w-full bg-gray-200 rounded-t-xl relative"
        >
          <ImageWrapper
            src="/home/recipe3.jpg"
            width={342}
            height={190}
            className="wax-w-full w-full h-auto recipeimage"
            alt="Recipe image"
          />

          <div className="right-[14px] absolute bottom-[14px]">
            <FavoriteButton />
          </div>
        </Box>
        <Box
          as="div"
          className="recipe-featured-card-desc p-[16px] bg-brandWhite rounded-b-xl"
        >
          <Text
            as="p"
            className="text-brandBlack text-base font-bold leading-normal mb-4"
          >
            Lemon Pepper Wild Sole Spring Pasta
          </Text>
          <Box as="div" className="flex flex-row items-center flex-wrap gap-5">
            <Box as="div" className="flex flex-row items-center">
              <Text as="span">
                <ImageWrapper
                  src="/home/star.svg"
                  width={27}
                  height={27}
                  className="wax-w-full w-auto h-auto"
                  alt="Star icon"
                />
              </Text>
              <Text
                as="span"
                className="icon-label text-brandBlack text-base font-normal leading-normal ml-1.5"
              >
                4.0
              </Text>
            </Box>
            <Box as="div" className="flex flex-row items-center">
              <Text as="span">
                <ImageWrapper
                  src="/home/time.svg"
                  width={27}
                  height={27}
                  className="wax-w-full w-auto h-auto"
                  alt="Time icon"
                />
              </Text>
              <Text
                as="span"
                className="icon-label text-brandBlack text-base font-normal leading-normal ml-1.5"
              >
                2 h
              </Text>
            </Box>
            <Box as="div" className="flex flex-row items-center">
              <Text as="span">
                <ImageWrapper
                  src="/home/dollars.svg"
                  width={28}
                  height={28}
                  className="wax-w-full w-auto h-auto"
                  alt="Dollar icon"
                />
              </Text>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box
        as="div"
        className="recipe-featured-card xl:min-w-[100%] min-w-[250px] xs:min-w-[285px] flex flex-col bg-brandWhite rounded-xl shadow-cardShadow "
      >
        <Box
          as="div"
          className="imageouter w-full bg-gray-200 rounded-t-xl relative"
        >
          <ImageWrapper
            src="/home/recipe4.jpg"
            width={342}
            height={190}
            className="wax-w-full w-full h-auto recipeimage"
            alt="Recipe image"
          />

          <Box as="div" className="right-[14px] absolute bottom-[14px]">
            <FavoriteButton />
          </Box>
        </Box>
        <Box
          as="div"
          className="recipe-featured-card-desc p-[16px] bg-brandWhite rounded-b-xl"
        >
          <Text
            as="p"
            className="text-brandBlack text-base font-bold leading-normal mb-4"
          >
            Hoisin Beef Sliders with Quick Pickled Cucumbers
          </Text>
          <Box as="div" className="flex flex-row items-center flex-wrap gap-5">
            <Box as="div" className="flex flex-row items-center">
              <Text as="span">
                <ImageWrapper
                  src="/home/star.svg"
                  width={27}
                  height={27}
                  className="wax-w-full w-auto h-auto"
                  alt="Star icon"
                />
              </Text>
              <Text
                as="span"
                className="icon-label text-brandBlack text-base font-normal leading-normal ml-1.5"
              >
                4.0
              </Text>
            </Box>
            <Box as="div" className="flex flex-row items-center">
              <Text as="span">
                <ImageWrapper
                  src="/home/time.svg"
                  width={27}
                  height={27}
                  className="wax-w-full w-auto h-auto"
                  alt="Time icon"
                />
              </Text>
              <Text
                as="span"
                className="icon-label text-brandBlack text-base font-normal leading-normal ml-1.5"
              >
                2 h
              </Text>
            </Box>
            <Box as="div" className="flex flex-row items-center">
              <Text as="span">
                <ImageWrapper
                  src="/home/dollars.svg"
                  width={28}
                  height={28}
                  className="wax-w-full w-auto h-auto"
                  alt="Dollar icon"
                />
              </Text>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default RecipeForYouItem;
