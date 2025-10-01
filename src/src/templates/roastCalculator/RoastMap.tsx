// javascript-obfuscator:disable
import { ComponentType } from "react";
import dynamic from "next/dynamic";

const RoastMap: Record<string, ComponentType<any>> = {
  text: dynamic(() => import("./_components/RoastContentBox")),
  roastcalculator: dynamic(() => import("./_components/Calculator")),
};

export default RoastMap;
