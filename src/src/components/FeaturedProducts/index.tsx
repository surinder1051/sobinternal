"use client";
import { Box } from "@dxp-feed/ui/Box";
import "@/styles/emblaShopSlider.css";
import "@/styles/emblaArticleSlider.css";
import { SiteContainer } from "@/components/Container";
import EmblaFeaturedProductSlider from "@/templates/slider/emblaFeaturedProductSlider";
export default function FeaturedProducts({ props }: any) {

  return (
    <Box as="div">
      <SiteContainer className="w-full mx-auto !pl-6 !pr-0 2md:!pl-12 lgs:!px-[48px]  pb-3 lg:pb-6">
        <Box as="div" className="flex flex-col [&>div>section_div>div]:pt-1">
        <EmblaFeaturedProductSlider
              base={1.2}
              sm={2.07}
              ssm={2.8}
              md={3.32}
              lg={4}
              xl={5}
              xxl={6}
              productIds={props?.productIds}
              displayedFrom={"productDetail"}
            />
        </Box>
      </SiteContainer>
    </Box>
  );
}
