import React from "react";
import "@/styles/emblaShopSlider.css";
import "@/styles/emblaArticleSlider.css";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import Link from "@/components/Link";
import { InnerBannerBox } from "@dxp-feed/ui/InnerBannerBox";
import { SiteContainer } from "@/components/Container";

interface BannerItem {
  Title: string;
  ImageUrl: string;
  Content: string;
  layout?: "left-image" | "right-image";

}


const bannerData: BannerItem[] = [
  {
    Title: "Look For This Logo In-Store And In Our Flyers",
    ImageUrl: "/proudly-canadian/flyer-01.jpg",
    Content:
      "Our stores carry thousands of products that are Made in Canada, Produced in Canada, or sourced from local Canadian farmers and entrepreneurs. Keep an eye out for this logo in our stores and flyers to easily find and support our communities. ",
  },
];

export default function OurFlyer() {
  return (
    <SiteContainer className="w-full pt-6 lgs:pt-12">        
      {bannerData.map(
        ({ Title, ImageUrl, Content, layout }, index) => (
            <Box
            key={index}
            className={`flex flex-col flex-wrap  lg:flex-nowrap xl:max-w-[1536px] [&>div>div>div>div]:min-h-auto lgs:[&>div>div>div>div]:min-h-[240px] max-w-[calc(100%-20px)] mx-auto [&>div>div>div]:mb-0 [&>div]:w-full [&>div]:lg:p-0 [&>div]:p-0 
              ${layout === "left-image" 
                ? "[&>div>div>div]:flex-row [&>div>div>div]:lg:flex-nowrap"
                : "[&>div>div>div]:flex-row-reverse [&>div>div>div]:flex-wrap  xl:[&>div>div>div>div:first-child]:!min-h-[240px] [&>div>div>div>div:first-child]:!min-h-min  [&>div>div>div]:lg:flex-nowrap [&>div>div>div>div:first-child]:bg-grey50"}`}
          >
            <InnerBannerBox
              imageUrl={ImageUrl}
              altText={Title}
              bgColor="green"
              className="max-w-[100%]"
              contentClassName="md:w-full !p-6 md:!p-8 lg:!px-[60px] lg:!py-[47px]  lg:w-[50%]"
              imgClassName="md:w-full md:!min-h-[350px] lg:w-[50%]"
            >
              <Box as="div" className="flex flex-col gap-2 md:gap-4">
                <Text
                  as="h2"
                  className="text-brandBlack text-3xl 2lg:text-5xl max-w-[400px]   md:max-w-[500px] lgs:w-full font-sans font-extrabold"
                >
                  {Title}
                </Text>
                <Box
                  as="div"
                  className="flex flex-col 2xs:flex-row items-center gap-4"
                >
                  <Text className="font-normal  text-base text-black">
                    {Content}
                  </Text>
                </Box>
              </Box>
            </InnerBannerBox>
          </Box>
        )
      )}
    </SiteContainer>
  );
}
