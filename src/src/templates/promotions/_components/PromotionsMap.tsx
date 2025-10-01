import { ComponentType } from "react";
import dynamic from "next/dynamic";

const PromotionMap: Record<string, ComponentType<any>> = {
  bannerwithbackground: dynamic(() => import("./PromotionsBanner"), {
    ssr: true,
  }),
  columncontrol_1309686799: dynamic(() => import("./PromotionsCardOffer"), {
    ssr: true,
  }),
  accordion: dynamic(() => import("./PromotionFaq"), { ssr: true }),
  sectionheadinglink: dynamic(() => import("./PromotionsCardHeading"), { ssr: true }),
};


export default PromotionMap;
