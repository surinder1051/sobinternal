import { ComponentType } from "react";
import dynamic from "next/dynamic";

const ValueFlyerMap: Record<string, ComponentType<any>> = {
  image: dynamic(() => import("./ImageValueFlyer")),
  sectionheadinglink: dynamic(() => import("./HeadingValueFlyer")),
  image_1490062868: dynamic(() => import("./FreshGuarante")),
  sectionheadinglink_310682907: dynamic(() => import("./HeadingValueTwoFlyer")),
  freshguaranteemodule: dynamic(() => import("./FlyerProduct")),
  sectionheadinglink_1316398496: dynamic(
    () => import("./HeadingValueTwoFlyer")
  ),
  earnpointsmodule: dynamic(() => import("./FreshGroceries")),
  sectionheadinglink_1914707965: dynamic(
    () => import("./HeadingValueTwoFlyer")
  ),
  freshguaranteemodule_242515501: dynamic(() => import("./FlyerSymbol")),
  sectionheadinglink_1144739944: dynamic(
    () => import("./HeadingValueThreeFlyer")
  ),
  image_1781495679: dynamic(() => import("./FlyerCompliments")),
  text: dynamic(() => import("./ValueText")),
};

export default ValueFlyerMap;
