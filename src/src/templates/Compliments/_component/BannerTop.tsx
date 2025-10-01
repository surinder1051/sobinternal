"use client";
import { Text } from "@dxp-feed/ui/Text";
import { InnerBannerFull } from "@dxp-feed/ui/InnerBannerFull";
import { Box } from "@dxp-feed/ui/Box";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const BannerCard = ({ props }: { props: any }) => {
  const bannerData = props;
  const currentImage = ResponsiveImage({
    mobileImage: bannerData?.mobileimage,
    tabletImage: bannerData?.tabletimage,
    src: bannerData?.image,
    imagePath: bannerData?.image,
  });
  return (
    <Box as="div" className="flex flex-col">
      {currentImage && (
        <InnerBannerFull
          imageSrc={currentImage}
          imageAlt="banner"
          color="green"
          className="custom-container-class !bg-[#D44325]"
          contentClass="gap-4 px-3 sm:px-3 pt-6 py-6 sm:py-12 lg:py-4"
          imageClass="h-full w-full lg:w-[50%] md:[&>img]:absolute [&>img]:!relative "
        >
          <Box as="div" className="flex flex-col gap-4">
            <Text
              as="h2"
              className="text-brandWhite font-sans font-extrabold  text-3xl 2lg:text-5xl max-w-[300px] sm:max-w-full lgs:max-w-[424px]"
            >
              {props?.title}
            </Text>
            <Box
              as="div"
              className="flex flex-col 2xs:flex-row items-center gap-4"
            >
              <Text
                className="font-normal  text-body lgs:text-base text-brandWhite"
              >{RenderHTML( props?.description)}</Text>
            </Box>
          </Box>
        </InnerBannerFull>
      )}
    </Box>
  );
};

export default BannerCard;
