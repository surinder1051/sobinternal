"use client"
import { Text } from "@dxp-feed/ui/Text";
import ImageWrapper from "@/components/ImageWrapper";
import { SiteContainer } from "@/components/Container";
import { Box } from "@dxp-feed/ui/Box";
import { AemHost } from "@/utils/constant";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const TimeLineBanner = ({ props }: any) => {
  const currentImage = ResponsiveImage({
    mobileImage: props?.mobileimage,
    tabletImage: props?.tabletimage,
    src: props?.image,
    imagePath: props?.image,
  });
  return (
    <Box as="div" className="relative w-full overflow-hidden">
      <SiteContainer className="relative z-[1]">
        <Box as="div" className="py-[60px] md:py-[71px] lgs:py-[101px]">
          <Box
            as="div"
            className="flex xl:flex-row md:flex-row sm:flex-row relative justify-between gap-[70px]"
          >
            <Box
              as="div"
              className=" xl:w-[calc(100%-476px)] w-[calc(100%-110px)] 
           3xs:w-[calc(100%-100px)]  md:w-full  2md:w-[calc(100%-170px)] flex flex-col items-start justify-center"
            >
              <Text
                as="h1"
                className="font-sans text-3xl xxss:text-xl 4xs:text-xl 3xs:text-xl 2xs:text-xl  xs:text-2xl
                sm:text-3xl md:text-4xl 2md:text-5xl  font-bold text-brandWhite  pb-0 leading-[60px]"
              >
                {props?.title}
              </Text>
              <Text
                as="p"
                className="xl:text-base text-body text-brandWhite w-full  mt-2 2lg:mt-4 text-left font-normal  max-w-[812px] "
              >{RenderHTML(props?.description)}</Text>
            </Box>
            <Box
              as="div"
              className="flex flex-col  justify-center items-end sm:pr-4 "
            >
              <ImageWrapper
                src={currentImage}
                alt={props?.alt || "canada flag sobeys"}
                width={100}
                height={128}
                className=" xl:relative absolute 
              3xs:right-[14px] sm:right-[-3px] lg:right-[-25px] bottom-0 md:w-[100px] w-[75px]"
              />
            </Box>
          </Box>
        </Box>
      </SiteContainer>
      <div className="absolute top-0 right-0 w-full h-full">
        <ImageWrapper
        fill
          src={AemHost + props?.bgimage}
          alt="Section Global Reach Background"
          style={{ objectFit: "cover" }}
        />
      </div>
    </Box>
  );
};

export default TimeLineBanner;
