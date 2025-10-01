import { ComponentType } from "react";
import dynamic from "next/dynamic";

const SupportingWomanMap: Record<string, ComponentType<any>> = {
  banner: dynamic(() => import("./HeroBanner")),
  accordion: dynamic(() => import("./Accordian")),
};

export default SupportingWomanMap;
