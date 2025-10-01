"use client";
import Link from "@/components/Link";
import { Box } from "@dxp-feed/ui/Box";
import { Text } from "@dxp-feed/ui/Text";
import { Button } from "@dxp-feed/ui/Button";
import { useRouter } from "next/navigation";

const VerifyCardThankYou: React.FC = () => {
  const router = useRouter();
  return (
    <Box className="pt-6 pb-12 lgs:max-w-[464px] lgs:px-0 2md:px-12 px-6 m-auto text-center">
      <h1 className="text-3xl border-b-4 border-brandSecondary text-center pb-4 mb-6 font-sans font-extrabold">
        Thank You!
      </h1>
      <Text as="p" className="text-body pb-4 text-center">
        You have successfully verified your account!
      </Text>
      <Button
        onClick={() => {
          router.push("/");
          router.refresh();
        }}
        aria-label={"Go to Homepage"}
        variant="primary"
        className="font-normal !text-body  px-[24px] md:w-auto w-full flex-1 md:flex-auto  md:max-w-max"
      >
        Go to Homepage
      </Button>
    </Box>
  );
};

export default VerifyCardThankYou;
