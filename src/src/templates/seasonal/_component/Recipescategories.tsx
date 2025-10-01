"use client"
import { Card, CardHeader } from "@dxp-feed/ui/Card";
import { Text } from "@dxp-feed/ui/Text";
import Link from "@/components/Link";
import { Box } from "@dxp-feed/ui/Box";
import ImageWrapper from "@/components/ImageWrapper";
import EmblaSlider from "@/components/EmblaSlider";
import { SiteContainer } from "@/components/Container";
import { AemHost } from "@/utils/constant";

interface RecipeProps {
  id: number;
  label: string;
  image: string;
  time: string;
  imagealt: string;
  link: string;
}

export const SeasonalPageCard: React.FC<RecipeProps> = ({ label, image, imagealt, link }) => {

  return (
    <Card className="relative pb-0">
      <Box
        as="div"
        className="relative bg-grey300 min-h-[150px] overflow-hidden pt-[57%] md:pt-[58%] xl:pt-[53%]"
      >
        <Link href={link||"#"} passHref>
          <ImageWrapper
            src={AemHost+image}
            alt={imagealt}
            fill
            className="absolute top-0 left-0 object-cover"
          />
        </Link>
        <Box as="div" className="absolute bottom-2 right-3 flex gap-2 flex-col">
          <Box as="div" className="rounded-full cursor-pointer bg-brandWhite"></Box>
        </Box>
      </Box>
      <Link href={link || "#"}>
        <CardHeader  className="border-none">
          <Box as="div" className="text-base font-bold">
            {label}
          </Box>
        </CardHeader>
      </Link>
    </Card>
  );
};

const Recipescategories: React.FC<any> = ({props}) => {
  return (
    <Box as="div">
      <SiteContainer className="w-full mx-auto !pl-6 !pr-0 md:!pl-12 lgs:!px-[48px]">
        <Box className="grid gap-8">
                <Box as="div" className="flex flex-row">
              <Text
                as="h3"
                className="text-brandBlack text-md 2xs:text-2xl xs:text-3xl font-sans leading-normal common-sec-title"
              >
                {props?.categoriestitle}
              </Text>
            </Box>
          <EmblaSlider
            align="center"
            options={{ loop: false, align: "start", dragFree: true }}
            slidesPerView={{ base: 4, sm: 2, md: 2, lg: 3, xl: 5, xxl: 5}}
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
          {props?.recipesCategoriesList.map((recipe: any, index: any) => (
            <SeasonalPageCard key={index} {...recipe} />
          ))}
          </EmblaSlider>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default Recipescategories;
