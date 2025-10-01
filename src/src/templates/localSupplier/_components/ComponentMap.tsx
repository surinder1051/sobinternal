import { ComponentType } from "react";
import dynamic from "next/dynamic";

const LocalSupplierMap: Record<string, ComponentType<any>> = {
  banner: dynamic(() => import("./Banner"), {
    ssr: true,
  }),
  imgvideocontentblock: dynamic(() => import("./BusinesswithSobeys"), {
    ssr: true,
  }),
  banner_761089718: dynamic(() => import("./BannerBelow"), { ssr: true }),
  testimonial: dynamic(() => import("./Testimonial"), { ssr: true }),
  tabs: dynamic(() => import("./AwardWinners"), { ssr: true }),
  accordion: dynamic(() => import("./PastWinnersAccordion"), { ssr: true }),
  columncontrol: dynamic(() => import("./SupplierDiversity"), { ssr: true }),
  sectionheadinglink: dynamic(() => import("./TextHeading"), { ssr: true }),
};

export default LocalSupplierMap;
