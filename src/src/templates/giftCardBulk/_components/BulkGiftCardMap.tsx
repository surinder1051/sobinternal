import { ComponentType } from "react";
import dynamic from "next/dynamic";

const BulkGiftCardMap: Record<string, ComponentType<any>> = {
  banner: dynamic(() => import("../../giftCardBreeze/_components/PageBanner"), {
    ssr: true,
  }),
  logoimages: dynamic(() => import("../../giftCard/_components/Logos"), {
    ssr: true,
  }),
  spacebar: dynamic(() => import("../../giftCardBreeze/_components/Spacebar"), {
    ssr: true,
  }),

  multibscards: dynamic(() => import("./BuyGiftCardsBottom"), { ssr: true }),
  sectionheadinglink_c: dynamic(() => import("./Heading"), { ssr: true }),
  text_193715355: dynamic(() => import("./BuyGiftCardsDesc"), { ssr: true }),
  columncontrol_copy_c: dynamic(() => import("./MinumOrder"), { ssr: true }),
  columncontrol_1069526286: dynamic(() => import("./CardCta"), { ssr: true }),
  text: dynamic(() => import("./ContentList"), { ssr: true }),
};
export default BulkGiftCardMap;
