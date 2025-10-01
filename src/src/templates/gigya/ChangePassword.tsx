"use client";
import { useEffect, useState, useMemo } from "react";
import { ScreenSetComponent, useGigya } from "@dxp-feed/gigya";
import { GigyaScreenSet } from "@/utils/constant";
import { Box } from "@dxp-feed/ui/Box";
import { getFromLocalStorage } from "@/helpers/storageHelper";
export default function Wrapper() {
  const { isLoaded, gigya } = useGigya();
  const [ableToLoad, setAbleToLoad] = useState(false);
  const region = getFromLocalStorage("storeRegion");

  useEffect(() => {
    if (isLoaded && gigya) {
      setAbleToLoad(true);
    }
  }, [isLoaded, gigya]);

  const screenSetMemoized = useMemo(
    () => (
      <ScreenSetComponent
        componentId={"change-password-container"}
        screenset={GigyaScreenSet.changePassword.screenset}
        page={GigyaScreenSet.changePassword.page}
        context={{
          region: region || (process.env.NEXT_PUBLIC_DEFAULT_REGION as string),
          brand: process.env.NEXT_PUBLIC_DEFAULT_BRAND as string,
          lang: process.env.NEXT_PUBLIC_DEFAULT_LOCALE as string,
          homeBanner: process.env.NEXT_PUBLIC_DEFAULT_HOME_BANNER as string,
          locale: process.env.NEXT_PUBLIC_DEFAULT_LOCALE as string,
        }}
      />
    ),
    [region]
  );
  return ableToLoad ? (
    <Box as="div" className="common-gigya change-password py-6 px-6">
      {screenSetMemoized}
    </Box>
  ) : (
    <></>
  );
}
