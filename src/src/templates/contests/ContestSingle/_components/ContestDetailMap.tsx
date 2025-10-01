import { ComponentType } from "react";
import dynamic from "next/dynamic";
 
const ContestsDetailMap: Record<string, ComponentType<any>> = {
  banner: dynamic(
    () => import("../../../../components/ContentPage/BannerWithLowerText"),
    { ssr: true, }
  ),
  text: dynamic(() => import("./Description"), {
    ssr: true,
  }),
  button: dynamic(() => import("./ContestForm"), {
    ssr: true,
  }),
  sectionheadinglink: dynamic(() => import("./Description"), {
    ssr: true,
  }),
};
 
export default ContestsDetailMap;