import ImageWrapper from "@/components/ImageWrapper";
import { CustomRuleInfo } from "@/utils/types/algolia";
import { Box, Button, Text } from "@dxp-feed/ui";
import Link from "@/components/Link";
import React from "react";

type RedirectTileProps = Readonly<{
  redirectData: CustomRuleInfo;
  onClick: () => void;
}>;
export default function RedirectTile({
  redirectData,
  onClick,
}: RedirectTileProps) {
  return (
    <Link
      href={redirectData?.redirectURL}
      className="card w-full mt-[12px] flex rounded-[12px] overflow-hidden bg-brandSecondary flex-wrap items-center flex-row"
      onClick={onClick}
    >
      <Box as="div" className="relative  h-full w-full lg:w-1/2">
        <ImageWrapper
          priority
          className={`!relative !w-[728px] mx-auto !h-[100px] md:!h-[120px] lg:h-[96px] lg:max-h-[116px] object-cover`}
          src={
            redirectData?.cardImage
              ? redirectData.cardImage
              : "/searchBanner.jpg"
          }
          fill
          alt={"searchBanner"}
        />
      </Box>
      <Box
        className={
          "flex align-baseline flex-col lg:flex-row justify-between lg:items-center w-full gap-4 lg:w-1/2 p-[16px] lg:p-[28px]"
        }
      >
        <Box>
          <Text
            as="h3"
            className="self-center text-base text-white font-bold  flex-1 line-clamp-2"
          >
            {redirectData?.cardTitle}
          </Text>
        </Box>

        <Box className="flex">
          <Button
            variant="outline"
            className="max-h-[60px] lg:max-w-[170px] text-[14px] px-[24px] py-[10px] hover:border-brandWhite"
            aria-label={redirectData?.cardCTAText}
          >
            <Text className="line-clamp-2">{redirectData?.cardCTAText}</Text>
          </Button>
        </Box>
      </Box>
    </Link>
  );
}
