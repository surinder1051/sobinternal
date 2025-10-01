import React from "react";
import "@/styles/emblaShopSlider.css";
import "@/styles/emblaArticleSlider.css";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import EmblaSlider from "@/components/EmblaSlider";
import { Button } from "@dxp-feed/ui/Button";
import Link from "@/components/Link";
import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";

const FeaturedRecipes = [
  {
    imageSrc: "/recipes/recipes-items.jpeg",
    altText: "Article Image",
    categories: ["Food", "Recipes"],
    title: "New ways to your best burger recipes",
    publishedDate: "January 24, 2025",
    articleLink: "/articles/delicious-holiday-recipes",
    buttonText: "Learn more",
  },
  {
    imageSrc: "/recipes/recipes-items.jpeg",
    altText: "Article Image",
    categories: ["Food", "Recipes"],
    title: "New ways to your best burger recipes",
    publishedDate: "January 24, 2025",
    articleLink: "/articles/delicious-holiday-recipes",
    buttonText: "Learn more",
  },
  {
    imageSrc: "/recipes/recipes-items.jpeg",
    altText: "Article Image",
    categories: ["Food", "Recipes"],
    title: "New ways to your best burger recipes",
    publishedDate: "January 24, 2025",
    articleLink: "/articles/delicious-holiday-recipes",
    buttonText: "Learn more",
  },
  {
    imageSrc: "/recipes/recipes-items.jpeg",
    altText: "Article Image",
    categories: ["Food", "Recipes"],
    title: "New ways to your best burger recipes",
    publishedDate: "January 24, 2025",
    articleLink: "/articles/delicious-holiday-recipes",
    buttonText: "Learn more",
  },
];

 const Sectionheadinglink:React.FC<any> = ({props}) => {
  return (
    <SiteContainer className="w-full mx-auto !pl-6 !pr-0 md:!pl-12 lgs:!px-[48px]">
      <Box
      as="div"
      className="featuredIdeas flex flex-col lg:gap-8 gap-4
        lg:my-12 my-6"
    >
        <Box as="div" className="flex flex-row items-center justify-between">
              <Text
                as="h3"
                className="text-brandBlack text-md 2xs:text-2xl xs:text-3xl font-sans leading-normal common-sec-title"
              >
                {props?.heading}
              </Text>
              <Box as="div" className="recipes-view-all-btn">
                <Link
                  href="#"
                  aria-label= {props?.ctatext}
                  className="text-brandSecondary min-w-[90px] text-body font-bold leading-normal text-center py-2.5 px-3 flex items-center justify-center"
                >
                  {props?.ctatext}
                </Link>
              </Box>
            </Box>
        <EmblaSlider
          align="center"
          options={{ loop: false, align: "start", dragFree: true }}
          slidesPerView={{ base: 4, sm: 1, md: 2, lg: 3, xl: 3, xxl: 4 }}
          slidesToScroll={{
            base: 1,
          }}
          showControls={false}
          thumbnails={false}
          className="embla_ShopSlider embla_relatedArticle"
        >
          {FeaturedRecipes.map((article, index) => (
            
            <Box key={index + 1} as="div" className="shopproduct h-full px-0 4xs:pl-0 lg:pr-0 lg:pl-0"
              role="article"
              aria-labelledby="article-title">
              <Box
                as="div"
                className="card rounded-tr-[12px] rounded-tl-[12px] overflow-hidden mt-0.5 mb-0 w-full h-full flex-col flex justify-between rounded-lg bg-brandWhite shadow-md"
              >
                <Box
                  as="div"
                  className="imagemid relative [&_img]:h-[200px] h-[200px] [&_img]:xs:h-[100%] xs:h-[200px] [&_img]2md:h-[242px] 2md:h-[242px] [&_img]:lg:h-[158px] lg:h-[158px] overflow-hidden [&_img]:w-full [&_img]:object-cover flex items-center justify-center"
                >
                  <ImageWrapper
                    src={article.imageSrc}
                    width={342}
                    height={158}
                    className="mx-auto"
                    alt={article.altText}
                  />
                </Box>

                <Box as="div" className="bottom p-4 gap-2">
                  <Box className="flex flex-wrap">

                  </Box>
                  <Box className="flex flex-col justify-between">
                    <Box as="div" className="pb-4">
                      <Text
                        as="h4"
                        id="article-title"
                        className="text-red-600 text-xl min-h-[60px] font-sans"
                      >
                        <Text as="span" className="text-brandBlack line-clamp-2">
                          {article.title}
                        </Text>
                      </Text>
                    </Box>
                    <Box className="w-full">
                      <Text
                        as="p"
                        className="text-[14px] font-normal pb-4 text-brandBlack"
                      >
                        {article.publishedDate}
                      </Text>
                      <Text as="p" className="text-brandBlack py-0">
                        <Button
                      
                          className="py-[10px] px-[24px] rounded-full inline-flex items-center text-[14px] h-10 border border-gray-300"
                          aria-label={article.buttonText || "Learn more about this article"}
                          variant="outline"
                        >
                        {article.buttonText}
                        </Button>
                      </Text>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>
          ))}
        </EmblaSlider>
      </Box>
      </SiteContainer>
  );
}

export default Sectionheadinglink;