import { ComponentType } from "react";
import dynamic from "next/dynamic";

const SterlingMap: Record<string, ComponentType<any>> = {
  spacebar_476928885: dynamic(() => import("./spacebar"), {
    ssr: true,
  }),
  banner: dynamic(() => import("./Banner"), {
    ssr: true,
  }),
  sectionheadinglink: dynamic(() => import("./SectionHeadingLink"), {
    ssr: true,
  }),
  multibscards: dynamic(() => import("./SterlingCards"), {
    ssr: true,
  }),
  sectionheadinglink_451515846: dynamic(() => import("./SubHeading"), {
    ssr: true,
  }),
  multibscards_1738544102: dynamic(() => import("./FeaturedList"), {
    ssr: true,
  }),
  singlevideo: dynamic(() => import("./SteakHouseVideo"), {
    ssr: true,
  }),
  bscards: dynamic(() => import("./CookingTips"), {
    ssr: true,
  }),
  columncontrol: dynamic(() => import("./SterlingPost"), {
    ssr: true,
  }),
  separator: dynamic(() => import("../../provincialPrivacyOffices/_component/Separator"), {
    ssr: true,
  }),
  columncontrol_copy_1_786676033: dynamic(() => import("./SterlingPost"), {
    ssr: true,
  }),
  columncontrol_copy_167375761: dynamic(() => import("./SterlingPost"), {
    ssr: true,
  }),
  columncontrol_copy_1: dynamic(() => import("./SterlingPost"), {
    ssr: true,
  }),
  columncontrol_copy_1_134909493: dynamic(() => import("./SterlingPost"), {
    ssr: true,
  }),
  text: dynamic(() => import("./SterlingSilverHeading"), {
    ssr: true,
  }),
  text_1991205213: dynamic(() => import("./SterlingSilverDescription"), {
    ssr: true,
  }),
  sectionheadinglink_749776474: dynamic(() => import("./HeadingRecipe"), {
    ssr: true,
  }),
  recipesforyou: dynamic(() => import("../../common/ReceipeInspiration"), {
    ssr: true,
  }),
  spacebar_1866043971: dynamic(() => import("./spacebar"), {
    ssr: true,
  }),
};

export default SterlingMap;
