
// javascript-obfuscator:disable
import { ComponentType } from "react";
import dynamic from "next/dynamic";

const FaqMap: Record<string, ComponentType<any>> = {
  accordion: dynamic(() => import("./FaqList")),
};

export default FaqMap;
