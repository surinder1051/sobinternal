import React from "react";
import "@/styles/emblaShopSlider.css";
import "@/styles/emblaArticleSlider.css";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import EmblaSlider from "@/components/EmblaSlider";
import { SiteContainer } from "@/components/Container";
import { AemHost } from "@/utils/constant";
import ImageWrapper from "@/components/ImageWrapper";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const FeatureList = ({ props }: any) => {
  return (
    <SiteContainer className="w-full mx-auto !pl-6 !pr-0 2md:!pl-12 lgs:!px-[48px]">
      <Box
        as="div"
        className="featuredIdeas flex flex-col lg:gap-8 gap-4 lg:mt-8  mt-6  mb-4 lgs:mb-[38px]"
      >
        <EmblaSlider
          align="center"
          options={{ loop: false, align: "start", dragFree: true }}
          slidesPerView={{ base: 4, sm: 1, md: 2, lg: 3, xl: 3, xxl: 4 }}
          slidesToScroll={{ base: 1 }}
          showControls={true}
          thumbnails={false}
          className="embla_ShopSlider embla_relatedArticle"
        >
          {props?.multicards?.map((data: any, index: any) => (
            <Box
              key={index + 1}
              as="div"
              className="shopproduct h-full px-0 4xs:pl-0 lg:pr-0 lg:pl-0"
              aria-labelledby="Feature List"
            >
              <Box
                as="div"
                className="card rounded-tr-[12px] rounded-tl-[12px] overflow-hidden mt-0.5 mb-0 w-full h-full flex-col flex rounded-lg bg-brandWhite shadow-md"
              >
                <Box
                  as="div"
                  className="relative bg-grey300 min-h-[169px] overflow-hidden pt-[57%] md:pt-[58%] xl:pt-[52%] "
                >
                  <ImageWrapper
                    src={
                      data?.image
                        ? AemHost + data?.image
                        : "/assets/placeholder-image.jpg"
                    }
                    fill
                    className="absolute top-0 left-0 object-cover"
                    alt={data?.imagealt ?? ""}
                  />
                </Box>

                <Box as="div">
                  <Box className="flex flex-wrap" />
                  <Box className="flex flex-col py-4 px-4">
                    <Box as="div" className="pb-2">
                      {data?.heading && (
                        <Text
                          as="h2"
                          className="text-xl min-h-[20px] font-sans text-brandBlack line-clamp-2"
                        >
                          {data?.heading}
                        </Text>
                      )}
                    </Box>
                    <Box className="w-full">
                      <Box
                        as="div"
                        className="[&>p]:text-body [&>p]:font-normal [&>p]:text-grey900"
                      >
                        {RenderHTML(data?.description)}
                      </Box>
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

export default FeatureList;
