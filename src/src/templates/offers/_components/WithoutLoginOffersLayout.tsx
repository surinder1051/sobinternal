import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { Button } from "@dxp-feed/ui/Button";
import { useLogin } from "@/helpers/useCommonFunctions";
import ImageWrapper from "@/components/ImageWrapper";

export default function WithoutLoginOffersLayout() {
  const { loadLogin } = useLogin();
  return (
    <Box
      as="div"
      style={{
        background:
          "linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #FFFFFF 60%)",
      }}
      className="relative lg:py-[117px] md:pt-[105px] md:pb-[57px] pt-[66px] pb-[16] flex overflow-hidden justify-center items-center "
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
        <Text as="h4" className="text-3xl font-extrabold mb-4">
          Please log in to view and load your personalized Scene+ offers.
        </Text>
        <Text as="p" className="mb-6 text-body">
          Check back every week to see offers created just for you.
        </Text>
        <Button
          className="!text-body  px-6 text-brandWhite font-normal"
          onClick={() => loadLogin("login")}
          aria-label="Login"
        >
          Login
        </Button>
      </Box>
    </Box>
  );
}
