"use client";
import React, { useState } from "react";
import { SiteContainer } from "@/components/Container";
import { Box, Button, Text } from "@dxp-feed/ui";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";

const Video: React.FC = ({ props }: any) => {
  const [selectedVideoId, setSelectedVideoId] = useState<string>("");
  const handleVideoClick = (id: string) => {
    setSelectedVideoId(id);
  };
  return (
    <Box as="div" className="bg-outlineSoft py-6">
      <SiteContainer className="w-full flex flex-col">
        {props?.heading && (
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
        )}

        <Box
          as="div"
          className="w-full max-w-[550px] bg-brandBlack border border-brandWhite rounded-lg max-h-[380px] m-auto overflow-hidden"
        >
          <Box className="w-full h-[380px] relative rounded-lg">
            {selectedVideoId === "1" ? (
              <iframe
                className="w-full h-full rounded-lg"
                src={props?.videourl}
                title="Video Player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <>
                {props?.videoThumbnail && (
                  <ImageWrapper
                    src={AemHost + props?.videoThumbnail}
                    width={550}
                    height={380}
                    className="w-full h-full object-cover rounded-lg"
                    alt={props?.imagealt ?? ""}
                  />
                )}
                <Box
                  as="div"
                  onClick={() => handleVideoClick("1")}
                  className="absolute inset-0 bg-black/20 flex items-center justify-center cursor-pointer rounded-lg"
                >
                  <Button
                    aria-label="click to play video"
                    className="h-12 w-12 rounded-full bg-brandWhite flex items-center justify-center shadow-lg"
                  >
                    <Text
                      as="span"
                      className="demo-icon icon-play text-brandSecondary text-[14px]"
                    />
                  </Button>
                </Box>
              </>
            )}
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default Video;
