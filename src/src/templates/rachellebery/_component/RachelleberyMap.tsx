import { ComponentType } from "react";
import dynamic from "next/dynamic";

const RachelleberyMap: Record<string, ComponentType<any>> = {
  banner: dynamic(() => import("./Banner")),
  columncontrol: dynamic(() => import("./Content")),
  sectionheadinglink_c_1151806487: dynamic(() => import("./SectionHeading")),
  columncontrol_338251319: dynamic(() => import("./Locations")),
  sectionheadinglink: dynamic(() => import("./SectionHeadingBottom")),
  logoimages: dynamic(() => import("./BrandsLogo")),
};

export default RachelleberyMap;
