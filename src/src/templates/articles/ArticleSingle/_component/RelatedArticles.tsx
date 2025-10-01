import React from "react";
import "@/styles/emblaShopSlider.css";
import "@/styles/emblaArticleSlider.css";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import EmblaSlider from "@/components/EmblaSlider";
import { Button } from "@dxp-feed/ui/Button";
import ImageWrapper from "@/components/ImageWrapper";
import { RecipeImage } from "@/utils/constant";
import { format } from "date-fns";
import Link from "@/components/Link";

export default function RelatedArticles({ data, layout }: any) {
  return (
    <Box as="div" className="flex flex-col">
      <EmblaSlider
        align="center"
        options={{ loop: false, align: "start", dragFree: true }}
        slidesPerView={{ base: 4, sm: 2, md: 2, lg: 3, xl: 3, xxl: 4 }}
        slidesToScroll={{
          base: 1,
        }}
        showControls={false}
        thumbnails={false}
        className={`embla_ShopSlider embla_relatedArticle ${
          data.length <= 3 ? "xl:[&>div>div>div]:justify-center" : ""
        }`}
      >
        {data.map((article: any, index: number) => (
          <Box
            key={index + "ww"}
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
                {(article.image || article.videoThumbnail) && (
                  <ImageWrapper
                    src={
                      RecipeImage +
                      (article.image === ""
                        ? article.videoThumbnail
                        : article.image)
                    }
                    width={342}
                    height={158}
                    className="mx-auto"
                    alt={article.altText}
                  />
                )}
              </Box>

              <Box as="div" className="bottom p-4 gap-2">
                <Box className="flex flex-wrap"></Box>
                <Box className="flex flex-col justify-between">
                  <Box as="div" className="pb-2">
                    {article?.title && (
                      <Text
                        as="h4"
                        id="article-title"
                        className="text-red-600 text-xl min-h-[60px] font-sans"
                      >
                        <Text
                          as="span"
                          className="text-brandBlack line-clamp-2"
                        >
                          {article?.title}
                        </Text>
                      </Text>
                    )}
                  </Box>
                  <Box className="w-full">
                   
                    {layout?.button?.text && (
                      <Text as="p" className="text-brandBlack py-0">
                        <Button
                          className="py-[10px] px-[24px] rounded-full inline-flex items-center text-[14px] h-10 border border-gray-300"
                          aria-label={layout?.button?.text}
                          variant="outline"
                          asChild
                        >
                          <Link
                            href={"/articles/" + article?.slug}
                            className="!no-underline px-6"
                          >
                            {layout?.button?.text}
                          </Link>
                        </Button>
                      </Text>
                    )}
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        ))}
      </EmblaSlider>
    </Box>
  );
}
