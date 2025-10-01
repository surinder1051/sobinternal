import { ComponentType } from "react";
import dynamic from "next/dynamic";

const CommunityFundMap: Record<string, ComponentType<any>> = {
  banner: dynamic(() => import("./Banner")),
  sectionheadinglink: dynamic(() => import("./SectionHeading")),
  sectionheadinglink_2080600627: dynamic(() => import("./GeneralGuide")),
  sectionheadinglink_110554000: dynamic(() => import("./chartibleDonation")),
  sectionheadinglink_598869492: dynamic(() => import("./sponsorship")),
};

export default CommunityFundMap;
