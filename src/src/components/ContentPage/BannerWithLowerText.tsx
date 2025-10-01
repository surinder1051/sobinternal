"use client";
import ImageWrapper from "@/components/ImageWrapper";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { AemHost } from "@/utils/constant";
import { useState } from "@/utils/hooks/reactUseCustomHooks";
import { Button } from "@dxp-feed/ui/Button";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const Banner = ({ props }: any) => {
  const [playVideo, setplayVideo] = useState(false);

  return (
    <Box
      as="div"
      className="z-40 flex-col mb-6 article-banner flex items-center justify-center"
    >
      {!playVideo ? (
        <Box
          as="div"
          className="relative w-full before:content-[2''] before:absolute before:rounded-lg before:w-full before:h-full before:bg-[rgba(0,0,0,0.20)] before:block;"
        >
          <ImageWrapper
            alt={props?.bannerimgalt ?? "Image description"}
            src={
              props?.video && props?.video != ""
                ? AemHost + props?.thumbnail
                : AemHost + props?.image
            }
            height={props?.bannerimgHeight || 350}
            width={props?.bannerimgWidth || 1920}
            className="max-h-[350px] object-cover w-full lg:h-[350px] 2md:h-[270px] sm:h-[190px] md:h-[250px] xxss:h-[100px] 2xs:h-[140px] xs:h-[160px]"
          />

          <Box className="absolute left-0 right-0 top-[50%]">
            {props?.video != "" && props?.video != null && (
              <Button className="absolute top-1/4 left-1/2 transform  -translate-x-1/3 shadow-lg -translate-y-1/2 h-12 w-12 rounded-full bg-brandWhite flex items-center justify-center">
                <Text
                  as="span"
                  aria-label="demo icon"
                  className="relative demo-icon icon-play text-brandBlack  text-[14px]"
                  onClick={() => {
                    setplayVideo(true);
                  }}
                />
              </Button>
            )}
          </Box>
        </Box>
      ) : (
        <iframe
          src={props?.video}
          title="Video"
          className="object-cover w-full 8xl:h-[810px] 7xl:h-[710px] 6xl:h-[750px] 5xl:h-[700px] 4xl:h-[650px] 3xl:h-[610px] 2xl:h-[580px] xl:h-[540px] 2lg:h-[510px] lg:h-[430px] lgs:h-[420px]  2md:h-[350px] md:h-[320px] sm:h-[290px] xs:h-[210px] 2xs:h-[195px] 3xs:h-[170px] 4xs:h-[160px] xxss:h-[150px]"
        />
      )}
      {props?.title && (
        <Box as="div" className="xl:w-[1196px] w-full mx-auto">
          <Box
            as="div"
            className={`flex flex-col justify-center items-center ${props?.titlebgColor || "bg-brandSecondary"} xl:mt-[-55px] relative p-6 md:p-12 w-full`}
          >
            <Text
              as="h1"
              className="[text-brandWhite text-3xl md:text-5xl font-sans w-full text-center text-brandWhite"
            >{RenderHTML(props?.title)}</Text>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default Banner;
