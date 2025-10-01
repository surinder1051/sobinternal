"use client";
import React from "react";
import { Box, Text } from "@dxp-feed/ui";
import ImageWrapper from "@/components/ImageWrapper";

interface VideoCardProps {
  video: any;
  onClick: (videourl: string) => void;
  videoSlug: string;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onClick, videoSlug }) => {
  const {
    name,
    featuredImage, // Default thumbnail if not provided
    videourl,
  } = video;
  return (
    <Box
      as="div"
      className="video-card cursor-pointer rounded-lg overflow-hidden flex flex-col gap-4"
      onClick={() => (videourl ? onClick("https://" + videourl?.split("//")[1]) : null)}
    >
      <Box as="div" className="videoImagePanel relative">
        <ImageWrapper
          src={featuredImage?.["_publishUrl"] ?? "/dummy_image.png"}
          alt={name}
          width={1920}
          height={100}
          className="w-full h-64 object-cover rounded-[12px]"
        />
        {videourl && (
          <Box className="absolute top-1/2 left-1/2 transform -translate-x-1/2 shadow-lg -translate-y-1/2 h-12 w-12 rounded-full bg-brandWhite flex items-center justify-center">
            <Text as="span" className="relative demo-icon icon-play text-brandBlack text-[16px]" />
          </Box>
        )}
      </Box>

      <Box>
        <Text as="h2" className="font-bold text-base" data-videoslug={videoSlug || ""}>
          {name || "Unnamed Video"}
        </Text>
      </Box>
    </Box>
  );
};
export default VideoCard;
