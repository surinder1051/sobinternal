import { ComponentType } from "react";
import dynamic from "next/dynamic";

const CompionentMap: Record<string, ComponentType<any>> = {
  bannerwithbackground: dynamic(() => import("./TimeLineBanner"), {
    ssr: true,
  }),
  timeline: dynamic(() => import("./TimeLineSlider"), { ssr: true }),
};

export default CompionentMap;
