import { ComponentType } from "react";
import dynamic from "next/dynamic";

const VerifiedMap: Record<string, ComponentType<any>> = {
  image: dynamic(() => import("./HeroBannerVerfied"), { ssr: true }),
  accordion_1050264360: dynamic(() => import("./TermsCondition"), {
    ssr: true,
  }),
  banner: dynamic(() => import("./banner"), { ssr: true }),
  columncontrol: dynamic(() => import("./Prices"), { ssr: true }),
  text_2072679053: dynamic(() => import("./PriceCard"), { ssr: true }),
  text_1417660460: dynamic(() => import("./PriceCardText"), { ssr: true }),
  sectionheadinglink: dynamic(() => import("./SectionHeading"), { ssr: true }),
  accordion: dynamic(() => import("./VerifiedAccordian"), { ssr: true }),
};
export default VerifiedMap;
