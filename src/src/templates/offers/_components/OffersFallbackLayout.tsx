import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { Button } from "@dxp-feed/ui/Button";
import ImageWrapper from "@/components/ImageWrapper";

interface IOffersFallbackLayout {
  fallbackTitle: string;
  fallbackDescription: string;
  actionText?: string;
  action?: () => void;
}

export default function OffersFallbackLayout({
  action,
  actionText,
  fallbackDescription,
  fallbackTitle,
}: IOffersFallbackLayout) {
  return (
    <Box
      as="div"
      style={{
        background:
          "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 60%)",
      }}
      className="relative lg:py-[117px] md:pt-[105px] md:pb-[57px] pt-[66px] pb-[16] flex overflow-hidden justify-center items-center offer-page "
    >
      <ImageWrapper
        className="absolute inset-0 -z-10 lg:max-w-full lg:top-0 md:top-[-15px] top-[-40px] max-w-[initial] opacity-50 grayscale"
        alt=""
        src={"/offers/just-for-you-offer.png"}
        width={1440}
        height={462}
      />
      <Box as="div" className="text-center">
        <ImageWrapper
          className="w-full max-w-[58px] mx-auto mb-[26px]"
          src={"/offers/just-for-you-percent-img.svg"}
          width={58}
          height={58}
          alt=""
        />
        <Text as="h2" className="text-3xl font-extrabold mb-4">
          {fallbackTitle}
        </Text>
        <Text as="p" className="mb-6 text-body">
          {fallbackDescription}
        </Text>
        {action && (
          <Button
            aria-label={actionText}
            className="!text-body  px-6 text-brandWhite font-normal"
            onClick={action}
          >
            {actionText}
          </Button>
        )}
      </Box>
    </Box>
  );
}
