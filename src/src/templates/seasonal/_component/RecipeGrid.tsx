import { Card, CardFooter, CardHeader } from "@dxp-feed/ui/Card";
import { Text } from "@dxp-feed/ui/Text";
import Link from "@/components/Link";
import { Box } from "@dxp-feed/ui/Box";
import ImageWrapper from "@/components/ImageWrapper";
import EmblaSlider from "@/components/EmblaSlider";
import FavoriteButton from "@/components/FavoriteButton";
import { SiteContainer } from "@/components/Container";
interface RecipeProps {
  id: number;
  title: string;
  image: string;
  time: string;
}

const recipes: RecipeProps[] = [
  {
    id: 1,
    title: "Summer Mac and Cheese",
    image: "/recipes/recipes-items.jpeg",
    time: "27 mins",
  },
  {
    id: 2,
    title: "Grilled Chicken Salad",
    image: "/recipes/recipes-items.jpeg",
    time: "35 mins",
  },
  {
    id: 3,
    title: "Avocado Toast Deluxe",
    image: "/recipes/recipes-items.jpeg",
    time: "15 mins",
  },
  {
    id: 4,
    title: "Berry Smoothie Bowl",
    image: "/recipes/recipes-items.jpeg",
    time: "10 mins",
  },
];

export const RecipeCard: React.FC<RecipeProps> = ({ id, title, image, time }) => {
  return (
    <Card className="relative pb-10">
      <Box
        as="div"
        className="relative bg-grey300 min-h-[150px] overflow-hidden pt-[57%] md:pt-[58%] xl:pt-[53%]"
      >
        <Text className="absolute bottom-2 right-3 flex gap-2 flex-col">
          <Text className="rounded-full cursor-pointer bg-brandWhite">
            <Box className="relative overflow-hidden">
              <FavoriteButton />
            </Box>
          </Text>
        </Text>
        <Link href={`#`} passHref>
          <ImageWrapper
            src={image}
            alt={title}
            fill
            className="absolute top-0 left-0 object-cover"
          />
        </Link>
        <Box as="div" className="absolute bottom-2 right-3 flex gap-2 flex-col">
          <Box as="div" className="rounded-full cursor-pointer bg-brandWhite"></Box>
        </Box>
      </Box>
      <Link href={`#`}>
        <CardHeader className="border-none">
          <Box as="div" className="text-base font-bold">
            {title}
          </Box>
        </CardHeader>
      </Link>
      <CardFooter className="!pt-0 !border-t-0 absolute bottom-0">
        <Text as="ul" className="flex gap-[18px]">
          <Text as="li" className="flex items-center gap-1">
            <Text
              as="span"
              className="demo-icon icon-clock w-[27px] h-[27px] text-[22px] flex items-center justify-center"
            ></Text>
            {time}
          </Text>
        </Text>
      </CardFooter>
    </Card>
  );
};

const RecipeGrid: React.FC = () => {
  return (
    <Box as="div" className="bg-grey100 lg:py-10 py-6 lg:mb-12 mb-6">
      <SiteContainer className="flex flex-col lg:gap-8 gap-4 w-full mx-auto !pl-6 !pr-0 md:!pl-12 lgs:!px-[48px]">
        <Box as="div" className="flex flex-row items-center justify-between">
          <Text
            as="h3"
            className="text-brandBlack text-md 2xs:text-2xl xs:text-3xl font-sans leading-normal common-sec-title"
          >
            More inspiration
          </Text>
          <Box as="div" className="recipes-view-all-btn">
            <Link
              href="#"
              className="text-brandSecondary min-w-[90px] text-body font-bold leading-normal text-center py-2.5 px-3 flex items-center justify-center"
            >
              View All
            </Link>
          </Box>
        </Box>
        <Box className="grid gap-6">
          <EmblaSlider
            align="center"
            options={{ loop: false, align: "start", dragFree: true }}
            slidesPerView={{ base: 4, sm: 2, md: 2, lg: 3, xl: 4, xxl: 4 }}
            slidesToScroll={{
              base: 6,
              sm: 2,
              md: 4,
              lg: 4,
              xl: 5,
              xxl: 6,
            }}
            showControls={false}
            thumbnails={false}
            className="embla_ShopSlider embla_ArticleSlider"
          >
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} {...recipe} />
            ))}
          </EmblaSlider>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default RecipeGrid;
