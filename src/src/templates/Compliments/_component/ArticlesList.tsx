import React from "react";
import "@/styles/emblaShopSlider.css";
import "@/styles/emblaArticleSlider.css";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import EmblaSlider from "@/components/EmblaSlider";
import { Button } from "@dxp-feed/ui/Button";
import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import Link from "@/components/Link";

const ArticleList = ({ props }: any) => {
  return (
    <SiteContainer className="w-full mx-auto !pl-6 !pr-0 2md:!pl-12 lgs:!px-[48px]">
      <Box
        as="div"
        className="featuredIdeas flex flex-col lg:gap-8 gap-4
        lg:mt-8 lg:mb-12 md:my-6 mb-4"
      >
        <EmblaSlider
          align="center"
          options={{ loop: false, align: "start", dragFree: true }}
          slidesPerView={{ base: 4, sm: 1, md: 2, lg: 3, xl: 3, xxl: 4 }}
          slidesToScroll={{
            base: 1,
          }}
          showControls={false}
          thumbnails={false}
          className="embla_ShopSlider embla_relatedArticle [&>div>div]:!pb-2 [&>div>div]:!pt-2"
        >
          {props?.recipeDetailsList?.map((article: any, index: any) => (
            <Box
              key={index}
              as="div"
              className="shopproduct h-full px-0 4xs:pl-0 lg:pr-0 lg:pl-0"
              role="article"
              aria-labelledby="article-title"
            >
              <Box
                as="div"
                className="card rounded-tr-[12px] rounded-tl-[12px] overflow-hidden mt-0.5 mb-0 w-full h-full flex-col flex justify-between rounded-lg bg-brandWhite shadow-md"
              >
                <Box
                  as="div"
                  className="imagemid relative [&_img]:h-[200px] h-[200px] [&_img]:xs:h-[100%] xs:h-[200px] [&_img]2md:h-[242px] 2md:h-[242px] [&_img]:lg:h-[158px] lg:h-[158px] overflow-hidden [&_img]:w-full [&_img]:object-cover flex items-center justify-center"
                >
                  <ImageWrapper
                    src={AemHost + article?.bannerImage}
                    width={342}
                    height={158}
                    className="mx-auto"
                    alt={article.bannerText}
                  />
                </Box>

                <Box as="div" className="bottom p-4 gap-2">
                  <Box className="flex flex-wrap"></Box>
                  <Box className="flex flex-col justify-between">
                    <Box as="div" className="pb-4">
                      <Text
                        as="h3"
                        id="article-title"
                        className="text-red-600 text-xl min-h-[60px] font-sans"
                      >
                        <Text
                          as="span"
                          className="text-brandBlack line-clamp-2"
                        >
                          {article?.bannerText}
                        </Text>
                      </Text>
                    </Box>
                    <Box className="w-full">
                      <Text
                        as="p"
                        className="text-body font-normal pb-4 text-grey900"
                      >
                        {article.postedDate}
                      </Text>
                      <Text as="p" className="text-brandBlack py-0">
                        <Button
                          className="py-[10px] px-[24px] rounded-full inline-flex items-center text-[14px] h-10 border border-gray-300"
                          aria-label={
                            props?.learnMoretext ||
                            "Learn more about this article"
                          }
                          variant="outline"
                          asChild
                        >
                          <Link
                            href={`/articles/${article.pageSlug}`}
                            className="px-6"
                          >
                            {props?.learnMoretext}
                          </Link>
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
};

export default ArticleList;
