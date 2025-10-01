import { SiteContainer } from "@/components/Container";
import EmblaSlider from "@/components/EmblaSlider";
import ImageWrapper from "@/components/ImageWrapper";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";
import { AemHost } from "@/utils/constant";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const Testimonial: React.FC<any> = ({ props }) => {
  return (
    <Box
      as="section"
      className="local-suppliers-sec relative bg-grey100 py-6 xl:py-12"
    >
      <SiteContainer>
        <Text
          as="h2"
          className="font-sans text-3xl font-bold text-brandBlack mb-6 md:mb-4 lg:mb-8  md:text-center text-left"
        >
          {props?.heading}
        </Text>

        <EmblaSlider
          align="center"
          options={{ loop: true, align: "start", dragFree: true }}
          slidesPerView={{ base: 1 }}
          slidesToScroll={{
            base: 1,
          }}
          showControls={true}
          thumbnails={false}
          className="embla_ShopSlider embla_ArticleSlider"
        >
          {props?.list?.map((person: any, index: any) => (
            <Box
              as="div"
              key={index + "ww"}
              className="flex flex-col lg:flex-row gap-6 lg:gap-[60px] items-center"
            >
              <Box
                as="div"
                className="shrink-0 w-full h-auto lg:w-[586px] lg:h-[380px]"
              >
                {person?.image && (
                  <ImageWrapper
                    src={AemHost + person?.image}
                    alt={person?.imagealt}
                    width={586}
                    height={380}
                    className="w-full h-full object-cover rounded-xl"
                  />
                )}
              </Box>

              <Box
                as="div"
                className="text-body font-normal text-brandBlack space-y-4"
              >
                <Text
                  as="h3"
                  className="font-sans text-2xl font-bold text-brandBlack mb-2"
                >
                  {person?.label}
                </Text>
                <Text
                  as="p"
                  className="text-sm font-normal text-brandBlack mb-2 !mt-2"
                >
                  {person?.title}
                </Text>
                {person?.description && (
                  <Box as="div">{RenderHTML(person?.description)}</Box>
                )}

                <Text as="span" className="text-sm">
                  {person?.position}
                </Text>
              </Box>
            </Box>
          ))}
        </EmblaSlider>
      </SiteContainer>
    </Box>
  );
};

export default Testimonial;
