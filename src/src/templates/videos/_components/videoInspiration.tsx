"use client";
import React, { useState } from "react";
import { SiteContainer } from "@/components/Container";
import EmblaSlider from "@/components/EmblaSlider";
import { Box, Button, Text } from "@dxp-feed/ui";
import ImageWrapper from "@/components/ImageWrapper";
const Videos = [
  {
    id: "1",
    label: "Sobeys: Learn How to Make Perfect Mini Yorkshire Puddings",
    video: "https://www.youtube.com/embed/99VmXZ7k9Ac?autoplay=1",
    image: "/video/video-thumbnail-1.jpg",
  },
  {
    id: "2",
    label: "Geneviève Everell - Comment faire frire un sushi (French only)",
    video: "https://www.youtube.com/embed/E1LWwaxKFeI?autoplay=1",
    image: "/video/video-thumbnail-2.jpg",
  },
  {
    id: "3",
    label: "Onigiris tout saumon par Geneviève Everell (French only)",
    video: "https://www.youtube.com/embed/99VmXZ7k9Ac?autoplay=1",
    image: "/video/video-thumbnail-3.jpg",
  },
  {
    id: "4",
    label: "Onigiris tout saumon par Geneviève Everell (French only)",
    video: "https://www.youtube.com/embed/99VmXZ7k9Ac?autoplay=1",
    image: "/video/video-thumbnail-4.jpg",
  },
  {
    id: "5",
    label: "Sobeys: Learn How to Make Perfect Mini Yorkshire Puddings",
    video: "https://www.youtube.com/embed/E1LWwaxKFeI?autoplay=1",
    image: "/video/video-thumbnail-1.jpg",
  },
  {
    id: "6",
    label: "Onigiris tout saumon par Geneviève Everell (French only)",
    video: "https://www.youtube.com/embed/99VmXZ7k9Ac?autoplay=1",
    image: "/video/video-thumbnail-2.jpg",
  },
  {
    id: "7",
    label: "Onigiris tout saumon par Geneviève Everell (French only)",
    video: "https://www.youtube.com/embed/E1LWwaxKFeI?autoplay=1",
    image: "/video/video-thumbnail-3.jpg",
  },
];

const VideoInspiration: React.FC = () => {
  const [selectedVideoId, setSelectedVideoId] = useState<string>("");

  const handleVideoClick = (id: string) => {
    setSelectedVideoId(id);
  };

  return (
    <Box
      as="div"
      className="w-full pb-[24px] md:pb-[24px] lg:pb-[48px] flex items-center justify-center flex-col gap-4"
    >
      <SiteContainer className="w-full flex flex-col">
        <Text as="h2" className="font-sans text-2xl 2xs:text-3xl text-left mb-2">
          Inspirations
        </Text>
        <Text as="p" className="font-normal text-base text-left mb-4">
          Perfectly crafted to inspire, engage, and captivate.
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
          {Videos.map((video) => (
            <Box key={video.id} className="h-full rounded-lg">
              {video.id === selectedVideoId ? (
                <Box
                  as="div"
                  className="w-full h-[calc(100%-15px)] bg-brandBlack border-[1px] border-brandWhite rounded-lg max-h-[606px]"
                >
                  <iframe
                    className="w-full h-full rounded-lg"
                    src={video.video}
                    title="Video Player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </Box>
              ) : (
                <Box className="relative before:content-[''] before:absolute before:rounded-lg before:w-full before:h-full before:bg-[rgba(0,0,0,0.20)] before:block;">
                  <ImageWrapper
                    src={video.image}
                    width={357}
                    height={635}
                    className="main-image w-full rounded-lg h-[calc(100%-15px)] md:min-h-[606px] md:max-h-[606px] object-cover"
                    alt="slider image"
                  />
                  <Box
                    as="div"
                    onClick={() => handleVideoClick(video.id)}
                  >
                           <Button
                           aria-label="play icon"
                        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 shadow-lg -translate-y-1/2 h-12 w-12 rounded-full bg-brandWhite flex items-center justify-center">
                      <Text
                        as="span"
                        className="relative demo-icon icon-play text-brandBlack text-[14px]"
                      />
                    </Button>
                  </Box>
                </Box>
              )}
              <Text as="h3" className="font-bold pt-4">
                {video.label}
              </Text>
            </Box>
          ))}
        </EmblaSlider>
      </SiteContainer>
    </Box>
  );
};

export default VideoInspiration;
