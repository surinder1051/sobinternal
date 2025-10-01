"use client";
import EmblaSlider from "@/components/EmblaSlider";
import ImageWrapper from "@/components/ImageWrapper";
import { Button } from "@dxp-feed/ui/Button";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import Link from "@/components/Link";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const Banner = ({ props }: any) => {
  return (
    <Box className=" max-w-[1920px] mx-auto">
      <EmblaSlider
        align="center"
        options={{ loop: false, align: "start", dragFree: true }}
        slidesPerView={{ base: 1 }}
        slidesToScroll={{ base: 1 }}
        showControls={true}
        thumbnails={false}
        emblaControlsClassName="lgs:!flex lg:[&>div>button]:!flex [&>div>button]:!hidden"
        className="embla_mainSlider embla_summerSlider"
        nextBtnClassName="md!w-[80px]  4xl:!w-[100px]  4xl:!w-[100px] 7xl:!w-[140px]  8xl:!w-[200px]  !w-auto"
        prevBtnClassName="md!w-[80px]  4xl:!w-[100px]  4xl:!w-[100px] 7xl:!w-[140px]  8xl:!w-[200px]  !w-auto"
        dotsClassName=""
      >
        {props?.carouselList?.map((item: any, index: any) => (
          <Box key={index} className="summerSlides relative" as="div">
            <ImageWrapper
              src={ResponsiveImage({
                mobileImage: item?.mobileimage,
                tabletImage: item?.tabletImage,
                src: item?.image,
                imagePath: item?.image,
              })}
              alt={item?.imagealt}
              width="1920"
              height="350"
              className="w-full min-h-auto  embla_mainSlider  lg:min-h-[350px] md:min-h-[250px] min-h-[200px] object-cover md:object-[20%] object-[40%]"
              priority
            />
            <Box
              as="div"
              className="absolute flex justify-center  2xl:max-w-[500px] lg:max-w-[400px]  sm:max-w-[37%] max-w-[38%]  top-0 bottom-0 flex-col md:gap-4 gap-2 5xl:!ml-[calc((100%-1440px)/2)] 5xl:left-0 2md:left-[48px] left-[24px]"
            >
              <Text
                as="h1"
                className="font-sans font-extrabold lg:text-3xl md:text-xl xs:text-[16px] text-[14px] text-brandSecondary"
              >
                {item?.title}
              </Text>
              <Text
                as="p"
                className="md:text-body xs:text-[10px] text-[8px]"
              >{RenderHTML(item?.description)}</Text>

              <Button
                className="text-brandWhite px-6  md:!text-body text-[10px]"
                asChild
              >
                <Link
                  className="max-w-max text-brandWhite md:px-6 px-4 md:text-body text-[12px]"
                  href={item?.link ?? "#"}
                  aria-label={item?.linkAriaLabel}
                  target={item?.linktarget}
                >
                  {item?.linktitle}
                </Link>
              </Button>
            </Box>
          </Box>
        ))}
      </EmblaSlider>
    </Box>
  );
};

export default Banner;
