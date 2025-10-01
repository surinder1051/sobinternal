"use client";

import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { InnerBannerFull } from "@dxp-feed/ui/InnerBannerFull";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";

const MakeGiftCardBanner = (props?: any) => {
  const bannerData = props?.props;

  const currentImage = ResponsiveImage({
    mobileImage: bannerData?.mobileimage,
    tabletImage: bannerData?.tabletimage,
    src: bannerData?.image,
    imagePath: bannerData?.image,
  });

  return (
    <Box>
      <Box
        as="div"
        className="flex flex-col min-[1921px]:max-w-[1440px] min-[1921px]:mx-auto"
      >
        {currentImage && (
          <InnerBannerFull
            imageSrc={currentImage}
            imageAlt={bannerData?.imageAlt || "Banner Image"}
            className="custom-container-class !bg-[#E9E3D2] 
              justify-between 
              [&>div:nth-child(2)]:lg:w-auto 
              [&>div:nth-child(2)]:2xs:w-[40%]
              [&>div:nth-child(2)]:xs:w-[50%]
              [&>div:nth-child(2)]:w-[100%]
              [&>div:nth-child(2)]:lg:m-auto
              [&>div:nth-child(2)]:lg:px-12
              [&>div:nth-child(2)]:m-0 
              [&>div:nth-child(2)]:2md:pl-12
              [&>div:nth-child(2)]:pl-6
              [&>div:nth-child(2)]:2xs:pr-0
              [&>div:nth-child(2)]:pr-6

              [&>div]:lg:w-[100%] 
              [&>div:nth-child(3)]:lg:!w-[70%] 
              [&>div:nth-child(3)]:7xl:!w-[67%]
              [&>div:nth-child(3)]:!w-0 
              [&>div>div]:m-0 
              flex 
              2xs:flex-row-reverse
              flex-col-reverse
              2xs:flex-nowrap
              flex-wrap
              items-center 
              lg:block"
            contentClass="gap-4 pl-0 md:pt-12 md:pb-28 md:pb-12 w-[100%] lg:w-[30%] py-[25px] 2md:py-[45px]  2md:pl-0"
            imageClass="4xs:h-[180px] xs:h-[158px] sm:h-[216px] md:h-[270px] ml-auto w-[90%] 2xs:w-[60%]  xs:w-[63%]
              lg:w-[70%] 7xl:w-[67%]  2xs:h-[150px] lg:h-[350px] [&_img]:object-right [&_img]:pl-5 [&_img]:lg:object-left [&_img]:2md:object-[-44px] [&_img]:xs:object-left"
          >
            {bannerData?.title && (
              <Text
                as="h1"
                className="font-sans text-[24px] text-center 2xs:text-left 2xs:text-xl max-w-[100%] sm:max-w-[196px] md:max-w-[250px] lg:max-w-[100%] xs:text-2xl  sm:text-3xl md:text-4xl 2md:text-5xl font-bold text-purple100"
              >
                {bannerData?.title}
              </Text>
            )}
          </InnerBannerFull>
        )}
      </Box>
    </Box>
  );
};

export default MakeGiftCardBanner;
