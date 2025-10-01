"use client";
import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import ImageWrapper from "@/components/ImageWrapper";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";
import { RenderHTML } from "@/helpers/ServerFuncytions";
const SterlingPost = ({ props }: any) => {
  const imagePath = props?.[":items"]["column-1"][":items"]?.image;
  const currentImage = ResponsiveImage({
    mobileImage: imagePath?.mobileImage,
    tabletImage: imagePath?.tabletImage,
    src: imagePath?.src,
    imagePath: imagePath?.componentData?.image?.["repo:path"],
  });
  const imageAlt = props?.[":items"]["column-1"][":items"]?.image?.alt;
  const innerDescription = props?.[":items"]["column-2"][":items"]?.text?.text;

  return (
    <Box as="div">
      <SiteContainer className="w-full mx-auto">
        <Box
          as="div"
          className="mb-6 lgs:mb-12 flex flex-wrap md:flex-nowrap  gap-0  sm:gap-5 lgs:gap-8"
        >
          <Box
            as="div"
            className="w-full  sm:w-1/2 lgs:w-2/5 2lg:w-[396px] mb-6 sm:mb-0 [&>img]:w-full"
          >
            {currentImage && (
              <ImageWrapper
                src={currentImage}
                alt={imageAlt ?? ""}
                width={396}
                height={277}
                className="w-full"
              />
            )}
          </Box>
          <Box
            as="div"
            className="w-full sm:w-1/2 lgs:w-3/5 flex-1 flex flex-col justify-center"
          >
            <Box
              as="div"
              className="[&>h2]:text-xl hover:[&>h2>a]:no-underline [&>h2>a]:underline [&>h3]:font-sans [&>h3]:font-extrabold space-y-4  [&>h2]:font-sans [&>h2]:font-extrabold [&>h3]:text-xl  [&>p]:text-base [&>ul]:grid  [&>ul]:grid-cols-1 [&>ul]:!w-full 2md:[&>ul]:grid-cols-2 xl:[&>ul]:grid-cols-3 lgs:[&>ul]:w-[calc(100%-190px)]  [&>ul]:list-disc [&>ul]:pl-5 [&>ul>li]:text-body [&>p:empty]:hidden [&>a]:text-brandSecondary [&>a]:underline hover:[&>a]:no-underline"
            >{RenderHTML(innerDescription)}</Box>
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default SterlingPost;
