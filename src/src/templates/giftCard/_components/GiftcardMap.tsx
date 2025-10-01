import { ComponentType } from "react";
import dynamic from "next/dynamic";

const GiftCardMap: Record<string, ComponentType<any>> = {
  banner: dynamic(() => import("./innerBanner"), { ssr: true }),
  logoimages: dynamic(() => import("./Logos"), { ssr: true }),
  columncontrol: dynamic(() => import("./BuyGiftCards"), { ssr: true }),
  columncontrol_copy: dynamic(() => import("./BuyGiftCards"), { ssr: true }),
  text: dynamic(() => import("./BottomDesc"), { ssr: true }),
};
export default GiftCardMap;
