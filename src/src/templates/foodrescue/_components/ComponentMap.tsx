import { ComponentType } from "react";
import dynamic from "next/dynamic";

const PromotionMap: Record<string, ComponentType<any>> = {
  image: dynamic(() => import("./ImageComponet"), {
    ssr: true,
  }),
  text: dynamic(() => import("./FoodRescueDescription"), {
    ssr: true,
  }),
  banner: dynamic(() => import("./CozyNotCompost"), { ssr: true }),
  videoslider: dynamic(() => import("./EmblaFoodRescue"), { ssr: true }),
  foodrescueoverlaycar: dynamic(() => import("./RescueFoodHome"), {
    ssr: true,
  }),
  ourpartfoodrescue: dynamic(() => import("./OurPartRescueFood"), {
    ssr: true,
  }),

  image_724535262: dynamic(() => import("./ImageLayerTwo"), { ssr: true }),
  columncontrol: dynamic(() => import("./ListCards"), { ssr: true }),
  separator: dynamic(() => import("./Septaror"), { ssr: true }),
  columncontrol_1544648799: dynamic(() => import("./ListCards"), { ssr: true }),
};

export default PromotionMap;
