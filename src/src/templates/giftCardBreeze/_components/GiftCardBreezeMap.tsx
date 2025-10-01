import { ComponentType } from "react";
import dynamic from "next/dynamic";

const GiftCardBreezeMap: Record<string, ComponentType<any>> = {
  banner: dynamic(() => import("./PageBanner"), { ssr: true }),
  spacebar: dynamic(() => import("./Spacebar"), { ssr: true }),
  logoimages: dynamic(() => import("./Logos"), { ssr: true }),
  columncontrol: dynamic(
    () => import("../../giftCard/_components/BuyGiftCards"),
    { ssr: true }
  ),
  sectionheadinglink: dynamic(() => import("./ContentList"), { ssr: true }),
  text: dynamic(() => import("./BottomDesc"), { ssr: true }),
};
export default GiftCardBreezeMap;
