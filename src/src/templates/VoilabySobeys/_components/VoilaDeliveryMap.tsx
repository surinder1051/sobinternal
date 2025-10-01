import { ComponentType } from "react";
import dynamic from "next/dynamic";

const VoilaDeliveryMap: Record<string, ComponentType<any>> = {
  text: dynamic(() => import("./CTAText"), {
    ssr: true,
  }),
  banner: dynamic(() => import("./VoilaBanner"), { ssr: true }),
  columncontrol: dynamic(() => import("./groceryDelivered"), { ssr: true }),
  columncontrol_968883738: dynamic(() => import("./groceryDelivered"), { ssr: true }),
  iconcards: dynamic(() => import("./VoliaGrids"), { ssr: true }),
  sectionheadinglink: dynamic(() => import("./SectionHeading"), { ssr: true }),
  image: dynamic(() => import("./BottomImage"), { ssr: true }),
};
export default VoilaDeliveryMap;
