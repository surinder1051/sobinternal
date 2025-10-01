"use client";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import ImageWrapper from "@/components/ImageWrapper";
import Link from "@/components/Link";
import { Input } from "@dxp-feed/ui/Input";

const VerifySceneplusAccount = () => {
  return (
    <>
      <Box className="pt-6 pb-12 2md:max-w-[464px] px-6 m-auto text-center">
        <h1 className="text-3xl border-b-4 border-brandSecondary text-center pb-4 mb-6 font-sans font-extrabold">
          Verify your Scene+ Account
        </h1>
        <Text as="p" className="text-body pb-4 text-center max-w-80 m-auto">
          You’re almost there. Verify your card to get the full Scene+
          experience.
        </Text>
        <Box className="w-full flex justify-center pb-6">
          <ImageWrapper
            src="/Verify-your-Scene-card.jpg"
            className="object-cover "
            alt="Verify your Scene+ Card"
            width={250}
            height={256}
            style={{ objectFit: "cover" }}
          />
        </Box>
        <Text as="p" className="text-body text-left pb-2">
          Scene+ Card Number
        </Text>
        <Input
          type="text"
          placeholder="604646 XXX XXX XXX X*"
          className="w-full h-14 border-grey350  border-[1px] rounded py-1 placeholder:text-brandBlack focus-visible:outline-none"
        />
        <Box className="flex justify-center gap-4 py-6">
          <button
            className="buttonDirection text-[14px] !px-4 flex gap-3 justify-center items-center max-w-[174px] xs:mt-0 mt-4 !border-[1px] !border-brandSecondary focus:!text-brandSecondary"
            type="submit"
            aria-label="Verify Card"
          >
            Verify Card
          </button>
        </Box>
        <Text as="p" className="text-body text-center">
          Having trouble?{" "}
          <Link
            href={process.env.NEXT_PUBLIC_SCENE_SUPPORT_LINK || ""}
            className="text-body font-semibold text-brandSecondary pb-6 underline"
            target="_blank"
          >
            Contact Scene+ Support
          </Link>
        </Text>
      </Box>
    </>
  );
};

export default VerifySceneplusAccount;
