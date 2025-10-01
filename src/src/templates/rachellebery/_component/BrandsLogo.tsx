import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import { Box } from "@dxp-feed/ui/Box";
import React from "react";

const BrandsLogo = ({ props }: any) => {
  return (
    <Box>
      <SiteContainer className="pb-12">
        <Box
          as="div"
          className="[&_img]:!relative  flex-col items-center sm:flex-row  flex gap-6 lg:gap-10 flex-wrap sm:justify-between
           w-full sm:w-auto [&_img]:!w-auto  [&_img]:max-w-[180px] [&_img]:!h-auto [&>img]:min-h-[75px]"
        >

          {props?.logoimages?.map((item: any, index: number) => (
            <ImageWrapper
              key={index + "ww"}
              src={AemHost + item?.image}
              alt={item?.alt ?? "rachelle-bery"}
              fill
            />
          ))}
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default BrandsLogo;
