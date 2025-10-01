import { ComponentType } from "react";
import dynamic from "next/dynamic";

const PromotionMap: Record<string, ComponentType<any>> = {
  bannerwithbackground: dynamic(() => import("./Bannerwithbackground"), {
    ssr: true,
  }),
  banner: dynamic(() => import("./Banner"), { ssr: true }),
  banner_1342379129: dynamic(() => import("./BannerBelow"), { ssr: true }),
  sectionheadinglink: dynamic(() => import("./Sectionheadinglink"), {
    ssr: true,
  }),
  sectionheadinglink_7281850: dynamic(
    () => import("./SectionheadinglinkBelow"),
    { ssr: true }
  ),
  columncontrol: dynamic(() => import("./Columncontrol"), { ssr: true }),
  banner_1435904324: dynamic(() => import("./BannerBottom"), { ssr: true }),
  recipescategories: dynamic(() => import("./Recipescategories"), {
    ssr: true,
  }),
};

export default PromotionMap;
