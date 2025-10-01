"use client";
import { Text } from "@dxp-feed/ui/Text";
import { Box } from "@dxp-feed/ui/Box";
import { Button } from "@dxp-feed/ui/Button";
import { InnerBannerFull } from "@dxp-feed/ui/InnerBannerFull";
import Link from "@/components/Link";
import { ResponsiveImage } from "@/components/Common/ResponsiveImage";

const VoliaSobeysGrid = (props?: any) => {
  const voilaBanner = props?.props;
  const currentImage = ResponsiveImage({
    mobileImage: voilaBanner?.mobileimage,
    tabletImage: voilaBanner?.tabletimage,
    src: voilaBanner?.image,
    imagePath: voilaBanner?.image,
  });
  return (
    <Box as="div" className="flex flex-col" role="banner">
      {voilaBanner?.image && (
        <InnerBannerFull
          imageSrc={currentImage}
          imageAlt={voilaBanner?.alt}
          color="green"
          className="custom-container-class"
          contentClass="gap-4 px-3 pt-6 py-12 lg:py-4"
          imageClass="h-[158px] md:h-[270px] lg:h-[350px]"
        >
          {voilaBanner?.title && (
            <Text
              as="h1"
              className="font-sans text-3xl md:text-5xl xl:max-w-[80%] font-bold text-brandWhite"
            >
              {voilaBanner?.title}
            </Text>
          )}

          <Button
            variant="outline"
            asChild
            className=" font-normal text-body &:hover![border-2] !border-brandWhite max-w-max px-6"
          >
            <Link
              aria-label={voilaBanner?.ariaLabel || voilaBanner?.linkTitle}
              target={voilaBanner?.linktarget || "_self"}
              href={voilaBanner?.link ?? "#"}
              tabIndex={-1}
              className="font-normal text-body &:hover![border-2] !border-brandWhite max-w-max px-6"
            >
              {voilaBanner?.linktitle}
            </Link>
          </Button>
        </InnerBannerFull>
      )}
    </Box>
  );
};

export default VoliaSobeysGrid;
