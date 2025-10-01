"use client";
import { Box } from "@dxp-feed/ui/Box";
import ImageWrapper from "@/components/ImageWrapper";
import { AemHost } from "@/utils/constant";
import { SiteContainer } from "@/components/Container";
import Link from "@/components/Link";

export const BottomImage = (props?: any) => {
  const VoilaBottomImage = props?.props;
  return (
    <SiteContainer>
      <Box className="flex justify-center items-center w-full ">
        <Link href={VoilaBottomImage?.imageLink?.url ?? "#"} target={VoilaBottomImage?.imageLink?.attributes?.target} className="w-full">
        <ImageWrapper
        alt={VoilaBottomImage?.alt || "Grocery Image"}
        width={700}
        src={AemHost + VoilaBottomImage?.src}
        height={540}
        className="w-full rounded-xl"
      />
        </Link>
      
    </Box>
    </SiteContainer>
  );
};

export default BottomImage;
