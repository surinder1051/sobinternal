import { Box, Switch, Text } from "@dxp-feed/ui";
import React from "react";
import { useEffect, useRef, useState } from "@/utils/hooks/reactUseCustomHooks";
import { datalayerCookingMode } from "@/helpers/dataLayer";

const RecipeCookingMode = ({ title }: { title: string }) => {
  const [isToggled, setIsToggled] = useState(false);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);

  const requestWakeLock = async () => {
    try {
      const wakeLock = await navigator.wakeLock.request("screen");
      wakeLockRef.current = wakeLock;

      wakeLock.addEventListener("release", () => {
        console.log("Wake Lock released");
      });

      // console.log("Wake Lock is active");
    } catch (err: any) {
      console.error(`${err.name}, ${err.message}`);
    }
  };

  const releaseWakeLock = async () => {
    if (wakeLockRef.current) {
      await wakeLockRef.current.release();
      wakeLockRef.current = null;
      // console.log("Wake Lock manually released");
    }
  };

  const changeMode = () => {
    setIsToggled((prev) => {
      if(!prev){
        datalayerCookingMode({
          event: "cooking_mode",
          recipe_name: `${title}`,
          page_title: document.title,
        });
      }
      return !prev});
  };

  useEffect(() => {
    if (isToggled) {
      void requestWakeLock();
    } else {
      void releaseWakeLock();
    }

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && isToggled) {
        void requestWakeLock();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      void releaseWakeLock();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isToggled]);

  return (
    <Box
      as="div"
      className="flex lg:hidden gap-2 items-center lg:ml-4 cursor-pointer"
    >
      <Switch
        ariaLabel="Toggle notifications"
        className=""
        uncheckedBgColor="bg-grey500"
        checkedBgColor="!bg-brandSecondary"
        onClick={() => changeMode()}
      />
      <Text as="p" className="text-[14px] font-bold">
        Cooking Mode
      </Text>
    </Box>
  );
};

export default RecipeCookingMode;