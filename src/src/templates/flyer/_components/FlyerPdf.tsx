"use client";
import React, { Suspense } from "react";
import { Box } from "@dxp-feed/ui/Box";
import { SiteContainer } from "@/components/Container";
import { useAppSelector } from "@/utils/hooks/reactUseCustomHooks";
import AdSlot from "@/helpers/gpt";
import { adsScript } from "@/utils/adsTempConstant";
import dynamic from "next/dynamic";
import Loader from "@/components/Loader";
import PrintFlyer from "@/components/FlyerIframe";
interface DisplayFlyer {
  storeCode: string;
}

const DisplayFlyer = ({ storeCode }: DisplayFlyer) => {
  const path = useAppSelector((state) => state?.adsSclice?.page ?? "");

  return (
    <Box className="pb-4 flyer-Section">
      <SiteContainer className="!px-0">
        <Box as="div" className="w-full">
          <Box
            as="div"
            className="lg:my-0 mb-0 ml-0 xl:ml-12 flex xl:items-start items-center xl:justify-start justify-center mt-0 w-full"
          >
            <AdSlot
              id={adsScript?.[path]?.leaderboardTop_A?.id}
              className="md:mb-12 mb-6"
            />
          </Box>
        </Box>
        <Suspense fallback={<Loader />}>
          {/* Use key to force re-render when store changes */}
          <PrintFlyer storeId={storeCode} />
        </Suspense>

        <Box as="div" className="w-full">
          <Box as="div">
            <AdSlot
              id={adsScript?.[path]?.leaderboardBottom_A?.id}
              className="lg:mt-12 mb-0 ml-0 xl:ml-12 flex xl:items-start items-center xl:justify-start justify-center mt-6 w-full"
            />
          </Box>
        </Box>
      </SiteContainer>
    </Box>
  );
};

export default DisplayFlyer;
