// javascript-obfuscator:disable
import { ComponentType } from "react";
import dynamic from "next/dynamic";

const PanacheMap: Record<string, ComponentType<any>> = {
  banner: dynamic(() => import("../../../components/ContentPage/BrandBanner"), {
    ssr: true,
  }),
  sectionheadinglink: dynamic(() => import("./headingProduct"), {
    ssr: true,
  }),

  featuredproducts: dynamic(
    () => import("../../common/FeaturedProductListing"),
    {
      ssr: true,
    }
  ),
  spacebar_copy: dynamic(() => import("./SpaceBar"), {
    ssr: true,
  }),
  banner_1193396918: dynamic(() => import("./Bannertop"), {
    ssr: true,
  }),
  sectionheadinglink_1999403846: dynamic(() => import("./ProductSection"), {
    ssr: true,
  }),
  banner_289543768: dynamic(() => import("./Banner"), { ssr: true }),
  sectionheadinglink_368406464: dynamic(() => import("./headingProduct"), {
    ssr: true,
  }),
  featuredproducts_cop: dynamic(
    () => import("../../common/FeaturedProductListing"),
    {
      ssr: true,
    }
  ),
};

export default PanacheMap;
