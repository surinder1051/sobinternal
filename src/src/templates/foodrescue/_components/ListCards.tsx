"use client";
import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { InnerBannerBox } from "@dxp-feed/ui/InnerBannerBox";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";
import { RenderHTML } from "@/helpers/ServerFuncytions";
const ListCards: React.FC = ({ props }: any) => {

  const column1 = props?.[":items"]?.["column-1"];
  const column2 = props?.[":items"]?.["column-2"];
  const imageAlt = column1?.[":items"]?.image?.id || "default image";
  const textContent = column2?.[":items"]?.text?.text || "";
  const bannerImage = column1?.[":items"]?.image;
  const currentImage = ResponsiveImage({
    mobileImage: bannerImage?.mobileImage,
    tabletImage: bannerImage?.tabletImage,
    src: bannerImage?.src,
    imagePath: bannerImage?.componentData?.image?.["repo:path"]
  });
  return (
    <SiteContainer>
      <Box className="flex flex-col [&>div]:w-full py-6 lgs:py-6 [&>div>div>div]:!rounded-none [&>div>div>div]:pb-6 [&>div>div>div]:border-grey350 [&>div>div>div]:border-b [&>div>div>div]:border-solid [&>div:last-child>div>div]:border-0 [&>div:last-child>div>div]:mb-0 [&>div:last-child>div>div]:py-0">
        {currentImage && (
          <InnerBannerBox
            imageUrl={currentImage}
            altText={imageAlt}
            bgColor=""
            width="464"
            height="325"
            className="max-w-[100%] custom-container-class"
            contentClassName="md:w-full md:min-h-full !p-0 md:!p-0 bg-brandWhite lg:w-[65%]]"
            imgClassName="md:w-full md:min-h-[325px] lg:order-0 lg:w-[50%] [&_img]:!relative [&_img]:rounded-xl 2xl:[&_img]:object-cover [&_img]:object-contain"
          >
            <Box
              as="div"
              className="flex flex-col mt-6 lg:mt-0 lg:px-8 [&_a]:text-body [&>p]:mb-6 [&>p:nth-child(4)]:mb-0  lgs:[&>p:nth-child(4)]:mb-6 [&>p:nth-child(3)]:mb-0 [&_a]:mt-6 [&_a]:text-brandSecondary [&_a]:font-bold [&_a]:hover:underline [&_a]:inline-block [&_h2]:text-brandBlack [&_h2]:text-xl [&_h2]:font-sans [&_h2]:font-extrabold [&_h2]:lg:w-full [&_h2]:mb-4
            "
            >{RenderHTML(textContent)}</Box>
          </InnerBannerBox>
        )}
      </Box>
    </SiteContainer>
  );
};
export default ListCards;
