// javascript-obfuscator:disable
import { ComponentType } from "react";
import dynamic from "next/dynamic";
 
export const EntertainmentMap: Record<string, ComponentType<any>> = {
  banner: dynamic(() => import("../_components/MainBanner")),
  iconcards: dynamic(() => import("../_components/EasyEntertaining")),
  entertainingcardslid: dynamic(
    () => import("../_components/SpecialOccasion")
  ),
  columncontrol: dynamic(
    () => import("../_components/GridItems")
  ),
};
 
export const BannerDynamicComponent = dynamic(() => import("../_components/BrochurePdf"));

export const getEntertainmentComponent = (key: string): ComponentType<any> | undefined => {
  if (EntertainmentMap[key]) return EntertainmentMap[key];
  if (key.startsWith("banner_")) return BannerDynamicComponent;
  return undefined;
};
export default EntertainmentMap;