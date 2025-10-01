import { ComponentType } from "react";
import dynamic from "next/dynamic";

const PromotionMap: Record<string, ComponentType<any>> = {
  columncontrol_1024662460: dynamic(() => import("./PromiseGrid"), {
    ssr: true,
  }),
};

export default PromotionMap;
