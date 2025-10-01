// javascript-obfuscator:disable
import { ComponentType } from "react";
import dynamic from "next/dynamic";

const BakeryMap: Record<string, ComponentType<any>> = {
  banner: dynamic(() => import("./Banner"), {
    ssr: true,
  }),
  spacebar_1946617042: dynamic(() => import("../../common/SpaceBar"), {
    ssr: true,
  }),
  sectionheadinglink_1226933910: dynamic(() => import("./SectionHeadingLink"), {
    ssr: true,
  }),
  sectionheadinglink_750051232: dynamic(() => import("./SubSectionHeading"), {
    ssr: true,
  }),
  productcategories: dynamic(() => import("./CategorySlider"), {
    ssr: true,
  }),
  featuredproducts: dynamic(
    () => import("../../common/FeaturedProductListing"),
    {
      ssr: true,
    }
  ),
  columncontrol: dynamic(() => import("../../common/ProductListing"), {
    ssr: true,
  }),
  multibscards: dynamic(() => import("./BakeryCards"), {
    ssr: true,
  }),
  
  sectionheadinglink: dynamic(() => import("./Heading"), {
    ssr: true,
  }),
  banner_1209617624: dynamic(() => import("./BannerBelow"), {
    ssr: true,
  }),
  banner_1760874106: dynamic(() => import("./BannerBelow"), {
    ssr: true,
  }),
  banner_1667679891: dynamic(() => import("./BannerBelow"), {
    ssr: true,
  }),
  sectionheadinglink_1966159546: dynamic(() => import("./SubHeading"), {
    ssr: true,
  }),
  recipesforyou: dynamic(() => import("../../common/ReceipeInspiration"), {
    ssr: true,
  }),
  multibscards_1133474210: dynamic(() => import("./BakeryGrid"), {
    ssr: true,
  }),
};

export default BakeryMap;
