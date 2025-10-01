"use client";
import ImageWrapper from "@/components/ImageWrapper";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import React, { useState } from "react";
import VideoModal from "./videoModal";
import { AemHost } from "@/utils/constant";
import { SiteContainer } from "@/components/Container";
import { Button } from "@dxp-feed/ui";
import { RenderHTML } from "@/helpers/ServerFuncytions";

const BusinesswithSobeys: React.FC<any> = ({ props }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVideoUrl, setSelectedVideoUrl] = useState<string | null>(null);

  const videoData = Array.from({ length: 12 }, (_, index) => ({
    id: (index + 1).toString(),
    thumbnailUrl: "",
    videoUrl: props?.videoPath,
  }));

  const handleVideoClick = (videoUrl: string) => {
    setSelectedVideoUrl(videoUrl);
    setIsModalOpen(true);
  };
  return (
    <Box as="section" className="bg-brandWhite py-6 lgs:py-12">
      <SiteContainer>
        <Box
          as="div"
          className="grid grid-cols-1 xl:grid-cols-2 items-center bg-grey100 rounded-b-lg  2md:rounded-l-lg"
        >
          <Box
            as="div"
            className="order-2 xl:order-1 p-6 xl:px-[60px] md:py-[18px] space-y-4"
          >
            <Text
              as="h3"
              className="font-sans text-2xl font-bold text-brandBlack"
            >
              {props?.title}
            </Text>
            <Box
              as="div"
              className="builder-content text-body font-normal text-brandBlack space-y-4"
            >
              {props?.description && (
                <Text
                  as="p"
                  className="[&>p]:text-body [&>ul>li]:text-body [&>p]:mb-4  [&>p:last-child]:mt-4 empty:[&>p]:hidden [&>ul]:pl-6 [&>ul]:list-outside [&>ul]:list-disc"
                >
                  {RenderHTML(props?.description)}
                </Text>
              )}
            </Box>
          </Box>
          <Box
            as="div"
            className="order-1 xl:order-2 cursor-pointer rounded-t-lg 2md:rounded-none 2md:rounded-r-lg overflow-hidden flex flex-col gap-4"
          >
            <Box as="div" className="relative">
              {props?.image && (
                <ImageWrapper
                  src={AemHost + props?.image}
                  alt={`video banner`}
                  width={1920}
                  height={460}
                  className="w-full h-auto object-cover"
                />
              )}
              {videoData[0].videoUrl && (
                <Button
                  variant={"outline"}
                  onClick={() => handleVideoClick(videoData[0].videoUrl)}
                  aria-label={`open video`}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 shadow-lg -translate-y-1/2 h-12 w-12 rounded-full bg-brandWhite flex items-center justify-center"
                >
                  <Text
                    as="span"
                    className="relative demo-icon icon-play text-[12px]"
                  />
                </Button>
              )}
            </Box>
          </Box>
        </Box>

        <VideoModal
          isModalOpen={isModalOpen}
          closeModal={() => setIsModalOpen(false)}
          videoUrl={selectedVideoUrl || ""}
        />
      </SiteContainer>
    </Box>
  );
};

export default BusinesswithSobeys;
