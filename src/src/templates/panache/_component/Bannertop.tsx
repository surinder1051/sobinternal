import React from "react";
import "@/styles/emblaShopSlider.css";
import "@/styles/emblaArticleSlider.css";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import Link from "@/components/Link";
import { InnerBannerBox } from "@dxp-feed/ui/InnerBannerBox";
import { SiteContainer } from "@/components/Container";
import { AemHost } from "@/utils/constant";

interface BannerItem {
  Title: string;
  ImageUrl: string;
  Content: string;
  layout?: "left-image" | "right-image";
  link?: string;
  linkText?: string;
}

// Static data list

export default function BannerCard({ props }: any) {
  const bannerData: BannerItem[] = [
    {
      Title: props?.title,
      ImageUrl: AemHost + props?.image,
      Content: props?.description,
      layout: props?.layout,
      link: props?.link,
      linkText: props?.linktitle,
    },
  ];
  return (
    <SiteContainer className="w-full lg:mb-12 mb-6">
      {bannerData.map(
        ({ Title, ImageUrl, Content, layout, link, linkText }, index) => (
          <Box
            key={index}
            className={`flex flex-col flex-wrap lg:flex-nowrap [&>div>div>div]:lg:mt-2 xl:max-w-[1536px] max-w-[calc(100%-20px)] mx-auto [&>div>div>div]:mt-5 [&>div>div>div]:mb-0 [&>div]:w-full [&>div]:lg:p-0  [&>div]:p-0 
             ${layout === "left-image" ? "flex-row bannertop" : "[&>div>div>div]:flex-row-reverse [&>div>div>div]:flex-wrap [&>div>div>div]:lg:flex-nowrap"}`}
          >
            <InnerBannerBox
              imageUrl={ImageUrl}
              altText={Title}
              bgColor="green"
              className="max-w-[100%]"
              contentClassName="md:w-full bg-[#44266E] !p-6 lg:!p-8 lg:!p-[60px] lg:w-[42%]"
              imgClassName="md:w-full md:!min-h-[350px] lg:order-0 lg:w-[66%]"
            >
              <Box as="div" className="flex flex-col gap-4">
                <Text
                  as="h3"
                  className="text-brandWhite text-3xl font-sans font-extrabold"
                >
                  {Title}
                </Text>
                <Box
                  as="div"
                  className="flex flex-col 2xs:flex-row items-center gap-4"
                >
                  <Text
                    as="p"
                    className="font-normal  text-base text-brandWhite"
                  >
                    {Content}
                  </Text>
                </Box>

                {link && (
                  <Link
                    href={link}
                    className="font-body !text-base w-full 2xs:w-auto max-w-max text-brandWhite flex gap-2 mt-2"
                    aria-label={linkText}
                  >
                    <Text as="span" className="font-bold">
                      {linkText}
                    </Text>
                    <Text as="span" className="icon icon-right-arrow"></Text>
                  </Link>
                )}
              </Box>
            </InnerBannerBox>
          </Box>
        )
      )}
    </SiteContainer>
  );
}
