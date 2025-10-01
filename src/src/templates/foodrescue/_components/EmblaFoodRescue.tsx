"use client";
import React, { useState } from "react";
import { SiteContainer } from "@/components/Container";
import EmblaSlider from "@/components/EmblaSlider";
import { Box, Button, Text } from "@dxp-feed/ui";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";

const EmblaFoodRescue: React.FC = ({ props }: any) => {
  const [selectedVideoUrl, setSelectedVideoUrl] = useState<string>("");
  const handleVideoClick = (videoUrl: string) => {
    setSelectedVideoUrl(
      videoUrl.replace("youtu.be/", "www.youtube.com/embed/")
    );
  };
  return (
    <Box
      as="div"
      className="bg-[#F4F4F4]  w-full pb-[24px] md:pb-[24px] lg:pb-[48px] flex items-center justify-center flex-col lg:py-12 py-6 gap-4"
    >
      <SiteContainer className="w-full flex flex-col gap-8">
        <Text as="h2" className="font-sans text-2xl 2xs:text-3xl text-center">
          {props?.label}
        </Text>

        <EmblaSlider
          align="center"
          options={{ loop: true, align: "start", dragFree: true }}
          slidesPerView={{ base: 1, sm: 1, md: 2, lg: 3, xl: 4, xxl: 4 }}
          slidesToScroll={{
            base: 1,
            sm: 1,
            md: 2,
            lg: 3,
            xl: 5,
            xxl: 4,
          }}
          showControls={true}
          thumbnails={false}
          className="embla_ShopSlider embla_ArticleSlider"
        >
          {Array.isArray(props?.list) &&
            props?.list
              ?.filter((item: any) => item?.video && item?.image)
              .map((video: any) => {
                if (video?.image && video?.video)
                  return (
                    <Box key={video.id} className="h-full rounded-lg">
                      {video?.video == selectedVideoUrl ? (
                        <Box
                          as="div"
                          className="w-full h-[calc(100%-15px)] bg-brandBlack border-[1px] border-brandWhite rounded-lg max-h-[606px]"
                        >
                          <iframe
                            className="w-full h-full rounded-lg"
                            src={video?.video}
                            title="Video Player"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          ></iframe>
                        </Box>
                      ) : (
                        <Box className="relative before:content-[''] before:absolute before:rounded-lg before:w-full before:h-full before:bg-[rgba(0,0,0,0.20)] before:block;">
                          {video?.image && (
                            <ImageWrapper
                              src={`${AemHost + video?.image}`}
                              width={357}
                              height={635}
                              className="main-image w-full rounded-lg  h-[calc(100%-15px)] md:min-h-[606px]  md:max-h-[606px] object-cover"
                              alt={video?.imagealt}
                            />
                          )}

                          <Box
                            as="div"
                            onClick={() => handleVideoClick(video?.video)}
                          >
                            <Button
                              aria-label="click to play video"
                              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 shadow-lg -translate-y-1/2 h-12 w-12 rounded-full bg-brandWhite flex items-center justify-center"
                            >
                              <Text
                                as="span"
                                className="relative demo-icon icon-play text-brandBlack  text-[14px]"
                              />
                            </Button>
                          </Box>
                        </Box>
                      )}
                      <Text as="h3" className="font-bold pt-4">
                        {video.label}
                      </Text>
                    </Box>
                  );
              })}
        </EmblaSlider>
      </SiteContainer>
    </Box>
  );
};

export default EmblaFoodRescue;
