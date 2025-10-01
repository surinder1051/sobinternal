"use client";
import React, { useState } from "react";
import { SiteContainer } from "@/components/Container";
import { Box, Button, Text } from "@dxp-feed/ui";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";

const SteakHouseVideo = ({ props }: any) => {
  const [selectedVideoId, setSelectedVideoId] = useState<string>("");
  const handleVideoClick = (id: string) => {
    setSelectedVideoId(id);
  };

  const aspectRatioClasses = `
    aspect-[16/9]
    sm:aspect-auto sm:h-[306px]
    xs:aspect-auto xs:h-[213px]
    lgs:h-[460px]
  `;

  const imageClasses = `
    w-full object-cover rounded-lg
    h-full
  `;

  return (
    <Box as="div" className="bg-grey100 py-6 lgs:py-12  mb-6 lg:mb-12">
      <SiteContainer className="w-full flex flex-col">
        <Box as="div">
          <Box as="div" className="mb-6 lgs:mb-8">
            <Text
              as="h3"
              className="font-sans text-2xl sm:text-3xl text-left md:text-center"
            >
              {props?.heading}
            </Text>
          </Box>
        </Box>
        <Box className="w-full">
          <Box className="h-full rounded-lg">
            {selectedVideoId === "1" ? (
              <Box
                as="div"
                className={`w-full bg-black border border-white rounded-lg overflow-hidden ${aspectRatioClasses}`}
              >
                <iframe
                  className="w-full h-full"
                  src={props?.videourl}
                  title="Video 1"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </Box>
            ) : (
              <Box
                className={`relative cursor-pointer  ${aspectRatioClasses}`}
                onClick={() => handleVideoClick("1")}
              >
                <ImageWrapper
                  src={AemHost + props?.videoThumbnail}
                  width={1440}
                  height={460}
                  className={imageClasses}
                  alt={props?.imagealt ?? ""}
                />
                <Button
                  aria-label="click to play video"
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-white  border-none flex items-center justify-center shadow-lg"
                >
                  <Text
                    as="span"
                    className="relative demo-icon icon-play text-black text-[14px]"
                  />
                </Button>
              </Box>
            )}
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default SteakHouseVideo;
