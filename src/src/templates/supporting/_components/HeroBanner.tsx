"use client"
import { InnerBannerFull } from "@dxp-feed/ui/InnerBannerFull";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { AemHost } from "@/utils/constant";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";

const HeroBanner = ({ props }: any) => {
  const currentImage = ResponsiveImage({
    mobileImage: props?.mobileimage,
    tabletImage: props?.tabletimage,
    src: props?.image,
    imagePath: props?.image,
  });
  return (
    <Box
      as="div"
      className="flex flex-col [&>div.w-full]:flex [&>div.w-full>div]:flex-1
        [&>div.w-full>div>div>div]:w-[41%] md:&>div.w-full>div]:pl-[58px] lg:[&>div.w-full>div]:pl-[50px] 4xl:[&>div.w-full>div]:pl-[0px] md:[&>div.w-full>div]:pl-[58px] [&>div.w-full>div>.row>div]:w-full [&>div.w-full>div>.row>div]:absolute [&>div.w-full>div>.row>div]:h-auto [&>div.w-full>div>.row>div]:bottom-0
        lgs:[&>div.w-full>div>.row>div]:relative lgs:[&>div.w-full>div>.row>div]:h-full 
        lgs:[&>div.w-full>div>.row>div]:py-12 [&>div.w-full>div]:pl-[38px]  [&>div.w-full>div>.row>div]:py-6"
    >
      {props?.image && (
        <InnerBannerFull
          imageSrc={currentImage}
          imageAlt={props?.imagealt && "Discover Canadian Women Entrepreneurs"}
          className="custom-container-class !bg-[#681243]"
          contentClass="gap-[10px] md:gap-4 px-3 pr-0 sm:pr-16 pt-6 pb-6 md:pt-12 md:pb-28 md:pb-12 lg:py-4"
          imageClass="h-[158px] md:h-[270px] 8xl:w-[55%] lg:h-[350px]"
        >
          <Text
            as="h1"
            className="font-sans text-3xl md:text-5xl lg:text-5xl font-bold text-brandWhite"
          >
            {props?.title}
          </Text>
          <Text as="p" className="text-base text-brandWhite">
            {props?.description}
          </Text>
        </InnerBannerFull>
      )}
    </Box>
  );
};

export default HeroBanner;
