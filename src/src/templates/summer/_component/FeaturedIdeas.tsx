"use client";
import React from "react";
import "@/styles/emblaArticleSlider.css";
import "@/styles/emblaProductSlider.css";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import EmblaSlider from "@/components/EmblaSlider";
import OfferCard from "@/components/OfferCard";
import { Text } from "@dxp-feed/ui";

const FeaturedProductListing = ({ props, color } : any) => {
  return (
    <Box as="div" className={`${!color ? "lgs:pb-12 pb-6 mb-6 lgs:mb-12 bg-grey100":`pb-0 mb-0 ${color}` } `}>
      {props?.products && props?.products.length > 0 ? (
       <SiteContainer className="w-full mx-auto !pl-6 !pr-0 2md:!pl-12 lgs:!px-[48px]">
          <Box
            as="div"
            className="flex flex-col lg:gap-8 gap-6 featuredIdeas lg:ml-0 sm:ml-[-16px] ml-0"
          >
            <EmblaSlider
              align="start"
              containScrollSnap={"true"}
              thumbnails={false}
              showControls={true}
              options={{ loop: true, dragFree: true, align: "start" }}
              slidesPerView={{
                base: 1.2,
                sm: 2.07,
                ssm: 2.8,
                md: 3.32,
                lg: 4,
                xl: 5,
                xxl: 6,
              }}
              slidesToScroll={{
                base: 1,
                sm: 2,
                ssm: 2,
                md: 3,
                lg: 4,
                xl: 5,
                xxl: 6,
              }}
              className="embla_ProductSlider embla_ArticleSlider [&>div>div>div]:!pt-2 [&_.emblaembla__slide]:!bg-brandWhite [&>div>div>div>div]:!rounded-xl [&>div>div]:mr-0 [&>div>div]:pl-0 [&>div>div>div]:!ml-[-20px] md:[&>div>div>div]:!ml-auto lg:[&>div>div>div]:!ml-[-16px]"
            >
              {Array.isArray(props?.products) &&
                props?.products?.map((products: any) => (
                  <OfferCard
                    brand={true}
                    stockoutlabel={props?.stockoutlabel}
                    key={products.articleNumber}
                    item={products}
                    viewItemList={"Homepage - Compliments"}
                    viewItemListId={"1"}
                  />
                ))}
            </EmblaSlider>
          </Box>
        </SiteContainer>
      ) : (
        <Text as="h2" className="text-center p-6 lg:pb-12">
          {props?.message}
        </Text>
      )}
    </Box>
  );
};

export default FeaturedProductListing;
