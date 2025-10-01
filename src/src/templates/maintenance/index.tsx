import React from "react";
import { Box } from "@dxp-feed/ui/Box";
import MaintenanceHeader from "./_components/maintenanceHeader";
import MaintenanceFooter from "./_components/maintenanceFooter";
import { SiteContainer } from "@/components/Container";
import { Text } from "@dxp-feed/ui/Text";
import ImageWrapper from "@/components/ImageWrapper";

const Maintenance = () => {
  return (
    <Box as="div" className="flex flex-col">
      <MaintenanceHeader />
      <SiteContainer>
        <Box className="min-h-[calc(100vh-145px)] py-6 h-auto flex flex-col items-center justify-center text-center">
          <Box as="div" className="w-full text-center flex justify-center">
            <ImageWrapper
              src="/settings.svg"
              alt="Setting icon"
              height={60}
              width={80}
              className="mb-6"
              priority
            />
          </Box>
          <Text
            as="h1"
            className="text-brandBlack font-sans text-2xl xs:text-3xl mb-4"
          >
            Our site is currently under maintenance.
          </Text>
          <Text as="p" className="text-brandBlack text-body">
            Our site will be temporarily unavailable to allow for scheduled
            maintenance.
          </Text>
          <Text as="p" className="text-brandBlack text-body mt-5">
            Thank you for your understanding
          </Text>
        </Box>
      </SiteContainer>
      <MaintenanceFooter />
    </Box>
  );
};

export default Maintenance;